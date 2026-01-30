// Centralized data and configuration for the flood warning system

export const WATER_QUALITY_COLORS = {
  'ใส': { hex: '#10B981', bg: 'bg-green-100', text: 'text-green-600', label: 'ใส' },
  'ขุ่นเล็กน้อย': { hex: '#FCD34D', bg: 'bg-yellow-100', text: 'text-yellow-600', label: 'ขุ่นเล็กน้อย' },
  'ขุ่นปานกลาง': { hex: '#FB923C', bg: 'bg-orange-100', text: 'text-orange-600', label: 'ขุ่นปานกลาง' },
  'ขุ่นมาก': { hex: '#EF4444', bg: 'bg-red-100', text: 'text-red-600', label: 'ขุ่นมาก' }
};

export const WATER_LEVEL_STATUS = {
  'ไม่เสี่ยง': { 
    range: '0-19%', 
    color: '#2196F3', 
    bg: 'bg-blue-100', 
    text: 'text-blue-600',
    status: 'ปกติ'
  },
  'เสี่ยงต่ำ': { 
    range: '20-39%', 
    color: '#4CAF50', 
    bg: 'bg-green-100', 
    text: 'text-green-600',
    status: 'ปกติ'
  },
  'ปานกลาง': { 
    range: '40-69%', 
    color: '#FFA000', 
    bg: 'bg-yellow-100', 
    text: 'text-yellow-600',
    status: 'เฝ้าระวัง'
  },
  'สูง': { 
    range: '70-84%', 
    color: '#FF9800', 
    bg: 'bg-orange-100', 
    text: 'text-orange-600',
    status: 'เฝ้าระวัง'
  },
  'รุนแรงมาก': { 
    range: '85-100%', 
    color: '#F44336', 
    bg: 'bg-red-100', 
    text: 'text-red-600',
    status: 'วิกฤต'
  }
};

export const STATION_DATA = [
  {
    id: 'ESP-1',
    name: 'สะพานน้ำกก',
    location: 'เชียงราย',
    waterLevel: 18,
    status: 'ปกติ',
    lastUpdate: '20:15',
    lat: '19.9192',
    lng: '99.8058',
    temperature: 29.0,
    humidity: 78.0,
    rainfall: 42.0,
    trend: 'stable',
    waterQuality: {
      color: 'ขุ่นเล็กน้อย',
      turbidity: 'ปานกลาง',
      contamination: 'ต่ำ',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 2',
      description: 'น้ำมีสีเหลืองอ่อน มีตะกอนละลายเล็กน้อย',
      phLevel: 7.2,
      temperature: '28°C',
      dissolvedOxygen: 6.5
    }
  },
  {
    id: 'ESP-2',
    name: 'ห้าแยกพ่อขุนเม็งราย',
    location: 'เชียงราย',
    waterLevel: 25,
    status: 'ปกติ',
    lastUpdate: '20:14',
    lat: '19.9070',
    lng: '99.8325',
    temperature: 28.0,
    humidity: 82.0,
    rainfall: 15.0,
    trend: 'stable',
    waterQuality: {
      color: 'ขุ่นปานกลาง',
      turbidity: 'ปานกลาง',
      contamination: 'ต่ำ',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 3',
      description: 'น้ำมีสีเหลืองปานกลาง มีตะกอนละลายเล็กน้อย',
      phLevel: 7.0,
      temperature: '27°C',
      dissolvedOxygen: 5.8
    }
  },
  {
    id: 'ESP-3',
    name: 'มหาวิทยาลัยราชภัฏเชียงราย',
    location: 'เชียงราย',
    waterLevel: 75,
    status: 'วิกฤต',
    lastUpdate: '20:13',
    lat: '19.9500',
    lng: '99.8500',
    temperature: 30.0,
    humidity: 75.0,
    rainfall: 28.0,
    trend: 'increasing',
    waterQuality: {
      color: 'ขุ่นเล็กน้อย',
      turbidity: 'ต่ำ',
      contamination: 'ปานกลาง',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
      safetyLevel: 'ปลอดภัยระดับ 2',
      description: 'น้ำมีสีเขียวอมเหลือง มีตะกอนละลายเล็กน้อย',
      phLevel: 6.8,
      temperature: '27°C',
      dissolvedOxygen: 5.2
    }
  },
  {
    id: 'ESP-4',
    name: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    location: 'เชียงราย',
    waterLevel: 92,
    status: 'วิกฤต',
    lastUpdate: '20:12',
    lat: '19.9250',
    lng: '99.8750',
    temperature: 31.0,
    humidity: 80.0,
    rainfall: 12.0,
    trend: 'increasing',
    waterQuality: {
      color: 'ขุ่นมาก',
      turbidity: 'สูงมาก',
      contamination: 'สูง',
      pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'ของเสีย', 'แบคทีเรีย', 'สารเคมี'],
      safetyLevel: 'อันตราย',
      description: 'น้ำท่วมมีสีน้ำตาลขุ่นมาก มีสิ่งสกปรกและสารเคมี',
      phLevel: 6.5,
      temperature: '30°C',
      dissolvedOxygen: 4.2
    }
  }
];

