import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { fetchLatestNews, getUnreadNewsCount } from '../../services/newsApi';

const Header = () => {
  const location = useLocation();
  const [newsDropdownOpen, setNewsDropdownOpen] = useState(false);
  const [latestNews, setLatestNews] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef(null);

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/': return 'Dashboard ภาพรวม';
      case '/dashboard': return 'Dashboard ภาพรวม';
      case '/news': return 'ข่าวสารและประกาศ';
      case '/map': return 'แผนที่ติดตามสถานการณ์';
      case '/cctv': return 'กล้องวงจรปิด (CCTV)';
      case '/alerts': return 'รายการแจ้งเตือน';
      case '/settings': return 'ตั้งค่าระบบ';
      default: return 'ระบบเฝ้าระวังน้ำท่วม';
    }
  };

  // Fetch unread count on mount
  useEffect(() => {
    const loadUnreadCount = async () => {
      const count = await getUnreadNewsCount();
      setUnreadCount(count);
    };
    loadUnreadCount();
  }, []);

  // Fetch news when dropdown opens
  useEffect(() => {
    if (newsDropdownOpen && latestNews.length === 0) {
      const loadNews = async () => {
        setIsLoading(true);
        const news = await fetchLatestNews(3);
        setLatestNews(news);
        setIsLoading(false);
      };
      loadNews();
    }
  }, [newsDropdownOpen, latestNews.length]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNewsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getTypeBadge = (type) => {
    switch (type) {
      case 'warning': return { bg: 'bg-orange-100', text: 'text-orange-600', label: 'เตือนภัย' };
      case 'alert': return { bg: 'bg-red-100', text: 'text-red-600', label: 'ฉุกเฉิน' };
      default: return { bg: 'bg-blue-100', text: 'text-blue-600', label: 'ข่าว' };
    }
  };

  return (
    <header className="h-[var(--header-height)] bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 flex items-center justify-between">
      {/* Left: Page Title & Breadcrumbs */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">
          {getPageTitle(location.pathname)}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5 flex items-center">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          ระบบทำงานปกติ • อัปเดตล่าสุด: {new Date().toLocaleTimeString('th-TH', {hour: '2-digit', minute:'2-digit'})}
        </p>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-4">
        {/* Search Bar - Hidden on small screens */}
        <div className="hidden md:flex relative">
          <input 
            type="text" 
            placeholder="ค้นหาสถานี..." 
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all w-64"
          />
          <span className="absolute left-3 top-2.5 text-slate-400">🔍</span>
        </div>

        {/* News Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setNewsDropdownOpen(!newsDropdownOpen)}
            className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <span className="text-xl">📰</span>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 rounded-full border-2 border-white text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Menu */}
          {newsDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-fade-in">
              {/* Header */}
              <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-800">ข่าวสารล่าสุด</h3>
                  <span className="text-xs text-slate-500">{unreadCount} รายการ</span>
                </div>
              </div>

              {/* News List */}
              <div className="max-h-80 overflow-y-auto">
                {isLoading ? (
                  <div className="p-6 text-center">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm text-slate-500">กำลังโหลด...</p>
                  </div>
                ) : (
                  latestNews.map((news) => {
                    const badge = getTypeBadge(news.type);
                    return (
                      <div 
                        key={news.id} 
                        className="px-4 py-3 hover:bg-slate-50 border-b border-slate-100 last:border-b-0 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <img 
                            src={news.image} 
                            alt="" 
                            className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.bg} ${badge.text}`}>
                                {badge.label}
                              </span>
                              <span className="text-[10px] text-slate-400">{news.time}</span>
                            </div>
                            <h4 className="text-sm font-semibold text-slate-800 line-clamp-2">
                              {news.title}
                            </h4>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
                <Link 
                  to="/news" 
                  onClick={() => setNewsDropdownOpen(false)}
                  className="block w-full text-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  ดูข่าวทั้งหมด →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
          <span className="text-xl">🔔</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Separator */}
        <div className="h-8 w-px bg-slate-200 mx-2"></div>

        {/* Profile Dropdown Trigger */}
        <div className="flex items-center cursor-pointer">
           <div className="text-right mr-3 hidden md:block">
              <p className="text-sm font-semibold text-slate-700">Admin User</p>
              <p className="text-xs text-slate-500">Operation Center</p>
           </div>
           {/* Mobile Profile Icon */}
           <div className="w-8 h-8 rounded-full bg-slate-200 md:hidden"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
