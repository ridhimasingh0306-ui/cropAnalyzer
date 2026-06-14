/**
 * SoilVision AI — Crop Recommendation Database
 * Maps crop suitability to soil types with detailed growing information.
 */

const cropDatabase = {
  Rice: {
    icon: "🌾",
    suitability: { "Black Soil": 75, "Red Soil": 45, "Alluvial Soil": 95, "Sandy Soil": 20, "Clay Soil": 85, "Loamy Soil": 90 },
    idealConditions: "Warm and humid climate, 20-35°C, standing water",
    waterRequirements: "Very High — needs 1200-1500mm rainfall or irrigated paddies",
    growingSeason: "Kharif (June–November)",
    expectedBenefits: "Staple food crop, high demand, good market price, straw used as fodder",
    reasons: {
      "Black Soil": "Good moisture retention supports paddy cultivation, but drainage can be an issue",
      "Red Soil": "Possible with heavy irrigation, but poor water retention is challenging",
      "Alluvial Soil": "Perfect — alluvial soil provides ideal fertility and water balance for rice",
      "Sandy Soil": "Not recommended — water drains too quickly for rice paddies",
      "Clay Soil": "Excellent water retention makes clay ideal for flooded rice paddies",
      "Loamy Soil": "Great balance of drainage and retention supports healthy rice growth"
    }
  },
  Wheat: {
    icon: "🌾",
    suitability: { "Black Soil": 70, "Red Soil": 55, "Alluvial Soil": 92, "Sandy Soil": 35, "Clay Soil": 50, "Loamy Soil": 95 },
    idealConditions: "Cool climate during growth, warm during harvest, 15-25°C",
    waterRequirements: "Moderate — 450-650mm rainfall, 4-6 irrigations",
    growingSeason: "Rabi (November–March)",
    expectedBenefits: "Major food grain, flour production, good storage life, consistent demand",
    reasons: {
      "Black Soil": "Good fertility supports wheat, but ensure proper drainage",
      "Red Soil": "Can grow wheat with adequate irrigation and fertilization",
      "Alluvial Soil": "Indo-Gangetic alluvial plains are the wheat belt of India",
      "Sandy Soil": "Low fertility and poor retention make wheat challenging",
      "Clay Soil": "Heavy clay can restrict root growth; loosen with gypsum",
      "Loamy Soil": "Perfect soil — well-drained, fertile, and easy to work for wheat"
    }
  },
  Cotton: {
    icon: "☁️",
    suitability: { "Black Soil": 95, "Red Soil": 60, "Alluvial Soil": 70, "Sandy Soil": 30, "Clay Soil": 55, "Loamy Soil": 75 },
    idealConditions: "Warm climate, 21-30°C, 210 frost-free days",
    waterRequirements: "Moderate — 700-1200mm rainfall, drought-tolerant",
    growingSeason: "Kharif (April–October)",
    expectedBenefits: "Cash crop, fiber for textile industry, cottonseed oil, high market value",
    reasons: {
      "Black Soil": "Black soil is THE cotton soil — excellent moisture retention for deep roots",
      "Red Soil": "Manageable with irrigation; cotton tolerates moderate conditions",
      "Alluvial Soil": "Good option with proper water management",
      "Sandy Soil": "Poor water retention makes cotton struggle in sandy soil",
      "Clay Soil": "Drainage issues can cause root rot in cotton",
      "Loamy Soil": "Good balance supports cotton growth with proper care"
    }
  },
  Sugarcane: {
    icon: "🎋",
    suitability: { "Black Soil": 80, "Red Soil": 50, "Alluvial Soil": 90, "Sandy Soil": 25, "Clay Soil": 65, "Loamy Soil": 88 },
    idealConditions: "Hot and humid, 25-35°C, long growing season",
    waterRequirements: "Very High — 1500-2500mm, regular irrigation essential",
    growingSeason: "Annual (planted Jan–Mar, harvested Nov–Feb)",
    expectedBenefits: "Sugar production, jaggery, ethanol, bagasse for fuel, high revenue",
    reasons: {
      "Black Soil": "High moisture retention supports sugarcane's water demands",
      "Red Soil": "Needs heavy irrigation; responds to fertilization",
      "Alluvial Soil": "Rich nutrients and moisture balance ideal for sugarcane",
      "Sandy Soil": "Cannot retain enough water for sugarcane's needs",
      "Clay Soil": "Waterlogging risk, but good nutrient availability",
      "Loamy Soil": "Excellent drainage and fertility support tall cane growth"
    }
  },
  Maize: {
    icon: "🌽",
    suitability: { "Black Soil": 65, "Red Soil": 70, "Alluvial Soil": 85, "Sandy Soil": 45, "Clay Soil": 40, "Loamy Soil": 92 },
    idealConditions: "Warm climate, 21-27°C, moderate rainfall",
    waterRequirements: "Moderate — 500-800mm rainfall, sensitive to waterlogging",
    growingSeason: "Kharif (June–October) or Rabi in some regions",
    expectedBenefits: "Versatile use — food, feed, starch, ethanol, popcorn!",
    reasons: {
      "Black Soil": "Adequate fertility but watch for waterlogging",
      "Red Soil": "Well-drained red soil works well for maize with fertilization",
      "Alluvial Soil": "Rich and well-drained — excellent for maize production",
      "Sandy Soil": "Some varieties tolerate sandy soil with irrigation",
      "Clay Soil": "Poor drainage can waterlog maize roots — risky choice",
      "Loamy Soil": "The best soil for maize — perfect drainage and nutrition balance"
    }
  },
  Groundnut: {
    icon: "🥜",
    suitability: { "Black Soil": 40, "Red Soil": 85, "Alluvial Soil": 70, "Sandy Soil": 75, "Clay Soil": 30, "Loamy Soil": 80 },
    idealConditions: "Warm climate, 25-30°C, well-drained soil essential",
    waterRequirements: "Low-Moderate — 400-600mm, drought-tolerant",
    growingSeason: "Kharif (June–October)",
    expectedBenefits: "Oil production, protein-rich food, groundnut cake for cattle feed",
    reasons: {
      "Black Soil": "Too heavy and waterlogged for groundnut pods to develop",
      "Red Soil": "Well-drained and light — ideal for groundnut pod formation",
      "Alluvial Soil": "Good if well-drained; sandy alluvial is best",
      "Sandy Soil": "Light texture allows easy pod penetration and harvest",
      "Clay Soil": "Too compact — pods can't develop properly in heavy clay",
      "Loamy Soil": "Good balance — supports healthy plant and pod growth"
    }
  },
  Soybean: {
    icon: "🫘",
    suitability: { "Black Soil": 88, "Red Soil": 55, "Alluvial Soil": 80, "Sandy Soil": 30, "Clay Soil": 60, "Loamy Soil": 85 },
    idealConditions: "Warm climate, 20-30°C, moderate rainfall",
    waterRequirements: "Moderate — 600-1000mm rainfall",
    growingSeason: "Kharif (June–October)",
    expectedBenefits: "High protein crop, oil extraction, soy products, nitrogen-fixing",
    reasons: {
      "Black Soil": "Excellent — black soil's moisture retention suits soybean perfectly",
      "Red Soil": "Possible with good irrigation and nutrient management",
      "Alluvial Soil": "Good fertility and balance support soybean growth",
      "Sandy Soil": "Poor moisture retention limits soybean growth",
      "Clay Soil": "Moderate fit — needs drainage improvement",
      "Loamy Soil": "Great soil for soybean — well-balanced conditions"
    }
  },
  Chickpea: {
    icon: "🫘",
    suitability: { "Black Soil": 82, "Red Soil": 65, "Alluvial Soil": 75, "Sandy Soil": 50, "Clay Soil": 45, "Loamy Soil": 88 },
    idealConditions: "Cool and dry, 15-25°C, low humidity",
    waterRequirements: "Low — 300-500mm, drought-resistant",
    growingSeason: "Rabi (October–March)",
    expectedBenefits: "Protein source, nitrogen-fixing, low input cost, good market value",
    reasons: {
      "Black Soil": "Good moisture retention sustains chickpea through dry rabi season",
      "Red Soil": "Grows well with adequate fertility management",
      "Alluvial Soil": "Good fit for chickpea with moderate conditions",
      "Sandy Soil": "Can grow with irrigation but yields may be lower",
      "Clay Soil": "Waterlogging risk in heavy clay — use raised beds",
      "Loamy Soil": "Ideal — well-drained and fertile for chickpea"
    }
  },
  Mustard: {
    icon: "🌼",
    suitability: { "Black Soil": 55, "Red Soil": 60, "Alluvial Soil": 85, "Sandy Soil": 65, "Clay Soil": 40, "Loamy Soil": 90 },
    idealConditions: "Cool and dry, 10-25°C, frost-free period needed",
    waterRequirements: "Low — 250-450mm, 2-3 irrigations sufficient",
    growingSeason: "Rabi (October–February)",
    expectedBenefits: "Oil production, spice, green manure, bee pollination support",
    reasons: {
      "Black Soil": "Can grow but heavy soil may hinder root development",
      "Red Soil": "Well-drained red soil supports mustard with fertilizers",
      "Alluvial Soil": "Great productivity on alluvial soil with low water needs",
      "Sandy Soil": "Light sandy-loam works well for mustard's shallow roots",
      "Clay Soil": "Too heavy — root development and drainage are issues",
      "Loamy Soil": "Perfect drainage and fertility for high-yield mustard"
    }
  }
};

/**
 * Get top crop recommendations for a given soil type
 */
function getRecommendations(soilType) {
  const recommendations = [];

  for (const [cropName, cropData] of Object.entries(cropDatabase)) {
    const score = cropData.suitability[soilType] || 0;
    recommendations.push({
      name: cropName,
      icon: cropData.icon,
      suitabilityScore: score,
      reason: cropData.reasons[soilType] || "Suitable for this soil type",
      idealConditions: cropData.idealConditions,
      waterRequirements: cropData.waterRequirements,
      growingSeason: cropData.growingSeason,
      expectedBenefits: cropData.expectedBenefits
    });
  }

  // Sort by suitability score
  recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

  return recommendations;
}

module.exports = { cropDatabase, getRecommendations };
