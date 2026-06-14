import { useState, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import AnalysisResult from './components/AnalysisResult';
import CropRecommendations from './components/CropRecommendations';
import WeatherWidget from './components/WeatherWidget';
import CompareSoilTypes from './components/CompareSoilTypes';
import HealthyTips from './components/HealthyTips';
import Footer from './components/Footer';
import { analyzeSoil } from './services/api';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const resultsRef = useRef(null);

  const handleAnalyze = async (file) => {
    setLoading(true);
    setResult(null);
    setImagePreview(URL.createObjectURL(file));

    try {
      const res = await analyzeSoil(file);
      setResult(res.data);
      toast.success(`Detected: ${res.data.analysis.soilType} (${res.data.analysis.confidence}% confidence)`, {
        duration: 5000,
        icon: '🌱'
      });
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Analysis failed. Is the server running?');
      console.error('Analysis error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: 500 },
          success: { style: { background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' } },
          error: { style: { background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' } },
        }}
      />

      <Header />

      <ImageUpload onAnalyze={handleAnalyze} loading={loading} />

      {/* Loading State */}
      {loading && (
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl border border-border p-12 text-center animate-pulse">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-text mb-2">Analyzing Your Soil...</p>
            <p className="text-sm text-text-secondary">Our AI is processing the image using computer vision</p>
            <div className="flex justify-center gap-4 mt-6">
              {['Preprocessing Image', 'Extracting Colors', 'Classifying Soil', 'Generating Report'].map((step, i) => (
                <span key={i} className="text-xs bg-primary-50 text-primary px-3 py-1 rounded-full font-medium">{step}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <>
          <AnalysisResult result={result} imagePreview={imagePreview} />
          <CropRecommendations crops={result.cropRecommendations} soilType={result.analysis.soilType} />

          {/* Weather + Farming Tips Row */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <WeatherWidget />
              <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-6">
                <h3 className="text-lg font-bold text-text mb-4">🚜 Farming Tips for {result.analysis.soilType}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.soilInfo.farmingTips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-2 bg-primary-50/50 rounded-xl p-3">
                      <span className="text-primary mt-0.5 shrink-0">▸</span>
                      <p className="text-sm text-text-secondary">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Always-visible sections */}
      <CompareSoilTypes />
      <HealthyTips />
      <Footer />
    </div>
  );
}

export default App;
