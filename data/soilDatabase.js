/**
 * SoilVision AI — Comprehensive Soil Knowledge Base
 * Contains detailed information about 6 soil types for analysis results.
 */

const soilDatabase = {
  "Black Soil": {
    icon: "⬛",
    color: "#1a1a2e",
    fertility: 85,
    waterRetention: 92,
    drainage: 30,
    farmingSuitability: 80,
    characteristics: [
      "Rich in calcium, magnesium, potash, and lime",
      "High clay content (30-80%)",
      "Swells when wet, cracks when dry",
      "Self-ploughing nature due to expansion",
      "Deep black to dark grey color",
      "Highly moisture-retentive"
    ],
    strengths: [
      "Excellent for cotton cultivation",
      "Naturally rich in minerals",
      "High moisture retention reduces irrigation needs",
      "Good for dry farming regions"
    ],
    limitations: [
      "Poor drainage can cause waterlogging",
      "Becomes sticky when wet, hard when dry",
      "Difficult to till and work with",
      "Prone to erosion on slopes"
    ],
    fertilizerRecommendations: [
      { name: "Nitrogen Fertilizer (Urea)", amount: "80-100 kg/hectare", reason: "Black soil is often nitrogen-deficient" },
      { name: "Phosphorus (DAP)", amount: "40-60 kg/hectare", reason: "Enhances root development" },
      { name: "Organic Compost", amount: "5-8 tonnes/hectare", reason: "Improves soil structure and aeration" },
      { name: "Gypsum", amount: "200-300 kg/hectare", reason: "Improves drainage and reduces stickiness" }
    ],
    farmingTips: [
      "Plant during the start of monsoon when soil absorbs moisture",
      "Avoid waterlogging by creating proper drainage channels",
      "Use ridge and furrow method for better water management",
      "Deep ploughing during summer helps improve aeration",
      "Add organic matter to improve workability"
    ],
    learnMore: "Black soil, also called Regur or Black Cotton Soil, is one of the most fertile soils in India. It gets its dark color from titanium, iron, and aluminum compounds. Think of it like a sponge — it absorbs and holds water really well, which is great during dry seasons but can be a problem during heavy rains. It's the superstar soil for growing cotton! Found mostly in Maharashtra, Gujarat, and Madhya Pradesh, this soil doesn't need much watering because it retains moisture naturally. However, it can be tricky to work with because it becomes very sticky when wet and rock-hard when dry."
  },

  "Red Soil": {
    icon: "🟥",
    color: "#dc2626",
    fertility: 55,
    waterRetention: 35,
    drainage: 75,
    farmingSuitability: 60,
    characteristics: [
      "Rich in iron oxide giving reddish color",
      "Sandy to clay-like texture",
      "Slightly acidic (pH 6.0-6.5)",
      "Low in nitrogen, phosphorus, and humus",
      "Porous and well-aerated",
      "Found in tropical regions with moderate rainfall"
    ],
    strengths: [
      "Good drainage prevents waterlogging",
      "Well-aerated for root growth",
      "Responds well to fertilizers",
      "Good for groundnut, millets, and pulses"
    ],
    limitations: [
      "Low natural fertility",
      "Poor water holding capacity",
      "Needs frequent irrigation",
      "Deficient in nitrogen and organic matter"
    ],
    fertilizerRecommendations: [
      { name: "NPK Complex (10-26-26)", amount: "150 kg/hectare", reason: "Balanced nutrition for deficient soil" },
      { name: "Farm Yard Manure", amount: "8-10 tonnes/hectare", reason: "Improves organic matter and water retention" },
      { name: "Lime", amount: "200-400 kg/hectare", reason: "Corrects soil acidity" },
      { name: "Urea", amount: "100-120 kg/hectare", reason: "Supplies much-needed nitrogen" }
    ],
    farmingTips: [
      "Add organic compost regularly to improve fertility",
      "Use mulching to retain soil moisture",
      "Practice drip irrigation for water efficiency",
      "Apply lime to correct acidity if pH is below 6.0",
      "Grow nitrogen-fixing legumes in crop rotation"
    ],
    learnMore: "Red soil gets its distinctive reddish color from iron oxide — yes, basically rust! It forms when ancient crystalline rocks break down over millions of years in warm, humid climates. While it looks dramatic, red soil is actually not very fertile on its own — it's like a house with great plumbing (drainage) but an empty pantry (nutrients). The good news is it responds really well to fertilizers. With proper care and organic matter, red soil can grow excellent groundnuts, millets, and vegetables. Found across Tamil Nadu, Karnataka, and Andhra Pradesh."
  },

  "Alluvial Soil": {
    icon: "🟫",
    color: "#92400e",
    fertility: 92,
    waterRetention: 65,
    drainage: 60,
    farmingSuitability: 95,
    characteristics: [
      "Deposited by rivers and streams",
      "Rich in potash, phosphoric acid, and lime",
      "Fine-grained and fertile",
      "Light grey to ash color",
      "Covers the largest area in India",
      "Contains adequate proportion of sand, silt, and clay"
    ],
    strengths: [
      "Highest natural fertility among all soils",
      "Ideal for intensive agriculture",
      "Supports diverse crops — cereals, pulses, vegetables",
      "Excellent for rice and wheat cultivation"
    ],
    limitations: [
      "Susceptible to flooding in low-lying areas",
      "May need nitrogen supplements over time",
      "Prone to erosion near river banks",
      "Can become saline in coastal areas"
    ],
    fertilizerRecommendations: [
      { name: "Urea", amount: "60-80 kg/hectare", reason: "Maintains nitrogen levels" },
      { name: "Zinc Sulphate", amount: "25 kg/hectare", reason: "Common zinc deficiency in alluvial soils" },
      { name: "Organic Compost", amount: "4-6 tonnes/hectare", reason: "Maintains soil health long-term" },
      { name: "Potash (MOP)", amount: "40 kg/hectare", reason: "Sustains potassium levels" }
    ],
    farmingTips: [
      "This is the best soil for farming — use it wisely!",
      "Rotate crops between cereals and legumes each season",
      "Maintain proper irrigation channels to prevent flooding",
      "Add organic matter to sustain long-term fertility",
      "Monitor salinity if farming near coastal regions"
    ],
    learnMore: "Alluvial soil is the gold standard of farming soils! It's formed when rivers deposit rich sediments over thousands of years — think of it as nature's way of delivering nutrients right to your farm. This soil covers the entire Indo-Gangetic plain and is responsible for feeding most of India. It's like a perfectly balanced meal for plants — containing just the right mix of sand, silt, clay, and minerals. If you have alluvial soil, consider yourself lucky — it can grow almost anything from rice and wheat to sugarcane and vegetables with excellent yields."
  },

  "Sandy Soil": {
    icon: "🟨",
    color: "#f59e0b",
    fertility: 25,
    waterRetention: 15,
    drainage: 95,
    farmingSuitability: 35,
    characteristics: [
      "Large, coarse particles (0.05-2mm)",
      "Very light and easy to work with",
      "Warm soil — heats up quickly",
      "Low in nutrients and organic matter",
      "Gritty texture, doesn't hold shape",
      "Very high permeability"
    ],
    strengths: [
      "Excellent drainage — never waterlogged",
      "Easy to dig and cultivate",
      "Warms up quickly in spring (early planting)",
      "Good for root vegetables and melons"
    ],
    limitations: [
      "Very low water retention — dries out fast",
      "Nutrients leach away quickly",
      "Needs frequent irrigation and fertilization",
      "Poor structural stability"
    ],
    fertilizerRecommendations: [
      { name: "Organic Compost", amount: "10-15 tonnes/hectare", reason: "Critical for improving water retention" },
      { name: "NPK Complex", amount: "200 kg/hectare", reason: "Compensates for severe nutrient deficiency" },
      { name: "Vermicompost", amount: "3-5 tonnes/hectare", reason: "Adds beneficial microorganisms" },
      { name: "Green Manure Crops", amount: "Grow and plough in", reason: "Adds organic matter naturally" }
    ],
    farmingTips: [
      "Add lots of organic matter — compost, manure, leaf mulch",
      "Use drip irrigation to minimize water waste",
      "Apply fertilizers in small, frequent doses",
      "Grow cover crops to prevent erosion",
      "Consider raised bed farming for better results"
    ],
    learnMore: "Sandy soil is the lightweight champion of soils — it's easy to work with but doesn't hold onto anything! Imagine trying to hold water in a strainer — that's sandy soil. The large particles create big gaps, so water and nutrients drain right through. It's great if you hate waterlogging, but terrible if you forget to water your plants. The good news? Sandy soil warms up fast, making it perfect for early spring planting. With lots of organic matter (compost, manure), you can transform sandy soil into productive farmland. It's found in Rajasthan, Gujarat, and coastal areas."
  },

  "Clay Soil": {
    icon: "🟤",
    color: "#78350f",
    fertility: 78,
    waterRetention: 88,
    drainage: 20,
    farmingSuitability: 55,
    characteristics: [
      "Very fine particles (< 0.002mm)",
      "Heavy and dense structure",
      "Sticky when wet, hard when dry",
      "High nutrient holding capacity",
      "Poor aeration",
      "Slow to warm up in spring"
    ],
    strengths: [
      "Holds nutrients well — high CEC",
      "Excellent moisture retention",
      "Rich in minerals and trace elements",
      "Good for rice paddies"
    ],
    limitations: [
      "Very poor drainage and aeration",
      "Difficult to till and work with",
      "Compacts easily under machinery",
      "Root penetration can be difficult"
    ],
    fertilizerRecommendations: [
      { name: "Gypsum", amount: "300-500 kg/hectare", reason: "Breaks up clay and improves drainage" },
      { name: "Organic Compost", amount: "8-12 tonnes/hectare", reason: "Improves soil structure" },
      { name: "Sand Amendment", amount: "As needed", reason: "Improves drainage and workability" },
      { name: "Phosphorus (SSP)", amount: "50 kg/hectare", reason: "Often locked in clay particles" }
    ],
    farmingTips: [
      "Never work clay soil when it's wet — it compacts badly",
      "Add gypsum and organic matter to improve structure",
      "Create raised beds for better drainage",
      "Use cover crops to prevent surface crusting",
      "Time tillage when soil is moist but not wet"
    ],
    learnMore: "Clay soil is the heavyweight of the soil world — dense, heavy, and full of character. Its tiny particles pack together tightly, which means it holds water and nutrients like a champion but struggles with drainage and air flow. Think of it as a very absorbent sponge that's hard to squeeze. Working with clay soil requires patience and timing — dig it when it's too wet and you'll create bricks; too dry and you'll need a jackhammer! But with proper management (adding organic matter and gypsum), clay soil can be incredibly productive because it's naturally rich in minerals."
  },

  "Loamy Soil": {
    icon: "🟩",
    color: "#16a34a",
    fertility: 95,
    waterRetention: 70,
    drainage: 72,
    farmingSuitability: 98,
    characteristics: [
      "Perfect mix of sand (40%), silt (40%), and clay (20%)",
      "Dark, crumbly texture",
      "Rich in organic matter and humus",
      "Well-aerated with good structure",
      "Holds moisture without waterlogging",
      "Slightly acidic to neutral pH (6.0-7.0)"
    ],
    strengths: [
      "The ideal farming soil — best of all worlds",
      "Excellent nutrient retention AND drainage",
      "Easy to work with in all seasons",
      "Supports virtually all crop types"
    ],
    limitations: [
      "Can become compacted with heavy use",
      "Needs regular organic matter addition",
      "May lose fertility without crop rotation",
      "Relatively rare in pure form"
    ],
    fertilizerRecommendations: [
      { name: "Balanced NPK (15-15-15)", amount: "100 kg/hectare", reason: "Maintains balanced nutrition" },
      { name: "Organic Compost", amount: "4-6 tonnes/hectare", reason: "Sustains soil health" },
      { name: "Micronutrient Mix", amount: "10-15 kg/hectare", reason: "Ensures trace element availability" },
      { name: "Green Manure", amount: "Seasonal application", reason: "Natural fertility boost" }
    ],
    farmingTips: [
      "You have the best soil — maintain it with crop rotation!",
      "Add compost annually to keep organic matter levels high",
      "Practice mulching to prevent moisture loss",
      "Avoid over-tilling which destroys soil structure",
      "Test soil regularly to catch any deficiencies early"
    ],
    learnMore: "Loamy soil is the dream soil — the Goldilocks of the soil world where everything is 'just right'! It's a perfect blend of sand (for drainage), silt (for nutrients), and clay (for water retention). Imagine the best qualities of all soil types combined into one — that's loamy soil. It's dark, crumbly, and smells earthy (that's the good bacteria and organic matter at work). Farmers who have loamy soil can grow virtually anything — from rice and wheat to vegetables and fruits. The key is maintaining this balance with regular composting and crop rotation. Treat it well and it will reward you with bountiful harvests!"
  }
};

module.exports = soilDatabase;
