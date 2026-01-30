import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'หน้าหลัก' },
    { path: '/map', label: 'แผนที่ติดตาม' },
    { path: '/cctv', label: 'กล้อง CCTV' },
    { path: '/alerts', label: 'การแจ้งเตือน' },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Top Border */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600"></div>
      
      {/* Main Footer */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Wave Decoration */}
        <div className="absolute top-0 left-0 right-0 opacity-5">
          <svg viewBox="0 0 1440 120" className="w-full h-20">
            <path fill="currentColor" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,101.3C1248,96,1344,64,1392,48L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <span className="text-2xl">🌊</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">WaterGuard</h3>
                  <p className="text-sm text-blue-300">Flood Warning System</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md mb-6">
                ระบบเฝ้าระวังและแจ้งเตือนน้ำท่วมแบบ Real-time สำหรับพื้นที่จังหวัดเชียงราย 
                พัฒนาโดยมหาวิทยาลัยราชภัฏเชียงราย เพื่อการเตือนภัยที่รวดเร็วและแม่นยำ
              </p>
              
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-slate-400 text-sm">
                  <span>📍</span>
                  <span>80 หมู่ 9 ต.บ้านดู่ อ.เมือง จ.เชียงราย 57100</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-400 text-sm">
                  <span>📞</span>
                  <span>0123456789</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-400 text-sm">
                  <span>✉️</span>
                  <span>waterguard@crru.ac.th</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4 flex items-center">
                <span className="w-8 h-0.5 bg-blue-500 mr-3 rounded"></span>
                เมนูลัด
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink 
                      to={link.path}
                      className="text-slate-400 hover:text-blue-400 text-sm transition-colors flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 mr-0 group-hover:mr-2 transition-all duration-200 rounded"></span>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Status */}
            <div>
              <h4 className="text-white font-semibold mb-4 flex items-center">
                <span className="w-8 h-0.5 bg-blue-500 mr-3 rounded"></span>
                สถานะระบบ
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">เซิร์ฟเวอร์หลัก</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">IoT Sensors</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs">4/4 Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">AI Analysis</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs">Running</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <p className="text-slate-500 text-sm text-center md:text-left">
                © {currentYear} มหาวิทยาลัยราชภัฏเชียงราย (CRRU). สงวนลิขสิทธิ์.
              </p>
              <div className="flex items-center space-x-6">
                <span className="text-slate-600 text-xs">
                  Version 2.0.0
                </span>
                <span className="text-slate-600 text-xs">
                  Last Update: {new Date().toLocaleDateString('th-TH')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
