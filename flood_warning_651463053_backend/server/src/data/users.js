// Mock Users Data
export const users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@crru.ac.th',
    password: 'admin123', // In real app, this would be hashed
    name: 'ผู้ดูแลระบบ',
    role: 'admin',
    avatar: null,
    phone: '053-123-4567',
    department: 'ศูนย์เตือนภัยพิบัติ',
    platforms: ['app', 'web'], // User can access both platforms
    createdAt: '2024-01-01T00:00:00Z',
    lastLogin: '2026-01-29T00:00:00Z',
    isActive: true
  },
  {
    id: '2',
    username: 'operator1',
    email: 'operator1@crru.ac.th',
    password: 'operator123',
    name: 'เจ้าหน้าที่ประจำศูนย์',
    role: 'operator',
    avatar: null,
    phone: '053-123-4568',
    department: 'ศูนย์เตือนภัยพิบัติ',
    platforms: ['app', 'web'], // User can access both platforms
    createdAt: '2024-02-15T00:00:00Z',
    lastLogin: '2026-01-28T00:00:00Z',
    isActive: true
  },
  {
    id: '3',
    username: 'viewer1',
    email: 'viewer1@crru.ac.th',
    password: 'viewer123',
    name: 'ผู้ติดตามสถานการณ์',
    role: 'viewer',
    avatar: null,
    phone: '053-123-4569',
    department: 'กรมป้องกันและบรรเทาสาธารณภัย',
    platforms: ['web'], // User can access only web platform
    createdAt: '2024-03-20T00:00:00Z',
    lastLogin: '2026-01-27T00:00:00Z',
    isActive: true
  },
  {
    id: '4',
    username: 'mobile_user1',
    email: 'mobile1@crru.ac.th',
    password: 'mobile123',
    name: 'ผู้ใช้งานแอป',
    role: 'viewer',
    avatar: null,
    phone: '053-123-4570',
    department: 'ประชาชนทั่วไป',
    platforms: ['app'], // User can access only mobile app
    createdAt: '2024-04-10T00:00:00Z',
    lastLogin: '2026-01-29T06:00:00Z',
    isActive: true
  },
  {
    id: '5',
    username: 'web_user1',
    email: 'webuser1@crru.ac.th',
    password: 'web123',
    name: 'ผู้ใช้งานเว็บ',
    role: 'viewer',
    avatar: null,
    phone: '053-123-4571',
    department: 'หน่วยงานภาครัฐ',
    platforms: ['web'], // User can access only web platform
    createdAt: '2024-05-15T00:00:00Z',
    lastLogin: '2026-01-28T15:30:00Z',
    isActive: true
  }
];

// Role permissions
export const rolePermissions = {
  admin: ['read', 'write', 'delete', 'manage_users', 'manage_devices', 'manage_alerts', 'manage_news', 'settings'],
  operator: ['read', 'write', 'manage_alerts', 'manage_news'],
  viewer: ['read']
};

export default { users, rolePermissions };
