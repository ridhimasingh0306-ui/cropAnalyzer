import { useState, useEffect } from 'react';
import { getWeather } from '../services/api';
import { FaThermometerHalf, FaTint, FaWind } from 'react-icons/fa';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Delhi');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadWeather(); }, []);

  const loadWeather = async (c) => {
    setLoading(true);
    try {
      const res = await getWeather(c || city);
      setWeather(res.data.data);
    } catch { /* fallback handled by server */ }
    finally { setLoading(false); }
  };

  const handleCitySearch = (e) => {
    e.preventDefault();
    loadWeather(city);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-border p-6 animate-shimmer h-52"></div>
    );
  }

  if (!weather) return null;

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-200/50 p-6 card-hover">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-text">🌤️ Weather</h3>
        <form onSubmit={handleCitySearch} className="flex gap-1">
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
            placeholder="City"
            className="w-24 px-2 py-1 text-xs rounded-lg border border-border focus:border-primary outline-none"
          />
          <button type="submit" className="text-xs bg-primary text-white px-2 py-1 rounded-lg">Go</button>
        </form>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">{weather.icon}</span>
        <div>
          <p className="text-3xl font-black text-text">{weather.temperature}°C</p>
          <p className="text-sm text-text-secondary capitalize">{weather.description}</p>
          <p className="text-xs text-text-secondary">{weather.city}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white/60 rounded-xl p-2 text-center">
          <FaThermometerHalf className="text-orange-500 mx-auto mb-1" />
          <p className="text-xs text-text-secondary">Temp</p>
          <p className="text-sm font-bold">{weather.temperature}°C</p>
        </div>
        <div className="bg-white/60 rounded-xl p-2 text-center">
          <FaTint className="text-blue-500 mx-auto mb-1" />
          <p className="text-xs text-text-secondary">Humidity</p>
          <p className="text-sm font-bold">{weather.humidity}%</p>
        </div>
        <div className="bg-white/60 rounded-xl p-2 text-center">
          <FaWind className="text-gray-500 mx-auto mb-1" />
          <p className="text-xs text-text-secondary">Wind</p>
          <p className="text-sm font-bold">{weather.windSpeed} km/h</p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-1.5">
        {weather.recommendation?.map((rec, i) => (
          <p key={i} className="text-xs text-text-secondary bg-white/50 rounded-lg px-3 py-1.5">{rec}</p>
        ))}
      </div>
    </div>
  );
};

export default WeatherWidget;
