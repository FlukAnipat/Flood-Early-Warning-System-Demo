import React from 'react';

const SensorCard = ({ title, value, icon, color }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
      style={{
        boxShadow: `0 4px 12px ${color}20`,
        borderColor: `${color}30`
      }}
    >
      <div className="flex items-start">
        <div 
          className="w-14 h-14 rounded-xl flex items-center justify-center mr-4"
          style={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
            boxShadow: `0 4px 12px ${color}40`
          }}
        >
          <span className="text-white text-2xl">{icon}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
          <div 
            className="text-3xl font-bold"
            style={{ color }}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensorCard;
