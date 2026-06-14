import { useState } from 'react';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { FaSeedling } from 'react-icons/fa';

const CropRecommendations = ({ crops, soilType }) => {
  const [expandedCrop, setExpandedCrop] = useState(null);
  const top3 = crops.slice(0, 3);

  const toggleCrop = (name) => {
    setExpandedCrop(expandedCrop === name ? null : name);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-text mb-2 flex items-center justify-center gap-3">
          <FaSeedling className="text-primary" /> Crop Recommendations
        </h2>
        <p className="text-text-secondary">Best crops for <strong>{soilType}</strong> based on suitability analysis</p>
      </div>

      {/* Top 3 Crops */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 stagger-children">
        {top3.map((crop, i) => {
          const isExpanded = expandedCrop === crop.name;
          const ringColor = crop.suitabilityScore >= 70 ? '#16a34a' : crop.suitabilityScore >= 50 ? '#f59e0b' : '#dc2626';
          return (
            <div
              key={crop.name}
              className={`relative bg-white rounded-2xl border-2 p-6 card-hover animate-slide-up cursor-pointer ${
                i === 0 ? 'border-primary shadow-lg shadow-primary/10' : 'border-border'
              }`}
              onClick={() => toggleCrop(crop.name)}
            >
              {i === 0 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                  🏆 Best Match
                </div>
              )}
              {i === 1 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                  🥈 2nd Best
                </div>
              )}
              {i === 2 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                  🥉 3rd Best
                </div>
              )}

              <div className="text-center mb-4 mt-2">
                <span className="text-5xl">{crop.icon}</span>
                <h3 className="text-xl font-bold text-text mt-2">{crop.name}</h3>
              </div>

              {/* Score Ring */}
              <div className="flex justify-center mb-4">
                <div className="relative w-24 h-24">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="8" fill="none" />
                    <circle cx="50" cy="50" r="40" stroke={ringColor}
                      strokeWidth="8" fill="none"
                      strokeDasharray={`${crop.suitabilityScore * 2.51} 251`}
                      strokeLinecap="round" className="transition-all duration-1000" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-black text-text">{crop.suitabilityScore}%</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-text-secondary text-center mb-4 leading-relaxed">{crop.reason}</p>

              <div className="flex items-center justify-center gap-1 text-xs text-primary font-medium">
                {isExpanded ? 'Hide Details' : 'View Details'}
                {isExpanded ? <HiChevronUp /> : <HiChevronDown />}
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-border space-y-3 animate-slide-down" onClick={e => e.stopPropagation()}>
                  <div className="bg-primary-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-primary mb-1">🌡️ Ideal Conditions</p>
                    <p className="text-xs text-text-secondary">{crop.idealConditions}</p>
                  </div>
                  <div className="bg-info-light rounded-xl p-3">
                    <p className="text-xs font-semibold text-info mb-1">💧 Water Requirements</p>
                    <p className="text-xs text-text-secondary">{crop.waterRequirements}</p>
                  </div>
                  <div className="bg-earth-light rounded-xl p-3">
                    <p className="text-xs font-semibold text-earth mb-1">📅 Growing Season</p>
                    <p className="text-xs text-text-secondary">{crop.growingSeason}</p>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-secondary mb-1">🎯 Expected Benefits</p>
                    <p className="text-xs text-text-secondary">{crop.expectedBenefits}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* All Crops Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="text-lg font-bold text-text">All Crop Suitability for {soilType}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-5 py-3 text-xs font-medium text-text-secondary uppercase">Rank</th>
                <th className="px-5 py-3 text-xs font-medium text-text-secondary uppercase">Crop</th>
                <th className="px-5 py-3 text-xs font-medium text-text-secondary uppercase">Suitability</th>
                <th className="px-5 py-3 text-xs font-medium text-text-secondary uppercase hidden sm:table-cell">Season</th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop, i) => (
                <tr key={crop.name} className={`border-t border-border/50 hover:bg-gray-50 transition-colors ${i < 3 ? 'bg-primary-50/20' : ''}`}>
                  <td className="px-5 py-3 text-sm font-medium">{i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}</td>
                  <td className="px-5 py-3 text-sm font-medium">{crop.icon} {crop.name}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${crop.suitabilityScore >= 70 ? 'bg-primary' : crop.suitabilityScore >= 50 ? 'bg-warning' : 'bg-danger'}`}
                          style={{ width: `${crop.suitabilityScore}%` }}></div>
                      </div>
                      <span className="text-sm font-bold">{crop.suitabilityScore}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-text-secondary hidden sm:table-cell">{crop.growingSeason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default CropRecommendations;