export const AI_FORECAST_DATA = {
  title: 'พยากรณ์น้ำท่วม 24 ชั่วโมงข้างหน้า',
  riskLevel: 'ความเสี่ยงสูง',
  confidence: 0.92,
  timeFrame: '24 ชั่วโมงข้างหน้า',
  recommendations: [
    'อพยพทันที! พื้นที่ ESP-4 มีน้ำท่วมแล้ว',
    'เตรียมของสำคัญและเอกสารทางการ',
    'ติดตามข่าวสารจากทางการอย่างใกล้ชิด',
    'หลีกเลี่ยงพื้นที่เสี่ยงทั้งหมด',
    'ช่วยเหลือผู้ประสบภัยในพื้นที่ใกล้เคียง',
  ],
  floodForecasts: [
    {
      deviceId: 'ESP-1',
      deviceName: 'สะพานน้ำกก',
      currentStatus: 'ปกติ',
      forecastStatus: 'ปานกลาง',
      arrivalTime: '03:00 น.',
      timeToArrival: '15 ชั่วโมง',
      riskColor: '#4CAF50',
      waterLevelIncrease: 0.5,
      currentWaterLevel: 2.8,
      currentWaterLevelPercent: 18,
      trendDescription: 'ระดับน้ำปกติ มีแนวโนโมงที่จะเพิ่มขึ้นเล็กน้อย',
      affectedAreas: ['สะพานน้ำกก', 'บริเวณริมแม่น้ำกก'],
      confidence: 0.88,
      waterQuality: {
        color: 'ขุ่นเล็กน้อย',
        turbidity: 'ปานกลาง',
        contamination: 'ต่ำ',
        pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
        safetyLevel: 'ปลอดภัยระดับ 2',
        description: 'น้ำมีสีเหลืองอ่อน มีตะกอนละลายเล็กน้อย',
        phLevel: 7.2,
        temperature: '28°C',
        dissolvedOxygen: 6.5
      }
    },
    {
      deviceId: 'ESP-2',
      deviceName: 'ห้าแยกพ่อขุนเม็งราย',
      currentStatus: 'ปกติ',
      forecastStatus: 'ปานกลาง',
      arrivalTime: '07:30 น.',
      timeToArrival: '19.5 ชั่วโมง',
      riskColor: '#FFA000',
      waterLevelIncrease: 0.8,
      currentWaterLevel: 3.5,
      currentWaterLevelPercent: 25,
      trendDescription: 'ระดับน้ำปกติ มีแนวโนโมงที่จะเพิ่มขึ้นเล็กน้อย',
      affectedAreas: ['ห้าแยกพ่อขุนเม็งราย', 'ถนนเชียงราย-เชียงของ'],
      confidence: 0.85,
      waterQuality: {
        color: 'ขุ่นปานกลาง',
        turbidity: 'ปานกลาง',
        contamination: 'ต่ำ',
        pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
        safetyLevel: 'ปลอดภัยระดับ 3',
        description: 'น้ำมีสีเหลืองปานกลาง มีตะกอนละลายเล็กน้อย',
        phLevel: 7.0,
        temperature: '27°C',
        dissolvedOxygen: 5.8
      }
    },
    {
      deviceId: 'ESP-3',
      deviceName: 'มหาวิทยาลัยราชภัฏเชียงราย',
      currentStatus: 'วิกฤต',
      forecastStatus: 'วิกฤต',
      arrivalTime: '14:00 น.',
      timeToArrival: '26 ชั่วโมง',
      riskColor: '#F44336',
      waterLevelIncrease: 1.5,
      currentWaterLevel: 7.5,
      currentWaterLevelPercent: 75,
      trendDescription: 'น้ำท่วมวิกฤต! ระดับน้ำสูงถึง 75% ต้องอพยพทันที',
      affectedAreas: ['มหาวิทยาลัยราชภัฏเชียงราย', 'ถนนรอบมหาวิทยาลัย'],
      confidence: 0.90,
      waterQuality: {
        color: 'ขุ่นเล็กน้อย',
        turbidity: 'ต่ำ',
        contamination: 'ปานกลาง',
        pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'อินทรีย์'],
        safetyLevel: 'ปลอดภัยระดับ 2',
        description: 'น้ำมีสีเขียวอมเหลือง มีตะกอนละลายเล็กน้อย',
        phLevel: 6.8,
        temperature: '27°C',
        dissolvedOxygen: 5.2
      }
    },
    {
      deviceId: 'ESP-4',
      deviceName: 'มหาวิทยาลัยแม่ฟ้าหลวง',
      currentStatus: 'วิกฤต',
      forecastStatus: 'วิกฤต',
      arrivalTime: '22:30 น.',
      timeToArrival: '34.5 ชั่วโมง',
      riskColor: '#F44336',
      waterLevelIncrease: 2.5,
      currentWaterLevel: 10.2,
      currentWaterLevelPercent: 92,
      trendDescription: 'น้ำท่วมวิกฤต! ระดับน้ำสูงถึง 92% ต้องอพยพทันที',
      affectedAreas: ['มหาวิทยาลัยแม่ฟ้าหลวง', 'บริเวณโดยรอบ', 'ถนนรอบมหาวิทยาลัย'],
      confidence: 0.95,
      waterQuality: {
        color: 'ขุ่นมาก',
        turbidity: 'สูงมาก',
        contamination: 'สูง',
        pollutants: ['ตะกอน', 'ธาตุอินทรีย์', 'ของเสีย', 'แบคทีเรีย', 'สารเคมี'],
        safetyLevel: 'อันตราย',
        description: 'น้ำท่วมมีสีน้ำตาลขุ่นมาก มีสิ่งสกปรกและสารเคมี',
        phLevel: 6.5,
        temperature: '30°C',
        dissolvedOxygen: 4.2
      }
    },
  ],
};

