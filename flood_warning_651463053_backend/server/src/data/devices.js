// Mock IoT Devices Data - ESP32 Sensors
export const devices = [
  {
    id: 'ESP-1',
    name: 'สะพานน้ำกก',
    location: 'เชียงราย',
    lat: 19.9192,
    lng: 99.8058,
    // ESP32 Network Info
    ip: '192.168.1.101',
    mac: 'A4:CF:12:8B:3E:01',
    firmware: 'v2.1.3',
    chipId: 'ESP32-WROOM-32',
    wifiSSID: 'CRRU-IoT-Network',
    signalStrength: -45, // dBm
    isActive: true,
    status: 'normal',
    installDate: '2024-01-15T00:00:00Z',
    lastMaintenance: '2025-12-01T00:00:00Z',
    description: 'เซ็นเซอร์วัดระดับน้ำบริเวณสะพานน้ำกก',
    currentReading: {
      waterLevel: 18,
      temperature: 29.0,
      humidity: 78.0,
      rainfall: 42.0,
      trend: 'stable',
      timestamp: new Date().toISOString()
    },
    waterQuality: {
      color: 'ขุ่นเล็กน้อย',
      turbidity: 'ปานกลาง',
      contamination: 'ต่ำ',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 2',
      phLevel: 7.2,
      dissolvedOxygen: 6.5
    }
  },
  {
    id: 'ESP-2',
    name: 'ห้าแยกพ่อขุนเม็งราย',
    location: 'เชียงราย',
    lat: 19.9070,
    lng: 99.8325,
    // ESP32 Network Info
    ip: '192.168.1.102',
    mac: 'A4:CF:12:8B:3E:02',
    firmware: 'v2.1.3',
    chipId: 'ESP32-WROOM-32',
    wifiSSID: 'CRRU-IoT-Network',
    signalStrength: -52,
    isActive: true,
    status: 'normal',
    installDate: '2024-01-20T00:00:00Z',
    lastMaintenance: '2025-11-15T00:00:00Z',
    description: 'เซ็นเซอร์วัดระดับน้ำบริเวณห้าแยกพ่อขุนเม็งราย',
    currentReading: {
      waterLevel: 25,
      temperature: 28.0,
      humidity: 82.0,
      rainfall: 15.0,
      trend: 'stable',
      timestamp: new Date().toISOString()
    },
    waterQuality: {
      color: 'ขุ่นปานกลาง',
      turbidity: 'ปานกลาง',
      contamination: 'ต่ำ',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 3',
      phLevel: 7.0,
      dissolvedOxygen: 5.8
    }
  },
  {
    id: 'ESP-3',
    name: 'มหาวิทยาลัยราชภัฏเชียงราย',
    location: 'เชียงราย',
    lat: 19.9500,
    lng: 99.8500,
    // ESP32 Network Info
    ip: '192.168.1.103',
    mac: 'A4:CF:12:8B:3E:03',
    firmware: 'v2.1.2',
    chipId: 'ESP32-WROOM-32',
    wifiSSID: 'CRRU-IoT-Network',
    signalStrength: -38,
    isActive: true,
    status: 'warning',
    installDate: '2024-02-01T00:00:00Z',
    lastMaintenance: '2025-10-20T00:00:00Z',
    description: 'เซ็นเซอร์วัดระดับน้ำบริเวณมหาวิทยาลัยราชภัฏเชียงราย',
    currentReading: {
      waterLevel: 75,
      temperature: 30.0,
      humidity: 75.0,
      rainfall: 28.0,
      trend: 'increasing',
      timestamp: new Date().toISOString()
    },
    waterQuality: {
      color: 'ขุ่นเล็กน้อย',
      turbidity: 'ต่ำ',
      contamination: 'ปานกลาง',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 2',
      phLevel: 6.8,
      dissolvedOxygen: 5.2
    }
  },
  {
    id: 'ESP-4',
    name: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    location: 'เชียงราย',
    lat: 19.9250,
    lng: 99.8750,
    // ESP32 Network Info
    ip: '192.168.1.104',
    mac: 'A4:CF:12:8B:3E:04',
    firmware: 'v2.1.1',
    chipId: 'ESP32-WROOM-32',
    wifiSSID: 'CRRU-IoT-Network',
    signalStrength: -60,
    isActive: true,
    status: 'critical',
    installDate: '2024-02-15T00:00:00Z',
    lastMaintenance: '2025-09-10T00:00:00Z',
    description: 'เซ็นเซอร์วัดระดับน้ำบริเวณมหาวิทยาลัยแม่ฟ้าหลวง',
    currentReading: {
      waterLevel: 92,
      temperature: 31.0,
      humidity: 80.0,
      rainfall: 12.0,
      trend: 'increasing',
      timestamp: new Date().toISOString()
    },
    waterQuality: {
      color: 'ขุ่นมาก',
      turbidity: 'สูงมาก',
      contamination: 'สูง',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'ของเสีย', 'แบคทีเรีย', 'สารเคมี'],
      safetyLevel: 'อันตราย',
      phLevel: 6.5,
      dissolvedOxygen: 4.2
    }
  }
];

// Device readings history (simulated)
export const deviceReadings = {
  'ESP-1': generateReadingsHistory('ESP-1', 18, 'stable'),
  'ESP-2': generateReadingsHistory('ESP-2', 25, 'stable'),
  'ESP-3': generateReadingsHistory('ESP-3', 75, 'increasing'),
  'ESP-4': generateReadingsHistory('ESP-4', 92, 'increasing')
};

function generateReadingsHistory(deviceId, baseLevel, trend) {
  const readings = [];
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    let variation = (Math.random() - 0.5) * 10;
    
    if (trend === 'increasing') {
      variation += (23 - i) * 0.5;
    } else if (trend === 'decreasing') {
      variation -= (23 - i) * 0.5;
    }
    
    readings.push({
      timestamp: timestamp.toISOString(),
      waterLevel: Math.max(0, Math.min(100, baseLevel + variation)),
      temperature: 25 + Math.random() * 8,
      humidity: 70 + Math.random() * 20,
      rainfall: Math.random() * 50
    });
  }
  
  return readings;
}

// Historical data (for longer term history)
export const deviceHistory = {
  'ESP-1': generateReadingsHistory('ESP-1', 18, 'stable'),
  'ESP-2': generateReadingsHistory('ESP-2', 25, 'stable'),
  'ESP-3': generateReadingsHistory('ESP-3', 75, 'increasing'),
  'ESP-4': generateReadingsHistory('ESP-4', 92, 'increasing')
};

export default devices;
