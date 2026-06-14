import { FaLeaf, FaGithub } from 'react-icons/fa';
import { HiLightningBolt } from 'react-icons/hi';

const Header = ({ onScrollToUpload }) => {
  return (
    <>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center text-white shadow-md">
              <FaLeaf className="text-lg" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-text leading-tight">SoilVision AI</h1>
              <p className="text-[10px] text-text-secondary leading-tight -mt-0.5">Smart Soil Analysis</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-sm">
            <a href="#upload" className="px-3 py-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-50 transition-colors font-medium">Analyze</a>
            <a href="#compare" className="px-3 py-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-50 transition-colors font-medium">Compare</a>
            <a href="#tips" className="px-3 py-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-50 transition-colors font-medium">Tips</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-48 h-48 bg-green-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal-300 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-sm px-4 py-1.5 rounded-full mb-6 border border-white/20">
              <HiLightningBolt className="text-yellow-300" />
              <span>AI-Powered Computer Vision Analysis</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5">
              Analyze Your Soil
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-teal-300">
                Grow Smarter
              </span>
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mb-8 leading-relaxed">
              Upload a photo of your soil and let our AI classify the soil type, recommend the best crops,
              and provide personalized farming insights — all in seconds.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#upload"
                className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-gray-50 transition-colors shadow-xl text-lg">
                <FaLeaf /> Analyze Soil Now
              </a>
              <a href="#compare"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-medium px-6 py-3.5 rounded-xl hover:bg-white/20 transition-colors border border-white/20">
                Compare Soil Types
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { value: '6', label: 'Soil Types' },
                { value: '9', label: 'Crop Analysis' },
                { value: 'Real', label: 'CV Analysis' },
                { value: '< 3s', label: 'Results Time' }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
