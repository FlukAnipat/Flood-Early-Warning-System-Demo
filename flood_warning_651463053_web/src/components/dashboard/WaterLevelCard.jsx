import React from 'react';
import { getWaterLevelStatus } from '../../data/systemData';

const WaterLevelCard = ({ deviceData }) => {
  const waterStatus = getWaterLevelStatus(deviceData.waterLevel);
  const percentage = Math.round(deviceData.waterLevel);

  const getBarColor = (status) => {
    if (status.includes('blue')) return 'bg-blue-500';
    if (status.includes('green')) return 'bg-green-500';
    if (status.includes('yellow')) return 'bg-yellow-500';
    if (status.includes('orange')) return 'bg-orange-500';
    if (status.includes('red')) return 'bg-red-500';
    return 'bg-blue-500';
  };

  const barColor = getBarColor(waterStatus.text);

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">ระดับน้ำปัจจุบัน</h3>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Real-time
            </div>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${waterStatus.bg} ${waterStatus.text}`}>
          {waterStatus.label}
        </span>
      </div>

      {/* Main Display */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex-1">
          <div className="flex items-baseline gap-1 mb-2">
            <span className={`text-3xl font-bold ${waterStatus.text}`}>{percentage}</span>
            <span className="text-xl text-gray-400">%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full ${barColor} rounded-full transition-all duration-500`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-700">
            {deviceData.waterMeter?.toFixed(1) || (deviceData.waterLevel * 0.1 + 1.0).toFixed(1)}
          </span>
          <span className="text-gray-400 text-sm ml-1">ม.</span>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-100">
        <span>อัปเดต: {deviceData.lastUpdate}</span>
        <span className={`font-medium ${waterStatus.text}`}>{waterStatus.status}</span>
      </div>
    </div>
  );
};

export default WaterLevelCard;
