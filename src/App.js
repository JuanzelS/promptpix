import React, { useState } from "react";
import { Camera, Sparkles, RefreshCw, Zap, Heart, Smile } from "lucide-react";

function App() {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [style, setStyle] = useState("funny");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
      setCaption("");
    }
  };

  const generateCaption = async () => {
    if (!image) return alert("Please upload an image first!");
    
    setLoading(true);
    setCaption("");

    try {
      const response = await fetch("http://localhost:5001/api/generate-caption", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: image,
          style: style
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error');
      }

      const data = await response.json();
      setCaption(data.caption);
      
    } catch (err) {
      console.error("Error:", err);
      alert(`Failed to generate caption: ${err.message}\n\nMake sure the backend server is running on http://localhost:5001`);
    }
    
    setLoading(false);
  };

  const styleIcons = {
    funny: <Smile className="w-5 h-5" />,
    serious: <Zap className="w-5 h-5" />,
    cute: <Heart className="w-5 h-5" />
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 sm:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-3xl mb-6 shadow-2xl animate-bounce">
            <Camera className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-4 drop-shadow-2xl">
            AI Caption
            <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Generator
            </span>
          </h1>
          <p className="text-white/90 text-lg sm:text-xl font-medium">
            ✨ Upload any image and get AI-powered captions instantly
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-10 border border-white/20">
          <div className="space-y-6">
            {/* Upload Area */}
            <div className="relative group">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="block cursor-pointer"
              >
                <div className="border-3 border-dashed border-purple-300 rounded-2xl p-12 text-center bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-xl">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4 group-hover:rotate-12 transition-transform duration-300">
                    <Camera className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Drop your image here
                  </h3>
                  <p className="text-gray-600 font-medium">
                    or click to browse • PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              </label>
            </div>

            {/* Style Selection */}
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
              <label className="block text-gray-800 font-bold text-lg mb-4">
                🎨 Choose Your Caption Style
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['funny', 'serious', 'cute'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`p-4 rounded-xl font-bold transition-all duration-300 flex flex-col items-center gap-2 ${
                      style === s
                        ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-xl scale-105'
                        : 'bg-white text-gray-700 hover:bg-gray-50 hover:scale-105'
                    }`}
                  >
                    {styleIcons[s]}
                    <span className="capitalize">{s}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateCaption}
              disabled={loading || !image}
              className={`w-full py-5 px-8 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                loading || !image
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white hover:shadow-2xl hover:scale-[1.02] active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-6 h-6 animate-spin" />
                  <span>Analyzing Your Image...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Generate AI Caption</span>
                </>
              )}
            </button>

            {/* Image Preview and Caption */}
            {image && (
              <div className="space-y-6 animate-fadeIn">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
                  <img
                    src={image}
                    alt="Preview"
                    className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {caption && (
                  <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 p-8 rounded-2xl shadow-xl border-2 border-purple-200 animate-slideUp">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      <p className="text-sm text-purple-600 font-bold uppercase tracking-wide">
                        Your AI Caption
                      </p>
                    </div>
                    <p className="text-gray-800 text-2xl font-bold leading-relaxed">
                      "{caption}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-white/20 backdrop-blur-lg px-6 py-4 rounded-2xl border border-white/30">
            <p className="text-white font-medium">
              <strong>🤖 Powered by OpenAI GPT-4 Vision</strong>
              <br />
              <span className="text-sm text-white/80">True AI-powered image understanding</span>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }
        
        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </div>
  );
}

export default App;
