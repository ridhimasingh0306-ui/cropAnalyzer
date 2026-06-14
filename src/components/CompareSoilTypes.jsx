import { useState, useEffect } from 'react';
import { getSoilComparison } from '../services/api';

const CompareSoilTypes = () => {
  const [soils, setSoils] = useState([]);
  const [selectedSoil, setSelectedSoil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSoils();
  }, []);

  const loadSoils = async () => {
    try {
      const res = await getSoilComparison();
      setSoils(res.data.data);
    } catch (err) {
      console.error('Failed to load soil comparison:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 rounded-2xl animate-shimmer"></div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-text mb-2">🔍 Compare Soil Types</h2>
        <p className="text-text-secondary max-w-xl mx-auto">
          Explore and compare all 6 soil types — click any card to learn more
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        {soils.map((soil) => {
          const isSelected = selectedSoil === soil.name;
          return (
            <div
              key={soil.name}
              onClick={() => setSelectedSoil(isSelected ? null : soil.name)}
              className={`bg-white rounded-2xl border-2 p-5 cursor-pointer card-hover animate-slide-up ${
                isSelected ? 'border-primary shadow-lg shadow-primary/10' : 'border-border'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: soil.color + '15' }}>
                  {soil.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text">{soil.name}</h3>
                  <p className="text-xs text-text-secondary">Click to explore</p>
                </div>
              </div>

              {/* Mini Property Bars */}
              <div className="space-y-2 mb-4">
                {[
                  { label: 'Fertility', value: soil.fertility, color: 'bg-primary' },
                  { label: 'Water Ret.', value: soil.waterRetention, color: 'bg-info' },
                  { label: 'Drainage', value: soil.drainage, color: 'bg-warning' }
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex items-center gap-2">
                    <span className="text-xs text-text-secondary w-16 shrink-0">{label}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }}></div>
                    </div>
                    <span className="text-xs font-medium text-text w-8 text-right">{value}%</span>
                  </div>
                ))}
              </div>

              {/* Best Crops */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {soil.bestCrops.map((crop, i) => (
                  <span key={i} className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded-full font-medium">{crop}</span>
                ))}
              </div>

              {/* Expanded Details */}
              {isSelected && (
                <div className="mt-4 pt-4 border-t border-border space-y-3 animate-slide-down">
                  <div>
                    <p className="text-xs font-semibold text-text mb-1.5">Key Characteristics:</p>
                    <ul className="space-y-1">
                      {soil.characteristics.map((c, i) => (
                        <li key={i} className="text-xs text-text-secondary flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">●</span> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-primary-50 rounded-lg p-2">
                      <p className="text-xs font-semibold text-primary mb-1">Strengths</p>
                      {soil.strengths.map((s, i) => (
                        <p key={i} className="text-xs text-text-secondary">✓ {s}</p>
                      ))}
                    </div>
                    <div className="bg-warning-light rounded-lg p-2">
                      <p className="text-xs font-semibold text-warning mb-1">Limitations</p>
                      {soil.limitations.map((l, i) => (
                        <p key={i} className="text-xs text-text-secondary">! {l}</p>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-text-secondary">Farming Suitability</p>
                    <p className="text-2xl font-black text-text">{soil.farmingSuitability}%</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CompareSoilTypes;
