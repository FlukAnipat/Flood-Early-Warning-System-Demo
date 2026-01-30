import React from 'react';

const NewsSection = ({ news }) => {
  const getNewsTypeColor = (type) => {
    switch (type) {
      case 'emergency':
        return '#F44336';
      case 'warning':
        return '#FF9800';
      case 'announcement':
        return '#2196F3';
      case 'info':
        return '#9E9E9E';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-red-600 text-base">📰</span>
          <h3 className="text-sm font-bold text-gray-800">ข่าวสารล่าสุด</h3>
        </div>
        <div className="bg-red-100 px-2 py-1 rounded-full">
          <span className="text-red-600 text-xs font-bold">
            มี {news.length} ข่าว
          </span>
        </div>
      </div>
      
      <div className="space-y-2">
        {news.slice(0, 2).map((item, index) => (
          <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <div className="flex-shrink-0">
              <div 
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: getNewsTypeColor(item.type) }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold text-gray-900 truncate">
                {item.title}
              </h4>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{item.source}</span>
                <span>{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {news.length > 2 && (
        <div className="mt-3 text-center">
          <button className="text-blue-600 text-xs font-medium hover:text-blue-800 transition-colors">
            ดูข่าวทั้งหมด →
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsSection;
