import React from 'react';
import { Link } from 'react-router-dom';
import { STATION_DATA } from '../data/systemData';

const LandingPage = () => {
  const features = [
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Dashboard แบบเรียลไทม์', 
      desc: 'แสดงข้อมูลสรุปสถานการณ์น้ำท่วมพร้อมกราฟและสถิติที่เข้าใจง่าย',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      title: 'แผนที่แบบโต้ตอบ', 
      desc: 'แสดงตำแหน่งสถานีตรวจวัดและสถานะระดับน้ำบนแผนที่',
      gradient: 'from-emerald-500 to-teal-500'
    },
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: 'กล้อง CCTV', 
      desc: 'ดูภาพจากกล้องวงจรปิดในพื้นที่เสี่ยงแบบ Live',
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      title: 'แจ้งเตือนอัตโนมัติ', 
      desc: 'ระบบแจ้งเตือนเมื่อน้ำสูงถึงระดับอันตรายทันที',
      gradient: 'from-red-500 to-orange-500'
    },
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      ),
      title: 'ข่าวสารและประกาศ', 
      desc: 'ติดตามข่าวสารและประกาศเตือนภัยจากหน่วยงาน',
      gradient: 'from-amber-500 to-yellow-500'
    },
    { 
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'AI วิเคราะห์พยากรณ์', 
      desc: 'ระบบ AI วิเคราะห์และพยากรณ์สถานการณ์น้ำท่วมล่วงหน้า',
      gradient: 'from-indigo-500 to-violet-500'
    },
  ];

  const technologies = [
    { 
      category: 'Hardware (IoT)', 
      icon: '🔧',
      items: ['ESP32 Microcontroller', 'Liquid Level Sensor XKC-Y25-V', 'Rain Sensor YL-83', 'Solar Panel + Battery']
    },
    { 
      category: 'Software', 
      icon: '💻',
      items: ['React.js 18', 'TailwindCSS', 'Vite', 'Node.js', 'Firebase Realtime Database']
    },
    { 
      category: 'AI/ML', 
      icon: '🤖',
      items: ['Water Level Prediction', 'CCTV Image Analysis', 'Object Detection', 'Smart Alert System', 'Time Series Forecasting']
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex items-center justify-center">
                <img 
                  src="/img/logo.png" 
                  alt="CRRU Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">CRRU Flood early warning system</h1>
                <p className="text-xs text-blue-300">ระบบเฝ้าระวังน้ำท่วมล่วงหน้า</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">คุณสมบัติ</a>
              <a href="#stations" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">สถานี</a>
              <a href="#technology" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">เทคโนโลยี</a>
            </nav>
            
            <Link 
              to="/login" 
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 text-sm font-semibold"
            >
              เข้าสู่ระบบ
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-500/10 to-transparent rounded-full"></div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-8 border border-white/20 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-sm text-gray-200">ระบบทำงานปกติ • เชื่อมต่อ 4/4 สถานี</span>
              </div>
              
              {/* Main Title */}
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                CRRU Flood early
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                warning system
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                ระบบเฝ้าระวังน้ำท่วมล่วงหน้า ด้วยเทคโนโลยี IoT และ AI สำหรับพื้นที่จังหวัดเชียงราย
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/login" 
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl font-semibold text-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1"
                >
                  เข้าสู่ระบบ →
                </Link>
                <a 
                  href="#features" 
                  className="px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  ดูรายละเอียด
                </a>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10">
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-bold text-white">4</p>
                  <p className="text-gray-400 text-sm mt-1">สถานีตรวจวัด</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-bold text-white">24/7</p>
                  <p className="text-gray-400 text-sm mt-1">ติดตามตลอดเวลา</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">AI</p>
                  <p className="text-gray-400 text-sm mt-1">วิเคราะห์อัตโนมัติ</p>
                </div>
              </div>
            </div>
            
            {/* Live Station Status */}
            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-white">สถานะระดับน้ำ Live</h3>
                  <span className="text-xs text-gray-400">{new Date().toLocaleTimeString('th-TH')}</span>
                </div>
                <div className="space-y-4">
                  {STATION_DATA.map((station) => {
                    const statusColor = station.waterLevel >= 70 ? 'bg-red-500' : station.waterLevel >= 40 ? 'bg-yellow-500' : 'bg-green-500';
                    const statusLabel = station.waterLevel >= 70 ? 'วิกฤต' : station.waterLevel >= 40 ? 'เฝ้าระวัง' : 'ปกติ';
                    
                    return (
                      <div key={station.id} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold ${statusColor}`}>
                              {station.id.replace('ESP-', '')}
                            </div>
                            <div>
                              <p className="text-white font-semibold text-sm">{station.name}</p>
                              <p className="text-gray-400 text-xs">{station.id}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                            statusLabel === 'ปกติ' ? 'bg-green-500/20 text-green-400' :
                            statusLabel === 'เฝ้าระวัง' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {statusLabel}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${statusColor} transition-all duration-500`}
                              style={{ width: `${station.waterLevel}%` }}
                            ></div>
                          </div>
                          <span className="text-white font-mono text-sm w-12 text-right">{station.waterLevel}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative" id="features">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">คุณสมบัติของระบบ</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">ระบบมีฟังก์ชันครบครันสำหรับการติดตามและเฝ้าระวังสถานการณ์น้ำท่วม</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg text-white group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stations Section */}
      <section className="py-24 relative" id="stations">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-transparent"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">สถานีตรวจวัด</h2>
            <p className="text-gray-400">ติดตามสถานะระดับน้ำจาก 4 สถานีหลักแบบเรียลไทม์</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATION_DATA.map((station) => {
              const statusColor = station.waterLevel >= 70 ? 'red' : station.waterLevel >= 40 ? 'yellow' : 'green';
              const statusLabel = station.waterLevel >= 70 ? 'วิกฤต' : station.waterLevel >= 40 ? 'เฝ้าระวัง' : 'ปกติ';
              
              return (
                <div key={station.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-${statusColor}-500/20 flex items-center justify-center`}>
                      <span className={`text-${statusColor}-400 font-bold text-lg`}>
                        {station.id.replace('ESP-', '')}
                      </span>
                    </div>
                    <span className={`px-3 py-1 bg-${statusColor}-500/20 text-${statusColor}-400 rounded-full text-xs font-medium`}>
                      {statusLabel}
                    </span>
                  </div>
                  <h3 className="text-white font-bold mb-1">{station.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{station.location}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">ระดับน้ำ</span>
                      <span className="text-white font-bold">{station.waterLevel}%</span>
                    </div>
                    <div className={`h-2 bg-white/10 rounded-full overflow-hidden`}>
                      <div 
                        className={`h-full bg-${statusColor}-500 rounded-full`}
                        style={{ width: `${station.waterLevel}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24" id="technology">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">เทคโนโลยีที่ใช้</h2>
            <p className="text-gray-400">พัฒนาด้วยเทคโนโลยีที่ทันสมัยและมีประสิทธิภาพ</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {technologies.map((tech, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold text-white mb-6">{tech.category}</h3>
                <ul className="space-y-3">
                  {tech.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 shadow-2xl shadow-blue-500/20">
            <h2 className="text-3xl font-bold text-white mb-4">พร้อมใช้งานระบบแล้ว?</h2>
            <p className="text-blue-100 mb-8 text-lg">เข้าสู่ระบบเพื่อติดตามสถานการณ์น้ำท่วมแบบเรียลไทม์</p>
            <Link 
              to="/login" 
              className="inline-block px-10 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1"
            >
              เข้าสู่ระบบ →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src="/img/logo.png" 
                  alt="CRRU Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-white font-bold">CRRU Flood early warning system</p>
                <p className="text-gray-500 text-sm">มหาวิทยาลัยราชภัฏเชียงราย</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">© 2026 รหัสนักศึกษา 651463053 - CRRU</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