export const ALERT_DATA = [
  {
    id: 1,
    type: 'critical',
    title: 'เตือนภัยน้ำท่วมระดับวิกฤต',
    message: 'ระดับน้ำที่ ESP-4 มหาวิทยาลัยแม่ฟ้าหลวงสูงถึง 92% คาดว่าจะท่วมในพื้นที่ใกล้เคียงภายใน 1 ชั่วโมง',
    location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    time: '5 นาทีที่แล้ว',
    deviceId: 'ESP-4',
    severity: 'critical',
    actionRequired: true,
    coordinates: '20.0581, 99.8957',
    waterLevel: 92,
    waterQuality: 'ขุ่นมาก'
  },
  {
    id: 2,
    type: 'critical',
    title: 'เตือนภัยน้ำท่วมระดับวิกฤต',
    message: 'ระดับน้ำที่ ESP-3 มหาวิทยาลัยราชภัฏเชียงรายสูงถึง 75% คาดว่าจะท่วมในพื้นที่ใกล้เคียงภายใน 2 ชั่วโมง',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    time: '15 นาทีที่แล้ว',
    deviceId: 'ESP-3',
    severity: 'critical',
    actionRequired: true,
    coordinates: '19.9846, 99.8485',
    waterLevel: 75,
    waterQuality: 'ขุ่นปานกลาง'
  },
  {
    id: 3,
    type: 'info',
    title: 'อัปเดตสภาพอากาศ',
    message: 'พยากรณ์ฝนตกหนักในพื้นที่ภาคเหนือ อาจทำให้ระดับน้ำเพิ่มสูงขึ้น',
    location: 'จังหวัดเชียงราย',
    time: '1 ชั่วโมงที่แล้ว',
    deviceId: null,
    severity: 'info',
    actionRequired: false,
    coordinates: null,
    waterLevel: null,
    waterQuality: null
  },
  {
    id: 4,
    type: 'success',
    title: 'สถานการณ์คลี่คลาย',
    message: 'ระดับน้ำที่ ESP-1 สะพานน้ำกกลดลงเหลือ 18% สถานการณ์ปกติ',
    location: 'สะพานน้ำกก',
    time: '2 ชั่วโมงที่แล้ว',
    deviceId: 'ESP-1',
    severity: 'success',
    actionRequired: false,
    coordinates: '19.9192, 99.8058',
    waterLevel: 18,
    waterQuality: 'ขุ่นเล็กน้อย'
  },
  {
    id: 5,
    type: 'info',
    title: 'อัปเดตคุณภาพน้ำ',
    message: 'ระดับน้ำที่ ESP-2 ห้าแยกพ่อขุนเม็งรายมีความขุ่นปานกลาง',
    location: 'ห้าแยกพ่อขุนเม็งราย',
    time: '30 นาทีที่แล้ว',
    deviceId: 'ESP-2',
    severity: 'info',
    actionRequired: false,
    coordinates: '19.9070, 99.8325',
    waterLevel: 25,
    waterQuality: 'ขุ่นปานกลาง'
  },
  {
    id: 6,
    type: 'warning',
    title: 'เฝ้าระวังคุณภาพน้ำ',
    message: 'ระดับน้ำที่ ESP-3 มหาวิทยาลัยราชภัฏเชียงรายมีสีเขียวอมเหลือง',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    time: '45 นาทีที่แล้ว',
    deviceId: 'ESP-3',
    severity: 'warning',
    actionRequired: false,
    coordinates: '19.9500, 99.8500',
    waterLevel: 75,
    waterQuality: 'ขุ่นเล็กน้อย'
  }
];

