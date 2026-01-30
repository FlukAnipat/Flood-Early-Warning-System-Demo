import React from 'react';

const QuickNews = ({ news }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-h-[500px] overflow-hidden flex flex-col">
       <div className="flex items-center justify-between mb-6 flex-shrink-0">
          <div className="flex items-center">
             <span className="text-xl mr-3">📰</span>
             <h3 className="font-bold text-slate-800">ข่าวสารล่าสุด</h3>
          </div>
          <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline">
             ดูทั้งหมด
          </button>
       </div>
       
       <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
          {news.slice(0, 4).map((item, i) => (
             <div 
               key={i} 
               className="flex gap-4 group cursor-pointer p-2 rounded-xl hover:bg-slate-50 transition-colors"
             >
                <div className="w-16 h-16 rounded-lg bg-slate-200 overflow-hidden flex-shrink-0 relative">
                   <img 
                     src={item.image} 
                     alt="" 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                   />
                </div>
                <div>
                   <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-600 mb-1">
                      ประชาสัมพันธ์
                   </span>
                   <h4 className="text-sm font-semibold text-slate-700 line-clamp-2 leading-snug group-hover:text-blue-700 transition-colors">
                      {item.title}
                   </h4>
                   <p className="text-xs text-slate-400 mt-1">{item.date}</p>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export default QuickNews;
