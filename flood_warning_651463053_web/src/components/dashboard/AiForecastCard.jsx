import React, { useState } from 'react';
import { STATION_DATA, AI_FORECAST_DATA, getWaterQualityColor, getWaterLevelStatus } from '../../data/systemData';

// SVG Icons
const Icons = {
  AI: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
  Water: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3c0 0-6 7-6 11a6 6 0 1012 0c0-4-6-11-6-11z" />
    </svg>
  ),
  TrendUp: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
};

const AiForecastCard = ({ forecast }) => {
  const [selectedStation, setSelectedStation] = useState(null);
  
  // ใช้ข้อมูลจาก floodForecasts แทน
  const floodForecasts = AI_FORECAST_DATA.floodForecasts || [];
  
  // คำนวณความเสี่ยงรวม
  const overallRisk = Math.round(
    floodForecasts.reduce((sum, s) => sum + s.currentWaterLevelPercent, 0) / floodForecasts.length
  );
  
  const getRiskStyle = (level) => {
    if (level >= 80) return { color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-300', gradient: 'from-red-500 to-rose-500' };
    if (level >= 60) return { color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-300', gradient: 'from-orange-500 to-amber-500' };
    if (level >= 40) return { color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-300', gradient: 'from-yellow-500 to-amber-400' };
    return { color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-300', gradient: 'from-green-500 to-emerald-500' };
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-violet-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-violet-200">
              <Icons.AI />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">AI พยากรณ์น้ำท่วม</h3>
              <p className="text-xs text-gray-500">ระบบวิเคราะห์อัตโนมัติ</p>
            </div>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${getRiskStyle(overallRisk).bg} ${getRiskStyle(overallRisk).color}`}>
            ความเสี่ยงรวม {overallRisk}%
          </div>
        </div>
      </div>
      
      {/* Water Flow Direction */}
      <div className="px-5 py-3 bg-blue-50 border-b border-blue-100">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-blue-700">ทิศทางการไหลของน้ำ</span>
          <div className="flex items-center gap-1 text-xs text-blue-600">
            <span className="font-semibold">ESP-4</span>
            <Icons.ArrowRight />
            <span className="font-semibold">ESP-3</span>
            <Icons.ArrowRight />
            <span className="font-semibold">ESP-2</span>
            <Icons.ArrowRight />
            <span className="font-semibold">ESP-1</span>
          </div>
        </div>
      </div>

      {/* Station Forecasts */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-3">
          {floodForecasts.map((station, idx) => {
            const waterQuality = getWaterQualityColor(station.waterQuality?.color || 'ใส');
            const riskStyle = getRiskStyle(station.currentWaterLevelPercent);
            const isSelected = selectedStation === station.deviceId;
            
            return (
              <div 
                key={station.deviceId}
                onClick={() => setSelectedStation(isSelected ? null : station.deviceId)}
                className={`rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? `${riskStyle.border} ${riskStyle.bg}` 
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-md'
                }`}
              >
                {/* Station Header */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shadow-md bg-gradient-to-br ${riskStyle.gradient}`}>
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{station.deviceName}</p>
                        <p className="text-xs text-gray-500">{station.deviceId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-bold ${riskStyle.color}`}>
                        {station.currentWaterLevelPercent}%
                      </div>
                      <div className={`text-xs font-medium ${riskStyle.color}`}>
                        {getWaterLevelStatus(station.currentWaterLevelPercent).status}
                      </div>
                    </div>
                  </div>
                  
                  {/* Water Level Bar */}
                  <div className="mt-3">
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${riskStyle.gradient} transition-all duration-700`}
                        style={{ width: `${station.currentWaterLevelPercent}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Quick Info Row */}
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      {/* Water Color */}
                      <div className="flex items-center gap-1.5">
                        <div 
                          className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: waterQuality.hex }}
                        ></div>
                        <span className="text-gray-600">{station.waterQuality?.color || 'ใส'}</span>
                      </div>
                      
                      {/* Safety Level */}
                      <span className={`px-2 py-0.5 rounded-full ${waterQuality.bg} ${waterQuality.text}`}>
                        {station.waterQuality?.safetyLevel || 'ปลอดภัย'}
                      </span>
                    </div>
                    
                    {/* Arrival Time */}
                    <div className="flex items-center gap-1 text-gray-500">
                      <Icons.Clock />
                      <span>คาดการณ์: <strong className="text-gray-700">{station.arrivalTime}</strong></span>
                    </div>
                  </div>
                </div>
                
                {/* Expanded Details */}
                {isSelected && (
                  <div className="px-4 pb-4 pt-2 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-2 bg-white rounded-lg">
                        <span className="text-gray-500">ระดับน้ำปัจจุบัน</span>
                        <p className="font-bold text-gray-900">{station.currentWaterLevel} ม.</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg">
                        <span className="text-gray-500">เพิ่มขึ้นคาดการณ์</span>
                        <p className="font-bold text-orange-600">+{station.waterLevelIncrease} ม.</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg">
                        <span className="text-gray-500">เวลาที่จะถึง</span>
                        <p className="font-bold text-gray-900">{station.timeToArrival}</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg">
                        <span className="text-gray-500">ความแม่นยำ</span>
                        <p className="font-bold text-green-600">{(station.confidence * 100).toFixed(0)}%</p>
                      </div>
                      <div className="col-span-2 p-2 bg-white rounded-lg">
                        <span className="text-gray-500 block mb-1">พื้นที่ได้รับผลกระทบ</span>
                        <p className="text-gray-700">{station.affectedAreas?.join(', ')}</p>
                      </div>
                      <div className="col-span-2 p-2 bg-white rounded-lg">
                        <span className="text-gray-500 block mb-1">สภาพน้ำ</span>
                        <p className="text-gray-700">{station.waterQuality?.description}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-100 bg-gray-50">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>AI อัปเดตล่าสุด: เมื่อสักครู่</span>
          </div>
          <span className="font-medium text-green-600">ความแม่นยำ: 92%</span>
        </div>
      </div>
    </div>
  );
};

export default AiForecastCard;
