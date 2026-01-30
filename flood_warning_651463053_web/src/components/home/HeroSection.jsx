import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Animated Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating Water Drops Animation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl opacity-20 animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            >
              💧
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full border border-blue-400/30 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-blue-200 text-sm font-medium">ระบบทำงานปกติ • Real-time Monitoring</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              ระบบเฝ้าระวัง
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-500 bg-clip-text text-transparent">
                น้ำท่วมอัจฉริยะ
              </span>
            </h1>

            <p className="text-lg text-blue-100/80 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              ติดตามสถานการณ์น้ำท่วมแบบ Real-time ด้วยเทคโนโลยี IoT และ AI 
              สำหรับพื้นที่จังหวัดเชียงราย พัฒนาโดยมหาวิทยาลัยราชภัฏเชียงราย
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => navigate('/map')}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>🗺️</span>
                  <span>ดูแผนที่สถานการณ์</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
              
              <button 
                onClick={() => navigate('/cctv')}
                className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="flex items-center space-x-2">
                  <span>📹</span>
                  <span>ดูกล้อง CCTV</span>
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">4</p>
                <p className="text-blue-200/70 text-sm">สถานีตรวจวัด</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-blue-200/70 text-sm">ติดตามตลอดเวลา</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-white">AI</p>
                <p className="text-blue-200/70 text-sm">วิเคราะห์อัตโนมัติ</p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Card */}
              <div className="absolute inset-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">สถานะปัจจุบัน</h3>
                    <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">ปกติ</span>
                  </div>
                  
                  {/* Water Level Visualization */}
                  <div className="space-y-4">
                    {[
                      { name: 'สะพานน้ำกก', level: 18, status: 'ต่ำ', color: 'from-green-400 to-green-600' },
                      { name: 'ห้าแยกพ่อขุน', level: 35, status: 'ต่ำ', color: 'from-green-400 to-green-600' },
                      { name: 'ราชภัฏเชียงราย', level: 65, status: 'ปานกลาง', color: 'from-yellow-400 to-orange-500' },
                      { name: 'แม่ฟ้าหลวง', level: 92, status: 'สูง', color: 'from-orange-400 to-red-500' },
                    ].map((station, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-white/80">{station.name}</span>
                          <span className="text-white font-mono">{station.level}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${station.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${station.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Mini Cards */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-slate-200 animate-float">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <span className="text-xl">🌡️</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">อุณหภูมิ</p>
                    <p className="text-lg font-bold text-slate-800">28.5°C</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-slate-200 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <span className="text-xl">🌧️</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">ปริมาณฝน</p>
                    <p className="text-lg font-bold text-slate-800">12.5 mm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-20 fill-slate-50">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,101.3C1248,96,1344,64,1392,48L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
