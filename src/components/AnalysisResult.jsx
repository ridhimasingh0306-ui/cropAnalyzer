import { useState } from 'react';
import { HiEye, HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement,
  Tooltip, Legend
} from 'chart.js';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const AnalysisResult = ({ result, imagePreview }) => {
  const [showLearnMore, setShowLearnMore] = useState(false);
  const { analysis, soilInfo } = result;

  const confidenceColor = analysis.confidence >= 70 ? '#16a34a' : analysis.confidence >= 50 ? '#f59e0b' : '#dc2626';

  // Confidence gauge
  const gaugeData = {
    datasets: [{
      data: [analysis.confidence, 100 - analysis.confidence],
      backgroundColor: [confidenceColor, '#f1f5f9'],
      borderWidth: 0, cutout: '80%', circumference: 270, rotation: 225
    }]
  };

  // Soil properties bar chart
  const propertiesData = {
    labels: ['Fertility', 'Water Retention', 'Drainage', 'Suitability'],
    datasets: [{
      data: [soilInfo.fertility, soilInfo.waterRetention, soilInfo.drainage, soilInfo.farmingSuitability],
      backgroundColor: ['rgba(22, 163, 74, 0.8)', 'rgba(14, 165, 233, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(139, 92, 246, 0.8)'],
      borderRadius: 8, barPercentage: 0.6
    }]
  };

  // Classification scores bar
  const scoresData = {
    labels: Object.keys(analysis.allScores),
    datasets: [{
      data: Object.values(analysis.allScores),
      backgroundColor: Object.keys(analysis.allScores).map(s =>
        s === analysis.soilType ? 'rgba(22, 163, 74, 0.9)' : 'rgba(168, 162, 158, 0.4)'
      ),
      borderRadius: 6, barPercentage: 0.7
    }]
  };

  return (
    <section id="results" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-text mb-2">🔬 Analysis Results</h2>
        <p className="text-text-secondary">AI-powered soil classification complete</p>
      </div>

      {/* Top Row: Image + Prediction + Properties */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Uploaded Image */}
        <div className="bg-white rounded-2xl border border-border p-5 card-hover">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Uploaded Image</h3>
          {imagePreview && (
            <img src={imagePreview} alt="Soil sample" className="w-full h-52 object-cover rounded-xl border border-border" />
          )}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-3xl">{soilInfo.icon}</span>
            <div>
              <p className="text-xl font-bold text-text">{analysis.soilType}</p>
              <p className="text-xs text-text-secondary">Detected Soil Type</p>
            </div>
          </div>
        </div>

        {/* Confidence Gauge */}
        <div className="bg-white rounded-2xl border border-border p-5 text-center card-hover">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">AI Confidence</h3>
          <div className="relative w-44 h-44 mx-auto">
            <Doughnut data={gaugeData} options={{
              plugins: { legend: { display: false }, tooltip: { enabled: false } },
              responsive: true, maintainAspectRatio: true
            }} />
            <div className="absolute inset-0 flex items-center justify-center pt-5">
              <div>
                <span className="text-4xl font-black" style={{ color: confidenceColor }}>{analysis.confidence}%</span>
                <p className="text-xs text-text-secondary mt-1">confidence</p>
              </div>
            </div>
          </div>
          <p className={`mt-2 text-sm font-semibold ${analysis.confidence >= 70 ? 'text-primary' : 'text-warning'}`}>
            {analysis.confidence >= 80 ? '✅ High Confidence' : analysis.confidence >= 60 ? '🟡 Good Match' : '🟠 Moderate Match'}
          </p>
        </div>

        {/* Soil Properties */}
        <div className="bg-white rounded-2xl border border-border p-5 card-hover">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Soil Properties</h3>
          <div className="space-y-3">
            {[
              { label: 'Fertility', value: soilInfo.fertility, color: 'bg-primary' },
              { label: 'Water Retention', value: soilInfo.waterRetention, color: 'bg-info' },
              { label: 'Drainage', value: soilInfo.drainage, color: 'bg-warning' },
              { label: 'Farming Suitability', value: soilInfo.farmingSuitability, color: 'bg-secondary' }
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">{label}</span>
                  <span className="font-bold text-text">{value}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${color} animate-progress`} style={{ width: `${value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explanation + Color Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* AI Explanation */}
        <div className="bg-gradient-to-br from-primary-50 to-accent-light rounded-2xl border border-primary/20 p-6">
          <h3 className="text-lg font-bold text-text mb-3 flex items-center gap-2">🧠 AI Prediction Explanation</h3>
          <p className="text-text-secondary leading-relaxed text-sm">{analysis.explanation}</p>

          {result.isFallback && (
            <div className="mt-4 p-3 bg-warning-light rounded-xl text-sm text-yellow-800">
              ⚠️ This is a fallback result. Start the Python AI service for real image analysis.
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/60 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-text">{analysis.colorAnalysis?.dominantHue}°</p>
              <p className="text-xs text-text-secondary">Hue</p>
            </div>
            <div className="bg-white/60 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-text">{analysis.colorAnalysis?.meanBrightness}</p>
              <p className="text-xs text-text-secondary">Brightness</p>
            </div>
            <div className="bg-white/60 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-text">{analysis.colorAnalysis?.meanSaturation}</p>
              <p className="text-xs text-text-secondary">Saturation</p>
            </div>
            <div className="bg-white/60 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-text">{(analysis.colorAnalysis?.darknessRatio * 100).toFixed(0)}%</p>
              <p className="text-xs text-text-secondary">Darkness</p>
            </div>
          </div>
        </div>

        {/* Classification Scores */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="text-lg font-bold text-text mb-3">📊 All Soil Scores</h3>
          <div className="h-56">
            <Bar data={scoresData} options={{
              indexAxis: 'y', responsive: true, maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { max: 100, grid: { color: '#f5f5f4' }, ticks: { color: '#a8a29e' } },
                y: { grid: { display: false }, ticks: { color: '#57534e', font: { size: 11, weight: 500 } } }
              }
            }} />
          </div>
        </div>
      </div>

      {/* Characteristics + Strengths/Limitations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="text-lg font-bold text-text mb-3">📋 Characteristics</h3>
          <ul className="space-y-2">
            {soilInfo.characteristics.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-primary mt-0.5 shrink-0">●</span> {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="text-lg font-bold text-text mb-3 text-primary">💪 Strengths</h3>
          <ul className="space-y-2">
            {soilInfo.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-primary mt-0.5 shrink-0">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-2xl border border-border p-6">
          <h3 className="text-lg font-bold text-text mb-3 text-warning">⚠️ Limitations</h3>
          <ul className="space-y-2">
            {soilInfo.limitations.map((l, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-warning mt-0.5 shrink-0">!</span> {l}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Learn About Your Soil */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden mb-8">
        <button
          onClick={() => setShowLearnMore(!showLearnMore)}
          className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
        >
          <h3 className="text-lg font-bold text-text flex items-center gap-2">
            📖 Learn About Your Soil — {analysis.soilType}
          </h3>
          {showLearnMore ? <HiChevronUp className="text-xl" /> : <HiChevronDown className="text-xl" />}
        </button>
        {showLearnMore && (
          <div className="px-6 pb-6 animate-slide-down">
            <p className="text-text-secondary leading-relaxed">{soilInfo.learnMore}</p>
          </div>
        )}
      </div>

      {/* Fertilizer Recommendations */}
      <div className="bg-white rounded-2xl border border-border p-6">
        <h3 className="text-lg font-bold text-text mb-4">💊 Fertilizer Recommendations</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {soilInfo.fertilizerRecommendations.map((f, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 border border-border/50 card-hover">
              <p className="font-semibold text-text text-sm">{f.name}</p>
              <p className="text-xs text-primary font-medium mt-1">Dosage: {f.amount}</p>
              <p className="text-xs text-text-secondary mt-1">{f.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnalysisResult;
