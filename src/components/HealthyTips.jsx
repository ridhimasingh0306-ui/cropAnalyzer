import { useState, useEffect } from 'react';
import { getTips } from '../services/api';

const HealthyTips = () => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    loadTips();
  }, []);

  const loadTips = async () => {
    try {
      const res = await getTips();
      setTips(res.data.data);
    } catch {
      // Fallback tips
      setTips([
        { icon: "🌿", title: "Use Organic Compost", text: "Add compost to maintain soil health." },
        { icon: "💧", title: "Avoid Over-Irrigation", text: "Use drip irrigation for efficiency." },
        { icon: "🔄", title: "Rotate Crops", text: "Alternate crops each season." },
        { icon: "🧪", title: "Test Soil Periodically", text: "Get soil tested every season." }
      ]);
    }
  };

  return (
    <section id="tips" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-text mb-2">🌱 Healthy Soil Tips</h2>
        <p className="text-text-secondary max-w-xl mx-auto">
          Follow these expert farming tips to keep your soil healthy and productive
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 stagger-children">
        {tips.map((tip, i) => (
          <div key={i} className="bg-white rounded-2xl border border-border p-5 card-hover animate-slide-up text-center">
            <span className="text-4xl block mb-3">{tip.icon}</span>
            <h3 className="text-sm font-bold text-text mb-2">{tip.title}</h3>
            <p className="text-xs text-text-secondary leading-relaxed">{tip.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HealthyTips;
