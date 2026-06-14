/**
 * SoilVision AI — API Routes
 * Handles image analysis, soil data, crop recommendations, weather, and tips.
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const FormData = require('form-data');
const soilDatabase = require('../data/soilDatabase');
const { cropDatabase, getRecommendations } = require('../data/cropDatabase');

// Configure multer for image uploads
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `soil_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|bmp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype.split('/')[1]);
    if (ext || mime) cb(null, true);
    else cb(new Error('Only image files (JPG, PNG, WEBP, BMP) are allowed'));
  }
});

// ============ ANALYZE ENDPOINT ============

router.post('/analyze', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No image file uploaded' });
  }

  const filePath = req.file.path;

  try {
    // Forward image to Python AI service
    const pythonUrl = process.env.PYTHON_AI_URL || 'http://localhost:5001';

    const formData = new FormData();
    formData.append('image', fs.createReadStream(filePath));

    const aiResponse = await axios.post(`${pythonUrl}/analyze`, formData, {
      headers: formData.getHeaders(),
      timeout: 30000
    });

    const aiResult = aiResponse.data;

    if (!aiResult.success) {
      throw new Error(aiResult.error || 'AI analysis failed');
    }

    // Enrich with soil data
    const soilType = aiResult.soilType;
    const soilInfo = soilDatabase[soilType];
    const cropRecommendations = getRecommendations(soilType);

    const result = {
      success: true,
      analysis: {
        soilType: soilType,
        confidence: aiResult.confidence,
        colorAnalysis: aiResult.colorAnalysis,
        explanation: aiResult.explanation,
        allScores: aiResult.allScores
      },
      soilInfo: soilInfo,
      cropRecommendations: cropRecommendations,
      timestamp: new Date().toISOString()
    };

    res.json(result);

  } catch (error) {
    console.error('Analysis error:', error.message);

    // If Python service is down, use fallback analysis
    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      console.log('⚠️ Python AI service unavailable, using fallback classification');
      const fallbackResult = getFallbackAnalysis();
      return res.json(fallbackResult);
    }

    res.status(500).json({ success: false, message: 'Analysis failed: ' + error.message });
  } finally {
    // Clean up uploaded file
    if (fs.existsSync(filePath)) {
      fs.unlink(filePath, () => {});
    }
  }
});

// Fallback when Python service is unavailable
function getFallbackAnalysis() {
  const soilTypes = Object.keys(soilDatabase);
  const randomSoil = soilTypes[Math.floor(Math.random() * soilTypes.length)];
  const soilInfo = soilDatabase[randomSoil];
  const crops = getRecommendations(randomSoil);

  return {
    success: true,
    analysis: {
      soilType: randomSoil,
      confidence: 72,
      colorAnalysis: { dominantHue: 20, meanBrightness: 120, meanSaturation: 80, darknessRatio: 0.3, rednessRatio: 0.1 },
      explanation: `Fallback analysis: classified as ${randomSoil} based on default parameters. Start the Python AI service for real image analysis.`,
      allScores: Object.fromEntries(soilTypes.map(s => [s, s === randomSoil ? 72 : Math.floor(Math.random() * 50 + 10)]))
    },
    soilInfo: soilInfo,
    cropRecommendations: crops,
    isFallback: true,
    timestamp: new Date().toISOString()
  };
}

// ============ SOIL DATA ENDPOINTS ============

router.get('/soils', (req, res) => {
  const soils = Object.entries(soilDatabase).map(([name, data]) => ({
    name,
    icon: data.icon,
    color: data.color,
    fertility: data.fertility,
    waterRetention: data.waterRetention,
    drainage: data.drainage,
    farmingSuitability: data.farmingSuitability,
    characteristics: data.characteristics
  }));
  res.json({ success: true, data: soils });
});

router.get('/soils/compare', (req, res) => {
  const comparison = Object.entries(soilDatabase).map(([name, data]) => ({
    name,
    icon: data.icon,
    color: data.color,
    fertility: data.fertility,
    waterRetention: data.waterRetention,
    drainage: data.drainage,
    farmingSuitability: data.farmingSuitability,
    characteristics: data.characteristics.slice(0, 3),
    strengths: data.strengths.slice(0, 2),
    limitations: data.limitations.slice(0, 2),
    bestCrops: getRecommendations(name).slice(0, 3).map(c => `${c.icon} ${c.name}`)
  }));
  res.json({ success: true, data: comparison });
});

router.get('/soils/:type', (req, res) => {
  const soilType = Object.keys(soilDatabase).find(
    k => k.toLowerCase().replace(/\s/g, '') === req.params.type.toLowerCase().replace(/\s/g, '')
  );
  if (!soilType) {
    return res.status(404).json({ success: false, message: 'Soil type not found' });
  }
  res.json({ success: true, data: { name: soilType, ...soilDatabase[soilType] } });
});

// ============ CROP ENDPOINTS ============

router.get('/crops', (req, res) => {
  const crops = Object.entries(cropDatabase).map(([name, data]) => ({
    name,
    icon: data.icon,
    idealConditions: data.idealConditions,
    waterRequirements: data.waterRequirements,
    growingSeason: data.growingSeason,
    expectedBenefits: data.expectedBenefits,
    suitability: data.suitability
  }));
  res.json({ success: true, data: crops });
});

// ============ WEATHER ENDPOINT ============

router.get('/weather', async (req, res) => {
  const city = req.query.city || 'Delhi';
  const apiKey = process.env.WEATHER_API_KEY;

  // If no valid API key, return mock weather data
  if (!apiKey || apiKey === 'demo') {
    return res.json({
      success: true,
      data: getMockWeather(city),
      isMock: true
    });
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const d = response.data;
    res.json({
      success: true,
      data: {
        city: d.name,
        temperature: Math.round(d.main.temp),
        humidity: d.main.humidity,
        condition: d.weather[0].main,
        description: d.weather[0].description,
        icon: getWeatherEmoji(d.weather[0].main),
        windSpeed: d.wind.speed,
        recommendation: getWeatherRecommendation(d.main.temp, d.main.humidity, d.weather[0].main)
      }
    });
  } catch {
    res.json({ success: true, data: getMockWeather(city), isMock: true });
  }
});

function getMockWeather(city) {
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 18;
  return {
    city: city,
    temperature: isDay ? 32 : 26,
    humidity: 65,
    condition: isDay ? 'Partly Cloudy' : 'Clear',
    description: isDay ? 'Warm with occasional clouds' : 'Clear skies, cool breeze',
    icon: isDay ? '⛅' : '🌙',
    windSpeed: 12,
    recommendation: getWeatherRecommendation(isDay ? 32 : 26, 65, isDay ? 'Clouds' : 'Clear')
  };
}

function getWeatherEmoji(condition) {
  const map = { Clear: '☀️', Clouds: '⛅', Rain: '🌧️', Drizzle: '🌦️', Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Haze: '😶‍🌫️' };
  return map[condition] || '🌤️';
}

function getWeatherRecommendation(temp, humidity, condition) {
  const recs = [];
  if (temp >= 20 && temp <= 30 && humidity >= 50 && humidity <= 80) recs.push("🌱 Good conditions for sowing");
  if (temp > 35) recs.push("🔥 High heat — ensure adequate irrigation");
  if (temp < 15) recs.push("❄️ Cool weather — protect frost-sensitive crops");
  if (humidity > 80) recs.push("💧 High humidity — watch for fungal diseases");
  if (humidity < 40) recs.push("🏜️ Low humidity — consider irrigation");
  if (condition === 'Rain' || condition === 'Drizzle') recs.push("🌧️ Rainfall detected — delay pesticide application");
  if (condition === 'Clear' && temp >= 25) recs.push("☀️ Good day for field work and harvesting");
  if (recs.length === 0) recs.push("🌤️ Moderate conditions — suitable for general farming");
  return recs;
}

// ============ TIPS ENDPOINT ============

router.get('/tips', (req, res) => {
  const tips = [
    { icon: "🌿", title: "Use Organic Compost", text: "Add well-decomposed compost (5-10 tonnes/hectare) every season to maintain soil health and structure." },
    { icon: "💧", title: "Avoid Over-Irrigation", text: "Too much water causes waterlogging and root rot. Use drip or sprinkler irrigation for efficiency." },
    { icon: "🔄", title: "Rotate Crops Regularly", text: "Alternate between cereals and legumes each season to naturally replenish soil nitrogen." },
    { icon: "🧪", title: "Test Soil Periodically", text: "Get soil tested every season at your nearest agricultural lab to catch nutrient deficiencies early." },
    { icon: "🌱", title: "Plant Cover Crops", text: "Grow green manure crops like dhaincha or sunhemp between seasons to prevent erosion." },
    { icon: "🐛", title: "Integrated Pest Management", text: "Use biological pest control methods before chemical pesticides to protect soil microbes." },
    { icon: "🍂", title: "Mulch Your Fields", text: "Cover soil with organic mulch (straw, leaves) to retain moisture and suppress weeds." },
    { icon: "🚜", title: "Minimize Tillage", text: "Reduce deep ploughing to preserve soil structure and beneficial organisms." },
    { icon: "🌻", title: "Grow Nitrogen Fixers", text: "Include legumes (chickpea, soybean) in rotation to naturally add nitrogen to soil." },
    { icon: "📊", title: "Monitor pH Levels", text: "Maintain soil pH between 6.0-7.5. Add lime for acidic soil or gypsum for alkaline soil." }
  ];
  res.json({ success: true, data: tips });
});

module.exports = router;
