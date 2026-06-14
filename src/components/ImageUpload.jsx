import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { HiCloudUpload, HiPhotograph, HiX } from 'react-icons/hi';
import { FaFlask } from 'react-icons/fa';

const ImageUpload = ({ onAnalyze, loading }) => {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const f = acceptedFiles[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.bmp'] },
    maxSize: 10 * 1024 * 1024,
    multiple: false
  });

  const handleAnalyze = () => {
    if (file) onAnalyze(file);
  };

  const clearImage = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <section id="upload" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-text mb-3">
          📸 Upload Soil Image
        </h2>
        <p className="text-text-secondary max-w-xl mx-auto">
          Take a clear photo of your soil sample and upload it for instant AI-powered analysis
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm p-6 sm:p-8">
        {!preview ? (
          <div
            {...getRootProps()}
            className={`upload-zone rounded-2xl p-12 sm:p-16 text-center cursor-pointer ${
              isDragActive ? 'drag-active' : ''
            }`}
          >
            <input {...getInputProps()} />
            <div className="animate-float">
              <HiCloudUpload className="text-6xl text-primary mx-auto mb-4" />
            </div>
            <p className="text-lg font-semibold text-text mb-2">
              {isDragActive ? 'Drop your soil image here!' : 'Drag & Drop your soil image'}
            </p>
            <p className="text-text-secondary text-sm mb-4">or click to browse files</p>
            <div className="flex items-center justify-center gap-3 text-xs text-text-secondary">
              <span className="bg-gray-100 px-3 py-1 rounded-full">JPG</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full">PNG</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full">WEBP</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full">Max 10MB</span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-scale-in">
            <div className="relative group">
              <img
                src={preview}
                alt="Soil preview"
                className="w-full max-h-80 object-cover rounded-xl border border-border"
              />
              <button
                onClick={clearImage}
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-colors"
              >
                <HiX className="text-lg text-text-secondary" />
              </button>
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary flex items-center gap-1.5">
                <HiPhotograph className="text-primary" />
                {file.name} — {(file.size / 1024 / 1024).toFixed(1)} MB
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="flex-1 inline-flex items-center justify-center gap-2 gradient-primary text-white py-3.5 rounded-xl font-bold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/25 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <FaFlask className="text-lg" /> Analyze Soil
                  </>
                )}
              </button>
              <button
                onClick={clearImage}
                disabled={loading}
                className="px-5 py-3.5 rounded-xl border border-border text-text-secondary font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ImageUpload;
