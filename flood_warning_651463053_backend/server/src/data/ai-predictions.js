// AI Predictions Mock Data
export default {
  // Flow Time Predictions (จุดหนึ่งไปอีกจุด)
  flowPredictions: [
    {
      id: 'FLOW-001',
      fromDevice: 'ESP-1',
      fromName: 'สะพานน้ำกก',
      toDevice: 'ESP-2',
      toName: 'ห้าแยกพ่อขุนเม็งราย',
      distanceKm: 5.2,
      currentFlowSpeed: 2.5, // m/s
      estimatedTimeMinutes: 35,
      confidence: 88,
      lastUpdated: '2026-01-29T21:00:00Z'
    },
    {
      id: 'FLOW-002',
      fromDevice: 'ESP-2',
      fromName: 'ห้าแยกพ่อขุนเม็งราย',
      toDevice: 'ESP-3',
      toName: 'ม.ราชภัฏเชียงราย',
      distanceKm: 8.5,
      currentFlowSpeed: 3.2,
      estimatedTimeMinutes: 44,
      confidence: 85,
      lastUpdated: '2026-01-29T21:00:00Z'
    },
    {
      id: 'FLOW-003',
      fromDevice: 'ESP-3',
      fromName: 'ม.ราชภัฏเชียงราย',
      toDevice: 'ESP-4',
      toName: 'ม.แม่ฟ้าหลวง',
      distanceKm: 12.0,
      currentFlowSpeed: 5.8,
      estimatedTimeMinutes: 34,
      confidence: 82,
      lastUpdated: '2026-01-29T21:00:00Z'
    }
  ],

  // Flood Predictions (AI)
  floodPredictions: [
    {
      id: 'PRED-001',
      deviceId: 'ESP-1',
      deviceName: 'สะพานน้ำกก',
      currentLevel: 18,
      predicted1Hour: 22,
      predicted3Hours: 28,
      predicted6Hours: 35,
      predicted12Hours: 32,
      floodRisk: 'low', // low, medium, high, critical
      floodProbability: 15,
      confidence: 82,
      factors: ['ฝนตกเบาในพื้นที่ต้นน้ำ', 'ระดับน้ำเพิ่มขึ้นเล็กน้อย'],
      lastUpdated: '2026-01-29T21:00:00Z'
    },
    {
      id: 'PRED-002',
      deviceId: 'ESP-2',
      deviceName: 'ห้าแยกพ่อขุนเม็งราย',
      currentLevel: 25,
      predicted1Hour: 32,
      predicted3Hours: 45,
      predicted6Hours: 55,
      predicted12Hours: 48,
      floodRisk: 'medium',
      floodProbability: 45,
      confidence: 78,
      factors: ['ฝนตกหนักด้านบน', 'น้ำจาก ESP-1 กำลังไหลลงมา'],
      lastUpdated: '2026-01-29T21:00:00Z'
    },
    {
      id: 'PRED-003',
      deviceId: 'ESP-3',
      deviceName: 'ม.ราชภัฏเชียงราย',
      currentLevel: 75,
      predicted1Hour: 82,
      predicted3Hours: 88,
      predicted6Hours: 92,
      predicted12Hours: 85,
      floodRisk: 'high',
      floodProbability: 78,
      confidence: 85,
      factors: ['ระดับสูงมากแล้ว', 'น้ำจากทั้ง ESP-1 และ ESP-2 กำลังไหลมา', 'ฝนตกต่อเนื่อง'],
      lastUpdated: '2026-01-29T21:00:00Z'
    },
    {
      id: 'PRED-004',
      deviceId: 'ESP-4',
      deviceName: 'ม.แม่ฟ้าหลวง',
      currentLevel: 92,
      predicted1Hour: 95,
      predicted3Hours: 98,
      predicted6Hours: 100,
      predicted12Hours: 95,
      floodRisk: 'critical',
      floodProbability: 95,
      confidence: 90,
      factors: ['⚠️ วิกฤต! ระดับน้ำใกล้ 100%', 'คาดว่าน้ำท่วมภายใน 1-3 ชั่วโมง', 'ต้องอพยพทันที'],
      lastUpdated: '2026-01-29T21:00:00Z'
    }
  ],

  // Map Risk Zones
  riskZones: [
    {
      id: 'ZONE-001',
      name: 'พื้นที่ลุ่มน้ำกก',
      polygon: [
        [19.90, 99.80], [19.95, 99.80], [19.95, 99.85], [19.90, 99.85]
      ],
      riskLevel: 'medium',
      affectedDevices: ['ESP-1', 'ESP-2'],
      estimatedPopulation: 5000,
      description: 'พื้นที่เฝ้าระวัง'
    },
    {
      id: 'ZONE-002',
      name: 'พื้นที่มหาวิทยาลัย',
      polygon: [
        [19.94, 99.84], [20.00, 99.84], [20.00, 99.90], [19.94, 99.90]
      ],
      riskLevel: 'critical',
      affectedDevices: ['ESP-3', 'ESP-4'],
      estimatedPopulation: 15000,
      description: 'พื้นที่เสี่ยงสูง - เตรียมอพยพ'
    }
  ]
};