export const NEWS_DATA = [
  {
    type: 'emergency',
    title: 'ประกาศเตือนภัยน้ำท่วมฉุกเฉิน',
    content: 'กรมป้องกันและบรรเทาสาธารณภัยประกาศเตือนภัยน้ำท่วมในพื้นที่จังหวัดชายแดนภาคใต้ มรสุมกำลังแรงทำให้มีฝนตกหนักต่อเนื่อง ประชาชนในพื้นที่เสี่ยงควรเฝ้าระวังและเตียมพร้อมอพยพหากจำเป็น',
    time: '2 ชั่วโมงที่แล้ว',
    source: 'กรมป้องกันและบรรเทาสาธารณภัย',
  },
  {
    type: 'warning',
    title: 'พยากรณ์ฝนตกหนัก 3 วันข้างหน้า',
    content: 'กรมอุตุนิยมวิทยาคาดการณ์ว่าจะมีฝนตกหนักถึงหนักมากในพื้นที่ภาคเหนือและภาคตะวันออกเฉียงเหนือ ระดับน้ำในแม่น้ำสายหลักมีแนวโน้มที่จะเพิ่มสูงขึ้นอย่างรวดเร็ว',
    time: '5 ชั่วโมงที่แล้ว',
    source: 'กรมอุตุนิยมวิทยา',
  },
  {
    type: 'announcement',
    title: 'เปิดศูนย์อพยพชั่วคราว',
    content: 'เทศบาลนครหาดใหญ่เปิดศูนย์อพยพชั่วคราวที่โรงเรียนวัดคลองด่าน สำหรับรับผู้ประสบภัยน้ำท่วม พร้อมสิ่งของจำเป็นและอาหารสำหรับผู้ที่ต้องการความช่วยเหลือ',
    time: '1 วันที่แล้ว',
    source: 'เทศบาลนครหาดใหญ่',
  },
  {
    type: 'info',
    title: 'แนวทางปฏิบัติเมื่อเกิดน้ำท่วม',
    content: 'ขั้นตอนการเตรียมพร้อมและการปฏิบัติตัวเมื่อเกิดสถานการณ์น้ำท่วม 1. ติดตามข่าวสารจากทางการ 2. เตรียมถุงน้ำและอาหารสำรอง 3. ย้ายของมีค่าไปยังที่สูง 4. เตรียมพร้อมอพยพหากได้รับคำสั่ง',
    time: '2 วันที่แล้ว',
    source: 'ศูนย์บริหารสถานการณ์ฉุกเฉิน',
  },
  {
    type: 'warning',
    title: 'ระดับน้ำในแม่น้ำท่าจีนรายงานว่าระดับน้ำเพิ่มสูงถึง 85% ของระดับความปลอดภัย คาดว่าจะถึงระดับวิกฤตในอีก 6 ชั่วโมงข้างหน้า ประชาชนริมน้ำควรเฝ้าระวัง',
    time: '3 ชั่วโมงที่แล้ว',
    source: 'กรมชลประทาน',
  },
  {
    type: 'announcement',
    title: 'ปิดสะพานชั่วคราวเนื่องจากน้ำท่วม',
    content: 'การทางพิเศษแห่งประเทศไทยประกาศปิดสะพานข้ามแม่น้ำบางปะกงชั่วคราว เนื่องจากระดับน้ำสูงเกินเกณฑ์ที่ปลอดภัย ขอให้ผู้ใช้ทางเลี่ยงเส้นทางอื่น',
    time: '6 ชั่วโมงที่แล้ว',
    source: 'การทางพิเศษแห่งประเทศไทย',
  },
  {
    type: 'info',
    title: 'อัปเดตสถานการณ์น้ำท่วม',
    content: 'รายงงานสถานการณ์น้ำท่วมในพื้นที่จังหวัดเชียงราย มีแนวโนโมงที่เพิ่มขึ้น อย่างรวดเร็ว ทีมีความเฝ้าระวังและเตรียมพร้อมอพยพหากได้รับคำสั่ง',
    time: '4 ชั่วโมงที่แล้ว',
    source: 'ศูนย์บริหารสถานการณ์ฉุกเฉิน',
  },
  {
    type: 'success',
    title: 'สถานการณ์คลี่คลาย',
    content: 'ระดับน้ำที่ ESP-1 สะพานน้ำกกลดลงเหลือ 18% สถานการณ์ปกติ สามารถเดียนการเฝ้าระวังและติดตามข่าวสาร',
    time: '2 ชั่วโมงที่แล้ว',
    source: 'ศูนย์บริหารสถานการณ์ฉุกเฉิน',
  },
  {
    type: 'info',
    title: 'AI วิเคราะห์พยากรณ์เพิ่มขึ้น',
    content: 'AI วิเคราะห์ว่ามีแนวโนโมงที่เพิ่มขึ้นของระดับน้ำในพื้นที่เสี่ยยงควรเฝ้าระวัง คาดว่าจะมีการเกิดการน้ำท่วมใน 24 ชั่วโมงข้างหน้า',
    time: '6 ชั่วโมงที่แล้ว',
    source: 'AI Analysis System',
  },
  {
    type: 'announcement',
    title: 'ทีมงามอุปกรณ์ที่เกี่ยวกับระบบบ',
    content: 'ทีมงามอุปกรณ์ที่เกี่ยวกับระบบบ 4 จุด ทำงานเต็มพร้อมสำเร็จอย่าง และเชื่อมตัวเคราะห์เพิ่มประสิทธิดให้ของที่เสี่ยงควรเฝ้าระวัง',
    time: '8 ชั่วโมงที่แล้ว',
    source: 'ทีมงามอุปกรณ์',
  },
  {
    type: 'warning',
    title: 'ตรวจสอบสภาพร้อมระบบบ',
    content: 'ตรวจสอบสภาพร้อมระบบบ 4 จุด ทำงานเต็มพร้อมเซ็นตรวจสอบและอนุธิษที่เสมออย่างและเชื่อมตัวเคราะห์เพิ่มประสิทธิดให้ของที่เสี่ยงควรเฝ้าระวัง',
    time: '12 ชั่วโมงที่แล้ว',
    source: 'ทีมงามอุปกรณ์',
  },
  {
    type: 'success',
    title: 'ระบบบทำงานสำเร็จอย่างสำเร็จ',
    content: 'ระบบบทำงานสำเร็จอย่าง 4 จุดทำงานสำเร็จอย่างและเชื่อมตัวเคราะห์เพิ่มประสิทธิดให้ของที่เสี่ยงควรเฝ้าระวัง',
    time: '1 วันที่แล้ว',
    source: 'ทีมงามอุปกรณ์',
  }
];

