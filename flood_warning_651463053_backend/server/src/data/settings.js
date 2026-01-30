// App-specific Settings Data
export const appSettings = {
  id: 'app-settings',
  platform: 'app',
  
  // General Settings
  appName: 'Flood Warning CRRU',
  appVersion: '1.0.0',
  maintenanceMode: false,
  maintenanceMessage: 'ระบบอยู่ระหว่างการปรับปรุง กรุณารอสักครู่',
  
  // Alert Thresholds
  alertThresholds: {
    normal: { min: 0, max: 50, color: '#10b981', label: 'ปกติ' },
    watch: { min: 50, max: 70, color: '#f59e0b', label: 'เฝ้าระวัง' },
    warning: { min: 70, max: 85, color: '#f97316', label: 'เตือนภัย' },
    critical: { min: 85, max: 100, color: '#ef4444', label: 'วิกฤต' }
  },
  
  // Push Notification Settings
  notifications: {
    enabled: true,
    criticalAlerts: true,
    warningAlerts: true,
    infoAlerts: false,
    newsUpdates: true,
    dailySummary: false
  },
  
  // Data Refresh Interval (seconds)
  refreshInterval: 30,
  
  // Feature Toggles
  features: {
    showCCTV: true,
    showForecast: true,
    showNews: true,
    showMap: true,
    enablePushNotifications: true
  },
  
  updatedAt: '2026-01-29T00:00:00Z'
};

// Web-specific Settings Data
export const webSettings = {
  id: 'web-settings',
  platform: 'web',
  
  // General Settings
  siteName: 'ระบบเตือนภัยน้ำท่วม CRRU',
  siteVersion: '1.0.0',
  maintenanceMode: false,
  maintenanceMessage: 'เว็บไซต์อยู่ระหว่างการปรับปรุง',
  
  // Alert Thresholds (same as app for consistency)
  alertThresholds: {
    normal: { min: 0, max: 50, color: '#10b981', label: 'ปกติ' },
    watch: { min: 50, max: 70, color: '#f59e0b', label: 'เฝ้าระวัง' },
    warning: { min: 70, max: 85, color: '#f97316', label: 'เตือนภัย' },
    critical: { min: 85, max: 100, color: '#ef4444', label: 'วิกฤต' }
  },
  
  // Display Settings
  display: {
    showCCTV: true,
    showForecast: true,
    showNews: true,
    showDashboard: true,
    showHistoricalData: true,
    maxNewsItems: 10,
    chartDuration: 24 // hours
  },
  
  // Data Refresh Interval (seconds)
  refreshInterval: 60,
  
  // SEO Settings
  seo: {
    title: 'ระบบเตือนภัยน้ำท่วม - มหาวิทยาลัยราชภัฏเชียงราย',
    description: 'ติดตามสถานการณ์น้ำท่วมแบบเรียลไทม์ในพื้นที่จังหวัดเชียงราย',
    keywords: 'น้ำท่วม, เตือนภัย, เชียงราย, IoT, ระดับน้ำ'
  },
  
  updatedAt: '2026-01-29T00:00:00Z'
};

// Shared Settings
export const sharedSettings = {
  // Contact Information
  contact: {
    phone: '053-123-4567',
    email: 'floodwarning@crru.ac.th',
    address: 'ศูนย์เตือนภัยพิบัติ มหาวิทยาลัยราชภัฏเชียงราย',
    lineOA: '@floodwarning-crru'
  },
  
  // Emergency Contacts
  emergencyContacts: [
    { name: 'ศูนย์เตือนภัย', phone: '053-123-4567' },
    { name: 'ปภ. จังหวัด', phone: '053-111-2222' },
    { name: 'สายด่วน 1669', phone: '1669' }
  ],
  
  // Radio Broadcast Settings
  radioBroadcast: {
    enabled: true,
    villages: [
      { id: 'v1', name: 'หมู่บ้านน้ำกก', radioFrequency: '104.5 MHz', enabled: true },
      { id: 'v2', name: 'หมู่บ้านบ้านดู่', radioFrequency: '101.0 MHz', enabled: true },
      { id: 'v3', name: 'หมู่บ้านแม่ลาว', radioFrequency: '98.5 MHz', enabled: false }
    ]
  }
};

export default { appSettings, webSettings, sharedSettings };
