import React, { useState } from 'react';

// SVG Icons
const Icons = {
  Bell: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Warning: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Check: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Trash: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  ),
  ChevronLeft: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ),
  ChevronRight: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Water: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/>
    </svg>
  ),
  TrendUp: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Chip: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
};

// ข้อมูลอุปกรณ์
const DEVICES = [
  { id: 'ESP-1', name: 'สะพานน้ำกก', color: '#3B82F6' },
  { id: 'ESP-2', name: 'ห้าแยกพ่อขุนเม็งราย', color: '#22C55E' },
  { id: 'ESP-3', name: 'มหาวิทยาลัยราชภัฏ', color: '#F59E0B' },
  { id: 'ESP-4', name: 'มหาวิทยาลัยแม่ฟ้าหลวง', color: '#EF4444' },
];

// ข้อมูลการแจ้งเตือนตัวอย่าง
const generateNotifications = () => {
  const types = ['warning', 'critical', 'info', 'success'];
  const messages = [
    'ระดับน้ำสูงขึ้น',
    'ตรวจพบการเพิ่มขึ้นผิดปกติ',
    'AI พยากรณ์น้ำท่วม',
    'ระดับน้ำกลับสู่ปกติ',
    'เซ็นเซอร์ทำงานปกติ',
    'ตรวจพบความผิดปกติ',
  ];
  
  const notifications = [];
  for (let i = 0; i < 30; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const device = DEVICES[Math.floor(Math.random() * DEVICES.length)];
    notifications.push({
      id: i + 1,
      type,
      device: device.id,
      location: device.name,
      deviceColor: device.color,
      message: messages[Math.floor(Math.random() * messages.length)],
      time: `${Math.floor(Math.random() * 24)} ชั่วโมงที่แล้ว`,
      waterLevel: Math.floor(Math.random() * 100),
      read: Math.random() > 0.5,
    });
  }
  return notifications;
};

