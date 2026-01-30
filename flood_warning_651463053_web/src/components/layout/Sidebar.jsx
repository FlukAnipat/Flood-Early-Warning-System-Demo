import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', label: 'หน้าหลัก', icon: '🏠' },
    { path: '/news', label: 'ข่าวสาร', icon: '📰' },
    { path: '/map', label: 'แผนที่สถานการณ์', icon: '🗺️' },
    { path: '/cctv', label: 'กล้อง CCTV', icon: '📹' },
    { path: '/alerts', label: 'การแจ้งเตือน', icon: '🔔' },
    { path: '/reports', label: 'รายงานสรุป', icon: '📄' },
  ];

  const bottomItems = [
    { path: '/settings', label: 'ตั้งค่าระบบ', icon: '⚙️' },
    { path: '/help', label: 'ช่วยเหลือ', icon: '❓' },
  ];

  return (
    <aside 
      className="fixed left-0 top-0 h-screen bg-slate-900 text-white z-50 flex flex-col sidebar-transition" 
      style={{ width: 'var(--sidebar-width)' }}
    >
      {/* Logo Section */}
      <div className="h-[var(--header-height)] flex items-center px-6 border-b border-slate-800 bg-slate-950">
        <div className="w-12 h-12 flex items-center justify-center mr-3">
          <img 
            src="/img/logo.png" 
            alt="CRRU Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-wide">WaterGuard</h1>
          <p className="text-xs text-slate-400">Flood Warning System</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Menu</p>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="mr-3 text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div className="my-6 border-t border-slate-800"></div>

        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">System</p>
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="mr-3 text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-slate-800 bg-slate-950">
        <div className="flex items-center p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
             <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="Admin" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">ผู้ดูแลระบบ</p>
            <p className="text-xs text-slate-400 truncate">admin@crru.ac.th</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
