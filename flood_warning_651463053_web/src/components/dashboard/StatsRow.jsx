import React from 'react';

const StatsRow = ({ deviceData }) => {
  const stats = [
    { 
      title: "อุณหภูมิเฉลี่ย", 
      value: `${deviceData.temperature.toFixed(1)}°C`, 
      trend: "+0.5%", 
      icon: "🌡️", 
      color: "text-orange-600", 
      bg: "bg-orange-50", 
      border: "border-orange-100" 
    },
    { 
      title: "ความชื้นสัมพัทธ์", 
      value: `${deviceData.humidity.toFixed(0)}%`, 
      trend: "-2%", 
      icon: "💧", 
      color: "text-blue-600", 
      bg: "bg-blue-50", 
      border: "border-blue-100" 
    },
    { 
      title: "ปริมาณฝนสะสม", 
      value: `${deviceData.rainfall.toFixed(1)} mm`, 
      trend: "0%", 
      icon: "🌧️", 
      color: "text-purple-600", 
      bg: "bg-purple-50", 
      border: "border-purple-100" 
    },
    { 
      title: "สถานะระบบ", 
      value: "ปกติ", 
      sub: "Online", 
      icon: "🟢", 
      color: "text-green-600", 
      bg: "bg-green-50", 
      border: "border-green-100" 
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className={`bg-white rounded-2xl p-5 border ${stat.border} shadow-sm hover:shadow-md transition-all duration-300 group`}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </h3>
              
              <div className="flex items-center mt-2">
                {stat.sub ? (
                   <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                      {stat.sub}
                   </span>
                ) : (
                   <span className={`text-xs font-semibold ${stat.trend.startsWith('+') ? 'text-red-500' : 'text-green-500'} flex items-center`}>
                      {stat.trend} 
                      <span className="text-slate-400 ml-1 font-normal">vs ชั่วโมงก่อน</span>
                   </span>
                )}
              </div>
            </div>
            
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
              <span className="text-xl">{stat.icon}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;