export const getWaterLevelStatus = (level) => {
  if (level >= 85) return WATER_LEVEL_STATUS['รุนแรงมาก'];
  if (level >= 70) return WATER_LEVEL_STATUS['สูง'];
  if (level >= 40) return WATER_LEVEL_STATUS['ปานกลาง'];
  if (level >= 20) return WATER_LEVEL_STATUS['เสี่ยงต่ำ'];
  return WATER_LEVEL_STATUS['ไม่เสี่ยง'];
};

export const getWaterQualityColor = (quality) => {
  return WATER_QUALITY_COLORS[quality] || WATER_QUALITY_COLORS['ใส'];
};

export const getAlertColor = (type) => {
  switch (type) {
    case 'critical': return 'border-red-500 bg-red-50 text-red-800';
    case 'warning': return 'border-orange-500 bg-orange-50 text-orange-800';
    case 'info': return 'border-blue-500 bg-blue-50 text-blue-800';
    case 'success': return 'border-green-500 bg-green-50 text-green-800';
    default: return 'border-gray-500 bg-gray-50 text-gray-800';
  }
};

export const getTrendIcon = (trend) => {
  switch (trend) {
    case 'increasing': return '📈';
    case 'decreasing': return '📉';
    case 'stable': return '📊';
    default: return '❓';
  }
};
