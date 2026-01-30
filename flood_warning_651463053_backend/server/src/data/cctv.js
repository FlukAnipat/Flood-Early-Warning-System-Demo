// CCTV Cameras Mock Data with realistic IP Camera fields
export default [
  {
    id: 'CCTV-001',
    name: 'กล้องสะพานน้ำกก',
    location: 'สะพานน้ำกก',
    lat: 19.9192,
    lng: 99.8058,
    linkedDeviceId: 'ESP-1',
    status: 'online',
    lastCapture: '2026-01-29T21:00:00Z',
    // Network Info
    ipAddress: '192.168.2.101',
    port: '10554',
    uid: 'VSTJ039879ABCDE',
    macAddress: '74:EE:2A:92:1E:01',
    wifiName: 'lmp303 2g',
    // Credentials
    username: 'admin',
    password: 'Cam_123456',
    rtspUrl: 'rtsp://admin:Cam_123456@192.168.2.101:10554/tcp/av0_0',
    // Camera Settings
    resolution: '1080p',
    frameRate: '25',
    // AI Analysis Data
    aiAnalysis: {
      waterColor: {
        rgb: { r: 139, g: 119, b: 101 },
        status: 'normal',
        turbidity: 15,
        description: 'น้ำใส ปกติ'
      },
      waterLevel: { detected: 18, confidence: 95 },
      flowSpeed: { metersPerSecond: 2.5, direction: 'south', confidence: 88 }
    }
  },
  {
    id: 'CCTV-002',
    name: 'กล้องห้าแยกพ่อขุนเม็งราย',
    location: 'ห้าแยกพ่อขุนเม็งราย',
    lat: 19.9070,
    lng: 99.8325,
    linkedDeviceId: 'ESP-2',
    status: 'online',
    lastCapture: '2026-01-29T21:00:00Z',
    // Network Info
    ipAddress: '192.168.2.102',
    port: '10554',
    uid: 'VSTJ039879FGHIJ',
    macAddress: '74:EE:2A:92:1E:02',
    wifiName: 'lmp303 2g',
    // Credentials
    username: 'admin',
    password: 'Cam_123456',
    rtspUrl: 'rtsp://admin:Cam_123456@192.168.2.102:10554/tcp/av0_0',
    // Camera Settings
    resolution: '1080p',
    frameRate: '25',
    aiAnalysis: {
      waterColor: {
        rgb: { r: 150, g: 130, b: 90 },
        status: 'muddy',
        turbidity: 45,
        description: 'น้ำขุ่น มีตะกอน'
      },
      waterLevel: { detected: 25, confidence: 92 },
      flowSpeed: { metersPerSecond: 3.2, direction: 'south', confidence: 85 }
    }
  },
  {
    id: 'CCTV-003',
    name: 'กล้อง ม.ราชภัฏเชียงราย',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    lat: 19.9500,
    lng: 99.8500,
    linkedDeviceId: 'ESP-3',
    status: 'online',
    lastCapture: '2026-01-29T21:00:00Z',
    // Network Info
    ipAddress: '192.168.2.103',
    port: '10554',
    uid: 'VSTJ039879KLMNO',
    macAddress: '74:EE:2A:92:1E:03',
    wifiName: 'CRRU-WiFi',
    // Credentials
    username: 'admin',
    password: 'Cam_123456',
    rtspUrl: 'rtsp://admin:Cam_123456@192.168.2.103:10554/tcp/av0_0',
    // Camera Settings
    resolution: '720p',
    frameRate: '30',
    aiAnalysis: {
      waterColor: {
        rgb: { r: 120, g: 90, b: 60 },
        status: 'muddy',
        turbidity: 75,
        description: 'น้ำขุ่นมาก'
      },
      waterLevel: { detected: 75, confidence: 90 },
      flowSpeed: { metersPerSecond: 5.8, direction: 'south', confidence: 82 }
    }
  },
  {
    id: 'CCTV-004',
    name: 'กล้อง ม.แม่ฟ้าหลวง',
    location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    lat: 20.0500,
    lng: 99.8900,
    linkedDeviceId: 'ESP-4',
    status: 'online',
    lastCapture: '2026-01-29T21:00:00Z',
    // Network Info - ตัวอย่างจากผู้ใช้
    ipAddress: '192.168.2.106',
    port: '10554',
    uid: 'VSTJ039879PJWNV',
    macAddress: '74:EE:2A:92:1E:E8',
    wifiName: 'MFU-WiFi',
    // Credentials
    username: 'admin',
    password: 'Cam_123456',
    rtspUrl: 'rtsp://admin:Cam_123456@192.168.2.106:10554/tcp/av0_0',
    // Camera Settings
    resolution: '1080p',
    frameRate: '25',
    aiAnalysis: {
      waterColor: {
        rgb: { r: 100, g: 70, b: 40 },
        status: 'polluted',
        turbidity: 120,
        description: 'น้ำสกปรก อันตราย'
      },
      waterLevel: { detected: 92, confidence: 94 },
      flowSpeed: { metersPerSecond: 8.5, direction: 'south', confidence: 78 }
    }
  }
];
