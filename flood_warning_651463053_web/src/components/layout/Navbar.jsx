import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'หน้าหลัก', icon: '🏠' },
    { path: '/map', label: 'แผนที่', icon: '🗺️' },
    { path: '/cctv', label: 'กล้อง CCTV', icon: '📹' },
    { path: '/alerts', label: 'การแจ้งเตือน', icon: '🔔' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200' 
          : 'bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <NavLink to="/" className="flex items-center space-x-3 group">
              <div className="w-16 h-16 flex items-center justify-center transition-all duration-300">
                <img 
                  src="/img/logo.png" 
                  alt="CRRU Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className={`font-bold text-xl tracking-tight transition-colors ${
                  isScrolled ? 'text-slate-800' : 'text-white'
                }`}>
                  WaterGuard
                </h1>
                <p className={`text-xs font-medium transition-colors ${
                  isScrolled ? 'text-slate-500' : 'text-blue-200'
                }`}>
                  ระบบเฝ้าระวังน้ำท่วม
                </p>
              </div>
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                      isActive
                        ? isScrolled
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                          : 'bg-white/20 text-white backdrop-blur-sm'
                        : isScrolled
                          ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          : 'text-blue-100 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Status Indicator */}
              <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full ${
                isScrolled ? 'bg-green-50' : 'bg-green-500/20'
              }`}>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className={`text-xs font-medium ${
                  isScrolled ? 'text-green-700' : 'text-green-200'
                }`}>
                  ระบบทำงานปกติ
                </span>
              </div>

              {/* Notification */}
              <button className={`relative p-2.5 rounded-xl transition-all ${
                isScrolled 
                  ? 'text-slate-600 hover:bg-slate-100' 
                  : 'text-white/80 hover:bg-white/10'
              }`}>
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl transition-all ${
                isScrolled 
                  ? 'text-slate-600 hover:bg-slate-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className={`px-4 py-4 space-y-2 ${
            isScrolled ? 'bg-white border-t border-slate-100' : 'bg-slate-900/95 backdrop-blur-md'
          }`}>
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : isScrolled
                        ? 'text-slate-600 hover:bg-slate-100'
                        : 'text-slate-300 hover:bg-slate-800'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
      
      {/* Spacer for fixed navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
