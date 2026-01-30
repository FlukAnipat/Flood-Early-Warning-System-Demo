import { DeviceStatus, Trend, NewsType } from '../types';

export const getStatusColor = (status) => {
  switch (status) {
    case DeviceStatus.VERY_LOW:
      return '#2196F3';
    case DeviceStatus.LOW:
      return '#4CAF50';
    case DeviceStatus.MODERATE:
      return '#FFA000';
    case DeviceStatus.HIGH:
      return '#FF9800';
    case DeviceStatus.VERY_HIGH:
      return '#F44336';
    case DeviceStatus.NORMAL:
      return '#4CAF50';
    case DeviceStatus.WARNING:
      return '#FF9800';
    case DeviceStatus.CRITICAL:
      return '#F44336';
    default:
      return '#9E9E9E';
  }
};

export const getStatusText = (status) => {
  switch (status) {
    case DeviceStatus.VERY_LOW:
      return 'ไม่เสี่ยง';
    case DeviceStatus.LOW:
      return 'เสี่ยงต่ำ';
    case DeviceStatus.MODERATE:
      return 'ปานกลาง';
    case DeviceStatus.HIGH:
      return 'สูง';
    case DeviceStatus.VERY_HIGH:
      return 'รุนแรงมาก';
    case DeviceStatus.NORMAL:
      return 'ปกติ';
    case DeviceStatus.WARNING:
      return 'เฝ้าระวัง';
    case DeviceStatus.CRITICAL:
      return 'วิกฤต';
    default:
      return 'ไม่ทราบ';
  }
};

export const getTrendText = (trend) => {
  switch (trend) {
    case Trend.INCREASING:
      return 'เพิ่มขึ้น';
    case Trend.DECREASING:
      return 'ลดลง';
    case Trend.STABLE:
      return 'คงที่';
    default:
      return 'ไม่ทราบ';
  }
};

export const getWaterLevelColor = (level) => {
  if (level >= 85) return '#F44336';
  if (level >= 70) return '#FF9800';
  if (level >= 40) return '#FFA000';
  if (level >= 20) return '#4CAF50';
  return '#2196F3';
};

export const getWaterLevelStatus = (level) => {
  if (level >= 85) return 'เสี่ยงอุทกภัยระดับรุนแรงมาก';
  if (level >= 70) return 'เสี่ยงอุทกภัยระดับสูง';
  if (level >= 40) return 'เสี่ยงอุทกภัยระดับปานกลาง';
  if (level >= 20) return 'เสี่ยงอุทกภัยระดับต่ำ';
  return 'ไม่เสี่ยงต่อการเกิดอุทกภัย';
};

export const getNewsTypeColor = (type) => {
  switch (type) {
    case NewsType.EMERGENCY:
      return '#F44336';
    case NewsType.WARNING:
      return '#FF9800';
    case NewsType.ANNOUNCEMENT:
      return '#2196F3';
    case NewsType.INFO:
      return '#9E9E9E';
    default:
      return '#9E9E9E';
  }
};

export const formatTime = (date) => {
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')} น.`;
};

export const getWaterLevelIcon = (level) => {
  if (level >= 85) return '⚠️';
  if (level >= 70) return '⚠️';
  if (level >= 40) return '⚠️';
  if (level >= 20) return '💧';
  return '💧';
};
