// Map Markers Mock Data - รวมข้อมูลทุกอย่างสำหรับ App และ Web
export default {
  // จุดศูนย์กลาง
  center: { lat: 19.9500, lng: 99.8500 },
  defaultZoom: 10.5,

  // จุดตรวจวัดน้ำ (Markers)
  markers: [
    {
      id: 'ESP-1',
      name: 'สะพานน้ำกก',
      location: 'สะพานน้ำกก',
      position: { lat: 19.9192, lng: 99.8058 },
      waterLevel: 18,
      waterLevelMeters: 2.8,
      status: 'very_low',
      waterColor: {
        status: 'normal',
        colorCode: '#FFD700',
        description: 'น้ำขุ่นเล็กน้อย',
        turbidity: 15
      },
      flowSpeed: {
        metersPerSecond: 0.8,
        text: 'ปกติ',
        direction: 'south'
      },
      nextStation: null,
      timeToNext: null,
      distanceToNext: null,
      linkedCctv: 'CCTV-001',
      isEndPoint: true
    },
    {
      id: 'ESP-2',
      name: 'ห้าแยกพ่อขุนเม็งราย',
      location: 'ห้าแยกพ่อขุนเม็งราย',
      position: { lat: 19.9100, lng: 99.8267 },
      waterLevel: 35,
      waterLevelMeters: 4.5,
      status: 'low',
      waterColor: {
        status: 'muddy',
        colorCode: '#DAA520',
        description: 'น้ำขุ่นเหลือง',
        turbidity: 45
      },
      flowSpeed: {
        metersPerSecond: 0.6,
        text: 'ช้า',
        direction: 'south'
      },
      nextStation: 'ESP-1',
      timeToNext: '7 ชม.',
      distanceToNext: 20.16,
      linkedCctv: 'CCTV-002',
      isEndPoint: false
    },
    {
      id: 'ESP-3',
      name: 'มหาวิทยาลัยราชภัฏเชียงราย',
      location: 'มหาวิทยาลัยราชภัฏเชียงราย',
      position: { lat: 19.9846, lng: 99.8485 },
      waterLevel: 65,
      waterLevelMeters: 7.5,
      status: 'moderate',
      waterColor: {
        status: 'muddy',
        colorCode: '#9ACD32',
        description: 'น้ำเขียวขุ่น',
        turbidity: 75
      },
      flowSpeed: {
        metersPerSecond: 1.5,
        text: 'ปานกลาง',
        direction: 'south'
      },
      nextStation: 'ESP-2',
      timeToNext: '5 ชม.',
      distanceToNext: 10.8,
      linkedCctv: 'CCTV-003',
      isEndPoint: false
    },
    {
      id: 'ESP-4',
      name: 'มหาวิทยาลัยแม่ฟ้าหลวง',
      location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
      position: { lat: 20.0581, lng: 99.8957 },
      waterLevel: 92,
      waterLevelMeters: 10.2,
      status: 'very_high',
      waterColor: {
        status: 'polluted',
        colorCode: '#8B4513',
        description: 'น้ำตมน้ำตาล',
        turbidity: 120
      },
      flowSpeed: {
        metersPerSecond: 2.5,
        text: 'เร็วมาก',
        direction: 'south'
      },
      nextStation: 'ESP-3',
      timeToNext: '3 ชม.',
      distanceToNext: 16.2,
      linkedCctv: 'CCTV-004',
      isSource: true,
      isEndPoint: false
    }
  ],

  // เส้นทางน้ำ (Flow Path) - จาก ESP-4 ลงมา ESP-1
  flowPath: {
    direction: 'ESP-4 → ESP-3 → ESP-2 → ESP-1',
    description: 'ทิศทางน้ำไหลจากต้นน้ำ (ม.แม่ฟ้าหลวง) ลงสู่ปลายน้ำ (สะพานน้ำกก)',
    totalDistance: 47.16,
    coordinates: [
      { lat: 20.0581, lng: 99.8957, markerId: 'ESP-4' },
      { lat: 19.9846, lng: 99.8485, markerId: 'ESP-3' },
      { lat: 19.9100, lng: 99.8267, markerId: 'ESP-2' },
      { lat: 19.9192, lng: 99.8058, markerId: 'ESP-1' }
    ],
    segments: [
      { from: 'ESP-4', to: 'ESP-3', distance: 16.2, estimatedTime: '3 ชม.' },
      { from: 'ESP-3', to: 'ESP-2', distance: 10.8, estimatedTime: '5 ชม.' },
      { from: 'ESP-2', to: 'ESP-1', distance: 20.16, estimatedTime: '7 ชม.' }
    ]
  },

  // พื้นที่เสี่ยง (Risk Zones)
  riskZones: [
    {
      id: 'ZONE-001',
      name: 'พื้นที่ลุ่มน้ำกก',
      riskLevel: 'medium',
      color: '#FFA500',
      polygon: [
        { lat: 19.90, lng: 99.80 },
        { lat: 19.95, lng: 99.80 },
        { lat: 19.95, lng: 99.85 },
        { lat: 19.90, lng: 99.85 }
      ],
      affectedDevices: ['ESP-1', 'ESP-2'],
      description: 'พื้นที่เฝ้าระวัง'
    },
    {
      id: 'ZONE-002',
      name: 'พื้นที่มหาวิทยาลัย',
      riskLevel: 'critical',
      color: '#FF0000',
      polygon: [
        { lat: 19.94, lng: 99.84 },
        { lat: 20.10, lng: 99.84 },
        { lat: 20.10, lng: 99.92 },
        { lat: 19.94, lng: 99.92 }
      ],
      affectedDevices: ['ESP-3', 'ESP-4'],
      description: 'พื้นที่เสี่ยงสูง - เตรียมอพยพ'
    }
  ],

  // Legend (สำหรับแสดงใน UI)
  legend: {
    status: [
      { key: 'very_low', label: 'ไม่เสี่ยง', color: '#2196F3' },
      { key: 'low', label: 'เสี่ยงต่ำ', color: '#4CAF50' },
      { key: 'moderate', label: 'ปานกลาง', color: '#FFA000' },
      { key: 'high', label: 'สูง', color: '#FF9800' },
      { key: 'very_high', label: 'รุนแรงมาก', color: '#F44336' }
    ],
    flowSpeed: [
      { key: 'slow', label: 'ช้า', color: '#22C55E', maxSpeed: 1 },
      { key: 'medium', label: 'ปานกลาง', color: '#F59E0B', maxSpeed: 2 },
      { key: 'fast', label: 'เร็วมาก', color: '#EF4444', maxSpeed: 999 }
    ]
  }
};
