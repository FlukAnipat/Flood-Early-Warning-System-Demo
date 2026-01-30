import React from 'react';

const getStatusColor = (status) => {
  switch (status) {
    case 'very_low':
      return '#2196F3';
    case 'low':
      return '#4CAF50';
    case 'moderate':
      return '#FFA000';
    case 'high':
      return '#FF9800';
    case 'very_high':
      return '#F44336';
    case 'normal':
      return '#4CAF50';
    case 'warning':
      return '#FF9800';
    case 'critical':
      return '#F44336';
    default:
      return '#9E9E9E';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'very_low':
      return 'ไม่เสี่ยง';
    case 'low':
      return 'เสี่ยงต่ำ';
    case 'moderate':
      return 'ปานกลาง';
    case 'high':
      return 'สูง';
    case 'very_high':
      return 'รุนแรงมาก';
    case 'normal':
      return 'ปกติ';
    case 'warning':
      return 'เฝ้าระวัง';
    case 'critical':
      return 'วิกฤต';
    default:
      return 'ไม่ทราบ';
  }
};

const DeviceInfoCard = ({ device, isSelected, onSelect }) => {
  const statusColor = getStatusColor(device.status);
  const isHighRisk = device.status === 'very_high' || device.status === 'high';

  return (
    <div 
      className={`bg-white rounded-lg shadow-md p-6 border-2 cursor-pointer transition-all ${
        isSelected ? 'border-blue-500 shadow-lg' : 'border-gray-200'
      }`}
      onClick={() => onSelect(device.deviceId)}
      style={{ borderColor: isSelected ? '#1565C0' : statusColor + '30' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="p-3 rounded-lg"
            style={{ backgroundColor: statusColor }}
          >
            <span className="text-white text-xl">
              {isHighRisk ? '⚠️' : '📡'}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{device.deviceId}</h3>
            <p className="text-sm text-gray-600">{device.location}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1 rounded-full text-white text-xs font-bold"
          style={{ backgroundColor: statusColor }}
        >
          {getStatusText(device.status)}
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">📍</span>
            <span className="text-gray-700">{device.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">🕐</span>
            <span className="text-gray-700">{device.lastUpdate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceInfoCard;
