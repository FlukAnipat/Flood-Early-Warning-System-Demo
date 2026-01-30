import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchNews } from '../services/newsApi';

const Icons = {
  Newspaper: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
  ),
  Calendar: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Eye: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  User: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Close: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  ArrowLeft: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  ),
};

const NewsPage = () => {
  const [newsData, setNewsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadNews = async () => {
      setIsLoading(true);
      const data = await fetchNews();
      setNewsData(data);
      setIsLoading(false);
    };
    loadNews();
  }, []);

  const getTypeBadge = (type) => {
    switch (type) {
      case 'warning': return { bg: 'bg-gradient-to-r from-orange-500 to-amber-500', text: 'text-white', label: 'เตือนภัย' };
      case 'alert': return { bg: 'bg-gradient-to-r from-red-500 to-rose-500', text: 'text-white', label: 'ฉุกเฉิน' };
      default: return { bg: 'bg-gradient-to-r from-blue-500 to-indigo-500', text: 'text-white', label: 'ประชาสัมพันธ์' };
    }
  };

  const filteredNews = filter === 'all' ? newsData : newsData.filter(n => n.type === filter);

  const formatContent = (content) => {
    if (!content) return '';
    return content.split('\\n').map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg border border-white/10">
              <Icons.Newspaper className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">ข่าวสารและประกาศ</h1>
              <p className="text-blue-100 mt-1">ติดตามข่าวสารสถานการณ์น้ำล่าสุดจากศูนย์ข้อมูล</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <div className="text-3xl font-bold">{newsData.length}</div>
              <div className="text-blue-200 text-sm">ข่าวทั้งหมด</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-right">
              <div className="text-3xl font-bold">{newsData.filter(n => n.type === 'warning' || n.type === 'alert').length}</div>
              <div className="text-blue-200 text-sm">ประกาศเตือนภัย</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'ทั้งหมด', count: newsData.length },
          { key: 'alert', label: 'ฉุกเฉิน', count: newsData.filter(n => n.type === 'alert').length },
          { key: 'warning', label: 'เตือนภัย', count: newsData.filter(n => n.type === 'warning').length },
          { key: 'info', label: 'ประชาสัมพันธ์', count: newsData.filter(n => n.type === 'info').length },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === tab.key
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500">กำลังโหลดข่าวสาร...</p>
          </div>
        </div>
      ) : (
        /* News Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((news) => {
            const badge = getTypeBadge(news.type);
            return (
              <div 
                key={news.id} 
                className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 overflow-hidden border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedNews(news)}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg ${badge.bg} ${badge.text}`}>
                      {badge.label}
                    </span>
                  </div>

                  {/* Category */}
                  {news.category && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md text-xs font-medium text-gray-700">
                        {news.category}
                      </span>
                    </div>
                  )}

                  {/* Time on image */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white text-sm">
                    <Icons.Calendar className="w-4 h-4" />
                    <span>{news.time}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {news.title}
                  </h3>
                  
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">
                    {news.desc}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      {news.author && (
                        <span className="flex items-center gap-1">
                          <Icons.User className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[100px]">{news.author}</span>
                        </span>
                      )}
                      {news.views && (
                        <span className="flex items-center gap-1">
                          <Icons.Eye className="w-3.5 h-3.5" />
                          {news.views.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      อ่านเพิ่มเติม <Icons.ArrowRight />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header Image */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={selectedNews.image} 
                alt={selectedNews.title}
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white/30 transition-colors"
              >
                <Icons.Close />
              </button>

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${getTypeBadge(selectedNews.type).bg}`}>
                  {getTypeBadge(selectedNews.type).label}
                </span>
              </div>

              {/* Title on Image */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{selectedNews.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                  {selectedNews.date && (
                    <span className="flex items-center gap-1.5">
                      <Icons.Calendar className="w-4 h-4" />
                      {selectedNews.date}
                    </span>
                  )}
                  {selectedNews.author && (
                    <span className="flex items-center gap-1.5">
                      <Icons.User className="w-4 h-4" />
                      {selectedNews.author}
                    </span>
                  )}
                  {selectedNews.views && (
                    <span className="flex items-center gap-1.5">
                      <Icons.Eye className="w-4 h-4" />
                      {selectedNews.views.toLocaleString()} views
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 max-h-[40vh] overflow-y-auto">
              {/* Description */}
              <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
                <p className="text-blue-800 font-medium">{selectedNews.desc}</p>
              </div>

              {/* Full Content */}
              <div className="prose prose-slate max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {formatContent(selectedNews.fullContent)}
                </div>
              </div>

              {/* Category Tag */}
              {selectedNews.category && (
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-600">
                    <Icons.Tag className="w-4 h-4" />
                    {selectedNews.category}
                  </span>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button 
                onClick={() => setSelectedNews(null)}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Icons.ArrowLeft className="w-5 h-5" />
                กลับไปหน้าข่าว
              </button>
              <Link 
                to="/dashboard"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all"
              >
                ไปหน้าหลัก
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;
