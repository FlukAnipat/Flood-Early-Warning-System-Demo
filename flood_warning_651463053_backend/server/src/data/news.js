// Mock News Data with Platform Separation
// Types: emergency (ฉุกเฉิน), warning (เตือนภัย), announcement (ประชาสัมพันธ์)
// sourceType: 'api' (จาก API ภายนอก - แก้ไขไม่ได้) | 'admin' (Admin สร้างเอง - แก้ไขได้)

export let news = [
  // === ข่าวจาก API ภายนอก (แก้ไขไม่ได้) ===
  {
    id: 'api-news-1',
    platform: 'both',
    type: 'emergency',
    sourceType: 'api', // จาก API ภายนอก - แก้ไขไม่ได้
    title: 'ประกาศเตือนภัยน้ำท่วมฉุกเฉิน',
    content: 'กรมป้องกันและบรรเทาสาธารณภัยประกาศเตือนภัยน้ำท่วมระดับ 3 ในพื้นที่ลุ่มน้ำกก',
    summary: 'เตือนภัยระดับ 3 พื้นที่ลุ่มน้ำกก',
    source: 'กรมป้องกันและบรรเทาสาธารณภัย',
    externalUrl: 'https://disaster.go.th/news/12345',
    imageUrl: 'https://picsum.photos/seed/flood-warning-2026/800/400.jpg',
    isPinned: true,
    isPublished: true,
    views: 1542,
    createdAt: '2026-01-28T10:00:00Z',
    updatedAt: '2026-01-28T10:00:00Z'
  },
  {
    id: 'api-news-2',
    platform: 'both',
    type: 'warning',
    sourceType: 'api', // จาก API ภายนอก - แก้ไขไม่ได้
    title: 'เฝ้าระวังฝนตกหนักใน 24 ชม.',
    content: 'กรมอุตุนิยมวิทยาคาดการณ์ฝนตกหนักถึงหนักมากในพื้นที่ภาคเหนือตอนบน',
    summary: 'เฝ้าระวังฝนตกหนัก',
    source: 'กรมอุตุนิยมวิทยา',
    externalUrl: 'https://tmd.go.th/forecast/warning',
    imageUrl: 'https://picsum.photos/seed/heavy-rain-warning/800/400.jpg',
    isPinned: false,
    isPublished: true,
    views: 856,
    createdAt: '2026-01-27T14:30:00Z',
    updatedAt: '2026-01-27T14:30:00Z'
  },
  {
    id: 'api-news-3',
    platform: 'both',
    type: 'announcement',
    sourceType: 'api', // จาก API ภายนอก - แก้ไขไม่ได้
    title: 'สถานการณ์น้ำท่วมในภาคเหนือ',
    content: 'รายงานสถานการณ์น้ำท่วมล่าสุดในจังหวัดเชียงรายและพื้นที่ใกล้เคียง',
    summary: 'สถานการณ์น้ำท่วมภาคเหนือ',
    source: 'สำนักงานป้องกันภัยจังหวัดเชียงราย',
    externalUrl: 'https://chiangrai.go.th/flood-report',
    imageUrl: 'https://picsum.photos/seed/flood-situation-north/800/400.jpg',
    isPinned: false,
    isPublished: true,
    views: 1200,
    createdAt: '2026-01-26T16:00:00Z',
    updatedAt: '2026-01-26T16:00:00Z'
  },

  // === ข่าวที่ Admin สร้างเอง (แก้ไขได้) ===
  {
    id: 'admin-news-1',
    platform: 'app',
    type: 'announcement',
    sourceType: 'admin', // Admin สร้างเอง - แก้ไขได้
    title: '[APP] อัพเดทแอปเวอร์ชันใหม่',
    content: 'ระบบแจ้งเตือนได้รับการปรับปรุงให้แม่นยำขึ้น กรุณาอัพเดทแอปเป็นเวอร์ชันล่าสุด',
    summary: 'อัพเดทระบบแจ้งเตือน',
    source: 'ศูนย์เตือนภัยพิบัติ CRRU',
    externalUrl: null,
    imageUrl: 'https://picsum.photos/seed/app-update-new-version/800/400.jpg',
    isPinned: false,
    isPublished: true,
    views: 320,
    createdBy: 'admin',
    createdAt: '2026-01-25T09:00:00Z',
    updatedAt: '2026-01-25T09:00:00Z'
  },
  {
    id: 'admin-news-2',
    platform: 'web',
    type: 'announcement',
    sourceType: 'admin', // Admin สร้างเอง - แก้ไขได้
    title: '[WEB] รายงานสถานการณ์น้ำประจำสัปดาห์',
    content: 'สรุปสถานการณ์น้ำในพื้นที่จังหวัดเชียงรายประจำสัปดาห์ที่ 4 มกราคม 2569',
    summary: 'รายงานประจำสัปดาห์',
    source: 'ศูนย์เตือนภัยพิบัติ CRRU',
    externalUrl: null,
    imageUrl: 'https://picsum.photos/seed/weekly-water-report/800/400.jpg',
    isPinned: false,
    isPublished: true,
    views: 1205,
    createdBy: 'admin',
    createdAt: '2026-01-26T08:00:00Z',
    updatedAt: '2026-01-26T08:00:00Z'
  },
  {
    id: 'admin-news-3',
    platform: 'both',
    type: 'warning',
    sourceType: 'admin', // Admin สร้างเอง - แก้ไขได้
    title: 'เตือนภัย: ระดับน้ำแม่น้ำกกเพิ่มสูง',
    content: 'ระดับน้ำในแม่น้ำกกมีแนวโน้มเพิ่มสูงขึ้น ประชาชนริมน้ำควรเตรียมพร้อมรับมือ',
    summary: 'ระดับน้ำเพิ่มสูง',
    source: 'ศูนย์เตือนภัยพิบัติ CRRU',
    externalUrl: null,
    imageUrl: 'https://picsum.photos/seed/water-level-increase/800/400.jpg',
    isPinned: true,
    isPublished: true,
    views: 2500,
    createdBy: 'admin',
    createdAt: '2026-01-29T08:00:00Z',
    updatedAt: '2026-01-29T08:00:00Z'
  },
  {
    id: 'admin-news-4',
    platform: 'app',
    type: 'announcement',
    sourceType: 'admin', // Admin สร้างเอง - แก้ไขได้
    title: '[APP] แนะนำวิธีใช้งานแผนที่',
    content: 'วิธีดูแผนที่แบบเรียลไทม์และตั้งค่าการแจ้งเตือนเฉพาะพื้นที่',
    summary: 'แนะนำการใช้งาน',
    source: 'ทีมพัฒนา CRRU',
    externalUrl: null,
    imageUrl: 'https://picsum.photos/seed/map-usage-tutorial/800/400.jpg',
    isPinned: false,
    isPublished: false, // ยังไม่เผยแพร่
    views: 0,
    createdBy: 'admin',
    createdAt: '2026-01-28T14:00:00Z',
    updatedAt: '2026-01-28T14:00:00Z'
  },
  {
    id: 'admin-news-5',
    platform: 'web',
    type: 'announcement',
    sourceType: 'admin', // Admin สร้างเอง - แก้ไขได้
    title: '[WEB] บริการข้อมูล IoT Sensors',
    content: 'เปิดตัวบริการข้อมูลเซ็นเซอร์วัดระดับน้ำแบบเรียลไทม์สำหรับหน่วยงานที่เกี่ยวข้อง',
    summary: 'บริการข้อมูล IoT',
    source: 'ศูนย์เตือนภัยพิบัติ CRRU',
    externalUrl: null,
    imageUrl: 'https://picsum.photos/seed/iot-sensors-service/800/400.jpg',
    isPinned: false,
    isPublished: true,
    views: 890,
    createdBy: 'admin',
    createdAt: '2026-01-24T11:30:00Z',
    updatedAt: '2026-01-24T11:30:00Z'
  }
];

// Valid news types
export const NEWS_TYPES = ['emergency', 'warning', 'announcement'];

// Source types
export const SOURCE_TYPES = {
  API: 'api',      // ข่าวจาก API ภายนอก - แก้ไขไม่ได้
  ADMIN: 'admin'   // ข่าวที่ Admin สร้างเอง - แก้ไขได้
};

// Get type label in Thai
export const getTypeLabel = (type) => {
  switch(type) {
    case 'emergency': return 'ฉุกเฉิน';
    case 'warning': return 'เตือนภัย';
    case 'announcement': return 'ประชาสัมพันธ์';
    default: return 'ประชาสัมพันธ์';
  }
};

// Check if news is editable
export const isNewsEditable = (newsItem) => {
  return newsItem.sourceType === 'admin';
};

export default news;
