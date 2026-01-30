import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bell, 
  Newspaper, 
  Users, 
  Settings,
  X,
  Gauge,
  BarChart3,
  Camera,
  Brain,
  Map
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'แดชบอร์ด' },
  { path: '/devices', icon: Gauge, label: 'อุปกรณ์ IoT' },
  { path: '/map', icon: Map, label: 'แผนที่' },
  { path: '/cctv', icon: Camera, label: 'กล้อง CCTV' },
  { path: '/ai', icon: Brain, label: 'AI วิเคราะห์' },
  { path: '/alerts', icon: Bell, label: 'การแจ้งเตือน' },
  { path: '/news', icon: Newspaper, label: 'ข่าวสาร' },
  { path: '/reports', icon: BarChart3, label: 'ประวัติย้อนหลัง' },
  { path: '/users', icon: Users, label: 'ผู้ใช้งาน' },
  { path: '/settings', icon: Settings, label: 'ตั้งค่า' },
];

const Sidebar = ({ isOpen, mobileOpen, onMobileClose }) => {
  const location = useLocation();

  const sidebarClasses = `
    fixed top-0 left-0 h-full z-40
    transition-all duration-300 ease-in-out
    ${isOpen ? 'w-56' : 'w-16'}
    ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
  `;

  return (
    <aside className={sidebarClasses}>
      {/* Simple White Background */}
      <div className="absolute inset-0 bg-white border-r border-gray-200" />

      <div className="relative h-full flex flex-col">
        {/* Logo Section */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/img/logo.png" 
                alt="Logo" 
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              {isOpen && (
                <div>
                  <h1 className="text-sm font-semibold text-gray-800">
                    Flood Early <br />
                    Warning System
                  </h1>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
              )}
            </div>
            
            {/* Mobile Close Button */}
            <button
              onClick={onMobileClose}
              className="lg:hidden p-1 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
              (item.path !== '/' && location.pathname.startsWith(item.path));
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onMobileClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-colors duration-150
                  ${isActive 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                  }
                `}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && (
                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        {isOpen && (
          <div className="p-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              © 651463053 Flood Early Warning System
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
