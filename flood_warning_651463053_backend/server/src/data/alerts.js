// Mock Alerts Data with Platform Separation
export let alerts = [
  // === Mobile App Alerts ===
  {
    id: 'app-alert-1',
    platform: 'app',
    type: 'critical',
    title: '[APP] เตือนภัยน้ำท่วมระดับวิกฤต',
    message: 'ระดับน้ำที่ ESP-4 มหาวิทยาลัยราชภัฏเชียงรายสูงเกิน 85% กรุณาเตรียมอพยพ',
    deviceId: 'ESP-4',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    waterLevel: 88,
    isRead: false,
    isPushSent: true,
    createdAt: '2026-01-29T01:30:00Z'
  },
  {
    id: 'app-alert-2',
    platform: 'app',
    type: 'warning',
    title: '[APP] เฝ้าระวังระดับน้ำ',
    message: 'ระดับน้ำที่ ESP-2 บ้านดู่ เพิ่มขึ้นถึง 72% กรุณาติดตามสถานการณ์',
    deviceId: 'ESP-2',
    location: 'บ้านดู่',
    waterLevel: 72,
    isRead: false,
    isPushSent: true,
    createdAt: '2026-01-28T22:15:00Z'
  },
  {
    id: 'app-alert-3',
    platform: 'app',
    type: 'info',
    title: '[APP] อัพเดทข้อมูลเซ็นเซอร์',
    message: 'ระบบได้รับข้อมูลจากเซ็นเซอร์ ESP-1 เรียบร้อยแล้ว',
    deviceId: 'ESP-1',
    location: 'สะพานน้ำกก',
    waterLevel: 45,
    isRead: true,
    isPushSent: false,
    createdAt: '2026-01-28T18:00:00Z'
  },

  // === Website Alerts ===
  {
    id: 'web-alert-1',
    platform: 'web',
    type: 'critical',
    title: '[WEB] แจ้งเตือนระดับน้ำวิกฤต - รายละเอียดเต็ม',
    message: 'ระดับน้ำที่สถานี ESP-4 มหาวิทยาลัยราชภัฏเชียงรายสูงเกินระดับวิกฤต คาดการณ์น้ำท่วมภายใน 2-4 ชั่วโมง พร้อมแผนที่พื้นที่เสี่ยง',
    deviceId: 'ESP-4',
    location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    waterLevel: 88,
    isRead: false,
    isPushSent: false,
    createdAt: '2026-01-29T01:30:00Z'
  },
  {
    id: 'web-alert-2',
    platform: 'web',
    type: 'warning',
    title: '[WEB] รายงานสถานการณ์ - เฝ้าระวัง',
    message: 'สรุปสถานการณ์น้ำในพื้นที่บ้านดู่ ระดับน้ำมีแนวโน้มเพิ่มขึ้น กรุณาติดตามการอัพเดท',
    deviceId: 'ESP-2',
    location: 'บ้านดู่',
    waterLevel: 72,
    isRead: true,
    isPushSent: false,
    createdAt: '2026-01-28T22:15:00Z'
  },

  // === Shared Alerts (Both platforms) ===
  {
    id: 'shared-alert-1',
    platform: 'both',
    type: 'success',
    title: 'สถานการณ์กลับสู่ปกติ',
    message: 'ระดับน้ำที่ ESP-3 ลดลงสู่ระดับปกติแล้ว ยกเลิกการเฝ้าระวัง',
    deviceId: 'ESP-3',
    location: 'แม่ลาว',
    waterLevel: 35,
    isRead: true,
    isPushSent: true,
    createdAt: '2026-01-27T10:00:00Z'
  }
];

// Alert statistics by platform
export const getAlertStats = (platform = null) => {
  let filteredAlerts = alerts;
  if (platform && platform !== 'all') {
    filteredAlerts = alerts.filter(a => a.platform === platform || a.platform === 'both');
  }
  
  return {
    total: filteredAlerts.length,
    unread: filteredAlerts.filter(a => !a.isRead).length,
    byType: {
      critical: filteredAlerts.filter(a => a.type === 'critical').length,
      warning: filteredAlerts.filter(a => a.type === 'warning').length,
      info: filteredAlerts.filter(a => a.type === 'info').length,
      success: filteredAlerts.filter(a => a.type === 'success').length
    }
  };
};

export default alerts;
