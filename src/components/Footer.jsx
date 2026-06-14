import { FaLeaf, FaGithub, FaHeart } from 'react-icons/fa';

const Footer = () => (
  <footer className="bg-white border-t border-border mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white">
            <FaLeaf className="text-sm" />
          </div>
          <div>
            <p className="text-sm font-bold text-text">SoilVision AI</p>
            <p className="text-xs text-text-secondary">Smart Soil Analysis & Crop Recommendation</p>
          </div>
        </div>

        <p className="text-sm text-text-secondary flex items-center gap-1">
          Made with <FaHeart className="text-danger text-xs" /> for farmers and agriculture
        </p>

        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <span>React + Node.js + Python + OpenCV</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
