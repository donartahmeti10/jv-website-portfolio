import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
  const images = [
    'https://example.invalid',
    'https://example.invalid',
    'https://example.invalid',
    // 'https://example.invalid'
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative">
      <div className="relative h-screen overflow-hidden">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out transform ${
              index === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentImage ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 flex flex-col items-center justify-center text-center px-4 z-5">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg animate-fade-in">
            Empowering a Sustainable Future
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md animate-fade-in-delay">
            JV lead the way in clean energy, innovative electrical systems, and trusted partnerships across Switzerland and Kosovo.
          </p>
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl animate-slide-up">
            Discover Our Solutions
          </button>
        </div>
      </div>

      <div className="container mx-auto py-24 px-6 md:px-12 lg:px-24 bg-gray-50">
        <div className="grid gap-16">
          <div id="jv-group" className="group">
            <div className="flex flex-col lg:flex-row items-center bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
              <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-8">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">JV Group</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Nga një pasion në Zvicër, në një lidership në energji të pastër. Që nga viti 2003, JV Group është shndërruar nga një hobi në një rrjet ndërkombëtar inovativ me ekspertizë në sisteme elektrike dhe solare. Me zyre në Zvicër dhe Kosovë ne ofrojmë zgjidhje të zgjuara për një të ardhme më të pastër dhe më efikase.
                </p>
              <a
  href="https://example.invalid"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
>
  Shiko më shum
</a>
              </div>
              <div className="lg:w-1/2 relative overflow-hidden rounded-2xl">
                <img 
                  src="https://example.invalid" 
                  alt="JV Group" 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>

          <div id="jv-treuhand" className="group">
            <div className="flex flex-col lg:flex-row-reverse items-center p-10 rounded-3xl shadow-lg border border-blue-200/50 hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
              <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pl-8">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">JV Treuhand</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  JV Treuhand specializes in financial and fiduciary services, providing trusted solutions for businesses and individuals. With a focus on transparency and efficiency, we support our clients in Switzerland and beyond, ensuring their financial success through expert advisory and management.
                </p>
                            <a
  href="https://example.invalid"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
>
  Shiko më shum
</a>
              </div>
              <div className="lg:w-1/2 relative overflow-hidden rounded-2xl">
                <img 
                  src="https://example.invalid" 
                  alt="JV Treuhand" 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>

          <div id="jv-engineering" className="group">
            <div className="flex flex-col lg:flex-row items-center bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
              <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-8">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">JV Engineering</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  JV Engineering leads in electrical and solar system solutions. Our team designs and implements cutting-edge technologies to power homes and businesses with clean, efficient energy, driving sustainability and innovation in every project.
                </p>
                            <a
  href="https://example.invalid"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
>
  Shiko më shum
</a>
              </div>
              <div className="lg:w-1/2 relative overflow-hidden rounded-2xl">
                <img 
                  src="https://example.invalid" 
                  alt="JV Engineering" 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>

          <div id="jva" className="group">
            <div className="flex flex-col lg:flex-row-reverse items-center p-10 rounded-3xl shadow-lg border border-emerald-200/50 hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2">
              <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pl-8">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">JVA</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  JVA brings our expertise in clean energy and associate networks to Kosovo. We collaborate with local partners to deliver sustainable electrical and solar solutions, empowering communities with reliable and eco-friendly energy systems.
                </p>
                       <a
  href="https://example.invalid"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
>
  Shiko më shum
</a>
              </div>
              <div className="lg:w-1/2 relative overflow-hidden rounded-2xl">
                <img 
                  src="https://example.invalid" 
                  alt="JVA" 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-fade-in-delay {
          animation: fadeIn 1s ease-out 0.3s forwards;
          opacity: 0;
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Banner;