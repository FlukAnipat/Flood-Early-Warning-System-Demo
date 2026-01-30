import { Router } from 'express';
import { devices } from '../data/devices.js';

const router = Router();

// Get current AI forecast
router.get('/', (req, res) => {
  const now = new Date();
  
  // Generate mock AI forecast based on current device data
  const forecast = {
    title: 'พยากรณ์การแพร่กระจายน้ำท่วม',
    description: 'ระบบ AI วิเคราะห์ข้อมูลจากเซ็นเซอร์ทั้ง 4 จุด',
    riskLevel: calculateOverallRisk(),
    confidence: 0.92,
    timeFrame: '24 ชั่วโมงข้างหน้า',
    generatedAt: now.toISOString(),
    recommendations: generateRecommendations(),
    floodForecasts: devices.map(device => generateDeviceForecast(device, now))
  };
  
  res.json({
    success: true,
    data: forecast
  });
});

// Get forecast history
router.get('/history', (req, res) => {
  const { days = 7 } = req.query;
  const now = new Date();
  
  // Generate mock historical forecasts
  const history = [];
  
  for (let i = parseInt(days) - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    
    history.push({
      date: date.toISOString().split('T')[0],
      riskLevel: ['ต่ำ', 'ปานกลาง', 'สูง', 'วิกฤต'][Math.floor(Math.random() * 4)],
      avgWaterLevel: 30 + Math.random() * 40,
      maxWaterLevel: 50 + Math.random() * 40,
      alertCount: Math.floor(Math.random() * 10),
      accuracy: 0.85 + Math.random() * 0.1
    });
  }
  
  res.json({
    success: true,
    data: history
  });
});

// Helper functions
function calculateOverallRisk() {
  const criticalCount = devices.filter(d => d.status === 'critical').length;
  const warningCount = devices.filter(d => d.status === 'warning').length;
  
  if (criticalCount > 0) return 'วิกฤต';
  if (warningCount > 1) return 'สูง';
  if (warningCount === 1) return 'ปานกลาง';
  return 'ต่ำ';
}

function generateRecommendations() {
  const recommendations = [];
  const hasEmergency = devices.some(d => d.status === 'critical');
  const hasWarning = devices.some(d => d.status === 'warning');
  
  if (hasEmergency) {
    recommendations.push('🚨 อพยพทันที! พื้นที่ ESP-4 มีน้ำท่วมรุนแรง');
    recommendations.push('📦 เตรียมของสำคัญและเอกสารทางการ');
    recommendations.push('📱 ติดตามข่าวสารจากทางการอย่างใกล้ชิด');
  }
  
  if (hasWarning) {
    recommendations.push('⚠️ เฝ้าระวังระดับน้ำในพื้นที่เสี่ยง');
    recommendations.push('🏠 ย้ายของมีค่าไปยังที่สูง');
  }
  
  recommendations.push('🔋 ชาร์จแบตเตอรี่อุปกรณ์สื่อสาร');
  recommendations.push('📞 เตรียมเบอร์ติดต่อฉุกเฉิน');
  
  return recommendations;
}

function generateDeviceForecast(device, now) {
  const delayHours = {
    'ESP-4': 0,
    'ESP-3': 3,
    'ESP-2': 8,
    'ESP-1': 15
  };
  
  const delay = delayHours[device.id] || 0;
  const arrivalTime = new Date(now.getTime() + delay * 60 * 60 * 1000);
  
  return {
    deviceId: device.id,
    deviceName: device.name,
    currentStatus: getStatusText(device.status),
    forecastStatus: getForecastStatus(device.currentReading.waterLevel, device.currentReading.trend),
    arrivalTime: delay === 0 ? 'ปัจจุบัน' : formatTime(arrivalTime),
    timeToArrival: delay === 0 ? 'กำลังท่วม' : `${delay} ชั่วโมง`,
    riskColor: getRiskColor(device.status),
    waterLevelIncrease: calculateIncrease(device.currentReading.trend),
    currentWaterLevel: device.currentReading.waterLevel,
    trendDescription: getTrendDescription(device),
    affectedAreas: [device.name, `บริเวณใกล้เคียง${device.location}`],
    confidence: 0.75 + Math.random() * 0.2,
    waterQuality: device.waterQuality
  };
}

function getStatusText(status) {
  const statusMap = {
    critical: 'รุนแรงมาก',
    warning: 'ปานกลาง',
    normal: 'ปกติ'
  };
  return statusMap[status] || 'ไม่ทราบ';
}

function getForecastStatus(level, trend) {
  if (level >= 85) return 'รุนแรงมาก';
  if (level >= 70) return 'สูง';
  if (level >= 40) return 'ปานกลาง';
  if (level >= 20) return 'เสี่ยงต่ำ';
  return 'ปกติ';
}

function getRiskColor(status) {
  const colorMap = {
    critical: '#ef4444',
    warning: '#f59e0b',
    normal: '#10b981'
  };
  return colorMap[status] || '#6b7280';
}

function calculateIncrease(trend) {
  if (trend === 'increasing') return Math.random() * 20 + 5;
  if (trend === 'decreasing') return -(Math.random() * 10 + 2);
  return Math.random() * 5 - 2.5;
}

function getTrendDescription(device) {
  const level = device.currentReading.waterLevel;
  const trend = device.currentReading.trend;
  
  if (level >= 85) {
    return `น้ำท่วมรุนแรงมาก! ระดับน้ำ ${level}% ต้องอพยพทันที`;
  }
  if (level >= 70) {
    return `น้ำท่วมวิกฤต! ระดับน้ำ ${level}% เตรียมอพยพ`;
  }
  if (trend === 'increasing') {
    return `ระดับน้ำเพิ่มขึ้น (${level}%) เฝ้าระวัง`;
  }
  if (trend === 'decreasing') {
    return `ระดับน้ำลดลง (${level}%) สถานการณ์ดีขึ้น`;
  }
  return `ระดับน้ำคงที่ (${level}%) สถานการณ์ปกติ`;
}

function formatTime(date) {
  return date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.';
}

export default router;