const AlertPage = () => {
  const [notifications, setNotifications] = useState(generateNotifications());
  const [currentPage, setCurrentPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState('all');
  const [deviceFilter, setDeviceFilter] = useState('all');
  const itemsPerPage = 8;

  // กรองการแจ้งเตือน
  let filteredNotifications = notifications;
  if (typeFilter !== 'all') {
    filteredNotifications = filteredNotifications.filter(n => n.type === typeFilter);
  }
  if (deviceFilter !== 'all') {
    filteredNotifications = filteredNotifications.filter(n => n.device === deviceFilter);
  }

  // Pagination
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
  const paginatedNotifications = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearAllNotifications = () => {
    setNotifications([]);
    setCurrentPage(1);
  };

  const clearReadNotifications = () => {
    setNotifications(notifications.filter(n => !n.read));
    setCurrentPage(1);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', icon: 'bg-red-500', text: 'text-red-700' };
      case 'warning': return { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'bg-orange-500', text: 'text-orange-700' };
      case 'success': return { bg: 'bg-green-50', border: 'border-green-200', icon: 'bg-green-500', text: 'text-green-700' };
      default: return { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'bg-blue-500', text: 'text-blue-700' };
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'critical': return 'วิกฤต';
      case 'warning': return 'เตือนภัย';
      case 'success': return 'ปกติ';
      default: return 'ข้อมูล';
    }
  };

  // นับจำนวนการแจ้งเตือนตามอุปกรณ์
  const countByDevice = (deviceId) => notifications.filter(n => n.device === deviceId).length;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Icons.Bell className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">การแจ้งเตือน</h1>
              <p className="text-blue-200">ติดตามการเปลี่ยนแปลงระดับน้ำและสถานะระบบ</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <span className="px-4 py-2 bg-white/20 rounded-xl text-sm font-medium">
                {unreadCount} รายการยังไม่อ่าน
              </span>
            )}
            <span className="px-4 py-2 bg-white/10 rounded-xl text-sm">
              ทั้งหมด {notifications.length} รายการ
            </span>
          </div>
        </div>
      </div>

      {/* Device Filter Cards */}
      <div className="grid grid-cols-5 gap-4">
        <div 
          onClick={() => { setDeviceFilter('all'); setCurrentPage(1); }}
          className={`p-4 rounded-2xl cursor-pointer transition-all ${
            deviceFilter === 'all' 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${deviceFilter === 'all' ? 'bg-white/20' : 'bg-gray-100'} rounded-xl flex items-center justify-center`}>
              <Icons.Chip className={`w-5 h-5 ${deviceFilter === 'all' ? 'text-white' : 'text-gray-500'}`} />
            </div>
            <div>
              <p className={`font-semibold ${deviceFilter === 'all' ? 'text-white' : 'text-gray-800'}`}>ทั้งหมด</p>
              <p className={`text-sm ${deviceFilter === 'all' ? 'text-white/70' : 'text-gray-400'}`}>{notifications.length} รายการ</p>
            </div>
          </div>
        </div>
        
        {DEVICES.map(device => (
          <div 
            key={device.id}
            onClick={() => { setDeviceFilter(device.id); setCurrentPage(1); }}
            className={`p-4 rounded-2xl cursor-pointer transition-all ${
              deviceFilter === device.id 
                ? 'text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
            style={{ backgroundColor: deviceFilter === device.id ? device.color : undefined }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: deviceFilter === device.id ? 'rgba(255,255,255,0.2)' : device.color }}
              >
                {device.id.replace('ESP-', '')}
              </div>
              <div>
                <p className={`font-semibold ${deviceFilter === device.id ? 'text-white' : 'text-gray-800'}`}>{device.id}</p>
                <p className={`text-sm ${deviceFilter === device.id ? 'text-white/70' : 'text-gray-400'}`}>{countByDevice(device.id)} รายการ</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Type Filter & Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
        <div className="flex items-center justify-between">
          {/* Type Filters */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 mr-2">ประเภท:</span>
            {[
              { key: 'all', label: 'ทั้งหมด' },
              { key: 'critical', label: 'วิกฤต', color: 'bg-red-500' },
              { key: 'warning', label: 'เตือนภัย', color: 'bg-orange-500' },
              { key: 'success', label: 'ปกติ', color: 'bg-green-500' },
              { key: 'info', label: 'ข้อมูล', color: 'bg-blue-500' },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => { setTypeFilter(f.key); setCurrentPage(1); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  typeFilter === f.key 
                    ? 'bg-gray-800 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f.color && <span className={`w-2 h-2 rounded-full ${f.color}`}></span>}
                {f.label}
              </button>
            ))}
          </div>
          
          {/* Clear Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={clearReadNotifications}
              className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              ล้างที่อ่านแล้ว
            </button>
            <button
              onClick={clearAllNotifications}
              className="px-4 py-2 bg-red-100 text-red-600 rounded-xl text-sm font-medium hover:bg-red-200 transition-colors flex items-center gap-2"
            >
              <Icons.Trash className="w-4 h-4" />
              ล้างทั้งหมด
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        {paginatedNotifications.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {paginatedNotifications.map((notif) => {
              const style = getTypeStyle(notif.type);
              return (
                <div 
                  key={notif.id} 
                  className={`flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors ${
                    !notif.read ? 'bg-blue-50/30' : ''
                  }`}
                >
                  {/* Device Badge */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: notif.deviceColor }}
                  >
                    {notif.device.replace('ESP-', '')}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                        {notif.device}
                      </span>
                      <span className={`px-2 py-0.5 ${style.bg} ${style.text} rounded text-xs font-medium`}>
                        {getTypeLabel(notif.type)}
                      </span>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-800">{notif.message}</h4>
                    <p className="text-sm text-gray-500 mt-0.5">{notif.location}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>ระดับน้ำ: {notif.waterLevel}%</span>
                      <span>{notif.time}</span>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!notif.read && (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="ทำเครื่องหมายว่าอ่านแล้ว"
                      >
                        <Icons.Check className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="ลบ"
                    >
                      <Icons.Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icons.Check className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-gray-500 font-medium">ไม่มีการแจ้งเตือน</p>
            <p className="text-sm text-gray-400 mt-1">
              {deviceFilter !== 'all' && `สำหรับ ${deviceFilter}`}
              {typeFilter !== 'all' && ` ประเภท ${getTypeLabel(typeFilter)}`}
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-gray-50 border-t flex items-center justify-between">
            <p className="text-sm text-gray-500">
              แสดง {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredNotifications.length)} จาก {filteredNotifications.length} รายการ
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <Icons.ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let page;
                if (totalPages <= 5) {
                  page = i + 1;
                } else if (currentPage <= 3) {
                  page = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  page = totalPages - 4 + i;
                } else {
                  page = currentPage - 2 + i;
                }
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <Icons.ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertPage;
