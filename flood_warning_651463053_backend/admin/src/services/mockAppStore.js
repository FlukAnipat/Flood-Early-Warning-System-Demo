// Initial Mock Data
const initialStore = {
  users: [
    { id: 1, name: 'Admin User', username: 'admin', email: 'admin@crru.ac.th', role: 'admin', department: 'IT Center', platform: 'both', isActive: true },
    { id: 2, name: 'Wichai Officer', username: 'wichai', email: 'wichai@dpm.go.th', role: 'operator', department: 'DPM Chiang Rai', platform: 'app', isActive: true },
    { id: 3, name: 'Guest User', username: 'guest', email: 'guest@gmail.com', role: 'viewer', department: '-', platform: 'web', isActive: false },
    { id: 4, name: 'Somchai staff', username: 'somchai', email: 'somchai@crru.ac.th', role: 'operator', department: 'Staff', platform: 'app', isActive: true },
    { id: 5, name: 'Somsri Test', username: 'somsri', email: 'somsri@test.com', role: 'viewer', department: '-', platform: 'web', isActive: true },
    { id: 6, name: 'John Doe', username: 'john', email: 'john@doe.com', role: 'viewer', department: '-', platform: 'both', isActive: true },
    { id: 7, name: 'Jane Smith', username: 'jane', email: 'jane@smith.com', role: 'operator', department: 'Ops', platform: 'app', isActive: true },
    { id: 8, name: 'Test User 1', username: 'test1', email: 'test1@test.com', role: 'viewer', department: '-', platform: 'web', isActive: false },
    { id: 9, name: 'Test User 2', username: 'test2', email: 'test2@test.com', role: 'viewer', department: '-', platform: 'web', isActive: true },
    { id: 10, name: 'Test User 3', username: 'test3', email: 'test3@test.com', role: 'viewer', department: '-', platform: 'app', isActive: true },
    { id: 11, name: 'Pagination Test', username: 'page_test', email: 'page@test.com', role: 'viewer', department: '-', platform: 'web', isActive: true },
  ],
  markers: [
    { id: 'ESP-1', name: 'สะพานน้ำกก', position: { lat: 19.9192, lng: 99.8058 }, waterLevel: 18, temperature: 27.5, flowSpeed: 0.8, status: 'very_low', nextStation: null, timeToNext: null },
    { id: 'ESP-2', name: 'ห้าแยกพ่อขุน', position: { lat: 19.9100, lng: 99.8267 }, waterLevel: 35, temperature: 28.2, flowSpeed: 0.6, status: 'low', nextStation: 'ESP-1', timeToNext: '7 ชม.' },
    { id: 'ESP-3', name: 'ม.ราชภัฏ', position: { lat: 19.9846, lng: 99.8485 }, waterLevel: 65, temperature: 26.8, flowSpeed: 1.5, status: 'moderate', nextStation: 'ESP-2', timeToNext: '5 ชม.' },
    { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', position: { lat: 20.0581, lng: 99.8957 }, waterLevel: 92, temperature: 25.5, flowSpeed: 2.5, status: 'very_high', nextStation: 'ESP-3', timeToNext: '3 ชม.' },
  ],
  news: [
    {
      id: 'api-news-1',
      platform: 'both',
      type: 'emergency',
      sourceType: 'api',
      title: 'ประกาศเตือนภัยน้ำท่วมฉุกเฉิน',
      content: 'กรมป้องกันและบรรเทาสาธารณภัยประกาศเตือนภัยน้ำท่วมระดับ 3 ในพื้นที่ลุ่มน้ำกก',
      summary: 'เตือนภัยระดับ 3 พื้นที่ลุ่มน้ำกก',
      source: 'กรมป้องกันและบรรเทาสาธารณภัย',
      externalUrl: 'https://disaster.go.th/news/12345',
      imageUrl: 'https://picsum.photos/800/600?random=1',
      isPublished: true,
      isPinned: true,
      views: 1542,
      createdAt: '2026-01-28T10:00:00Z'
    },
    {
      id: 'api-news-2',
      platform: 'both',
      type: 'warning',
      sourceType: 'api',
      title: 'เฝ้าระวังฝนตกหนักใน 24 ชม.',
      content: 'กรมอุตุนิยมวิทยาคาดการณ์ฝนตกหนักถึงหนักมากในพื้นที่ภาคเหนือตอนบน',
      summary: 'เฝ้าระวังฝนตกหนัก',
      source: 'กรมอุตุนิยมวิทยา',
      externalUrl: 'https://tmd.go.th/forecast/warning',
      imageUrl: 'https://picsum.photos/800/600?random=2',
      isPublished: true,
      isPinned: false,
      views: 856,
      createdAt: '2026-01-27T14:30:00Z'
    },
    {
      id: 'admin-news-1',
      platform: 'app',
      type: 'announcement',
      sourceType: 'admin',
      title: '[APP] อัพเดทแอปเวอร์ชันใหม่',
      content: 'ระบบแจ้งเตือนได้รับการปรับปรุงให้แม่นยำขึ้น กรุณาอัพเดทแอปเป็นเวอร์ชันล่าสุด',
      summary: 'อัพเดทระบบแจ้งเตือน',
      source: 'ศูนย์เตือนภัยพิบัติ CRRU',
      imageUrl: 'https://picsum.photos/800/600?random=3',
      isPublished: true,
      isPinned: false,
      views: 320,
      createdAt: '2026-01-25T09:00:00Z'
    },
    {
      id: 'admin-news-2',
      platform: 'web',
      type: 'announcement',
      sourceType: 'admin',
      title: '[WEB] รายงานสถานการณ์น้ำประจำสัปดาห์',
      content: 'สรุปสถานการณ์น้ำในพื้นที่จังหวัดเชียงรายประจำสัปดาห์ที่ 4 มกราคม 2569',
      summary: 'รายงานประจำสัปดาห์',
      source: 'ศูนย์เตือนภัยพิบัติ CRRU',
      imageUrl: 'https://picsum.photos/800/600?random=4',
      isPublished: true,
      isPinned: false,
      views: 1205,
      createdAt: '2026-01-26T08:00:00Z'
    }
  ],
  alerts: [
    { id: 1, type: 'critical', title: 'ระดับน้ำวิกฤต', location: 'ม.แม่ฟ้าหลวง', time: '5 นาทีที่แล้ว', isRead: false, createdAt: new Date().toISOString() },
    { id: 2, type: 'warning', title: 'เฝ้าระวังระดับน้ำ', location: 'ม.ราชภัฏเชียงราย', time: '1 ชั่วโมงที่แล้ว', isRead: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: 3, type: 'info', title: 'อัพเดทเซ็นเซอร์', location: 'สะพานน้ำกก', time: '2 ชั่วโมงที่แล้ว', isRead: true, createdAt: new Date(Date.now() - 7200000).toISOString() }
  ]
};

// In-memory store (simulates DB)
let store = { ...initialStore };

// Helper to delay (simulate network)
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAppStore = {
  // Users
  getUsers: async (params) => {
    await delay();
    let result = [...store.users];
    if (params?.role) result = result.filter(u => u.role === params.role);
    return { data: { data: result } }; // Match API structure
  },
  createUser: async (data) => {
    await delay();
    const newUser = { id: Date.now(), ...data, isActive: true };
    store.users = [...store.users, newUser];
    return { data: newUser };
  },
  updateUser: async (id, data) => {
    await delay();
    store.users = store.users.map(u => u.id === id ? { ...u, ...data } : u);
    return { data: store.users.find(u => u.id === id) };
  },
  deleteUser: async (id) => {
    await delay();
    store.users = store.users.filter(u => u.id !== id);
    return { data: { success: true } };
  },

  // Map Markers
  getMarkers: async () => {
    await delay();
    return { data: { data: { markers: store.markers } } };
  },
  addMarker: async (data) => {
    await delay();
    store.markers = [...store.markers, data];
    return { data: data };
  },
  updateMarker: async (id, data) => {
    await delay();
    store.markers = store.markers.map(m => m.id === id ? data : m);
    return { data: data };
  },
  deleteMarker: async (id) => {
    await delay();
    store.markers = store.markers.filter(m => m.id !== id);
    return { data: { success: true } };
  },

  // News
  getNews: async () => {
    await delay();
    return { data: { data: store.news } }; // Adjust based on old API return
  },
  // Note: Old page expected array directly from fetch? No, fetchNews setNews(mockNews).
  // We'll update the page to handle standard response.
  
  createNews: async (data) => {
    await delay();
    const newItem = { id: `news-${Date.now()}`, ...data, createdAt: new Date().toISOString(), views: 0 };
    store.news = [newItem, ...store.news];
    return { data: newItem };
  },
  updateNews: async (id, data) => {
    await delay();
    store.news = store.news.map(n => n.id === id ? { ...n, ...data } : n);
    return { data: store.news.find(n => n.id === id) };
  },
  deleteNews: async (id) => {
    await delay();
    store.news = store.news.filter(n => n.id !== id);
    return { data: { success: true } };
  },

  // Dashboard Stats (Calculated on the fly)
  getDashboardStats: async () => {
    await delay();
    const users = store.users;
    const markers = store.markers;
    const news = store.news;
    const alerts = store.alerts;

    return {
      data: {
        devices: {
          total: markers.length,
          active: markers.filter(m => m.status !== 'offline').length,
          critical: markers.filter(m => m.status === 'very_high').length,
          warning: markers.filter(m => m.status === 'high' || m.status === 'moderate').length
        },
        alerts: {
          total: alerts.length,
          unread: alerts.filter(a => !a.isRead).length,
          today: alerts.filter(a => new Date(a.createdAt).toDateString() === new Date().toDateString()).length
        },
        news: {
          total: news.length,
          published: news.filter(n => n.isPublished).length,
          app: news.filter(n => n.platform === 'app' || n.platform === 'both').length,
          web: news.filter(n => n.platform === 'web' || n.platform === 'both').length
        },
        users: {
          total: users.length,
          admins: users.filter(u => u.role === 'admin').length,
          operators: users.filter(u => u.role === 'operator').length,
          viewers: users.filter(u => u.role === 'viewer').length
        }
      }
    };
  }
};
