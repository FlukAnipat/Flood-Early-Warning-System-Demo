import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// SVG Icons
const Icons = {
  Settings: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Bell: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Warning: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Wifi: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
    </svg>
  ),
  Display: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Save: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
    </svg>
  ),
  Check: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Logout: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
};

// Toggle Switch Component
const Toggle = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
      checked ? 'bg-blue-600' : 'bg-gray-300'
    }`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

const SettingsPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const [notifications, setNotifications] = useState({
    pushEnabled: true,
    emailEnabled: true,
    smsEnabled: false,
    alertWarning: true,
    alertCritical: true,
    alertNormal: false,
  });

  const [alertThresholds, setAlertThresholds] = useState({
    warningLevel: 50,
    criticalLevel: 80,
  });

  const [deviceSettings, setDeviceSettings] = useState({
    autoRefresh: true,
    refreshInterval: 30,
  });

  const [displaySettings, setDisplaySettings] = useState({
    mapStyle: 'standard',
    language: 'th',
  });

  const [successMessage, setSuccessMessage] = useState('');

  const saveSettings = () => {
    setSuccessMessage('บันทึกการตั้งค่าเรียบร้อยแล้ว');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setSuccessMessage('กำลังออกจากระบบ...');
    
    // Simulate logout process for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Use AuthContext logout function
    logout();
    
    setSuccessMessage('ออกจากระบบเรียบร้อยแล้ว');
    
    // Navigate to home page after a short delay
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative flex items-center gap-5">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
            <Icons.Settings className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">ตั้งค่าระบบ</h1>
            <p className="text-gray-400">ปรับแต่งการทำงานของระบบเฝ้าระวังน้ำท่วม</p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Icons.Check className="w-4 h-4 text-white" />
          </div>
          <span className="font-medium">{successMessage}</span>
        </div>
      )}

      {/* การตั้งค่าการแจ้งเตือน */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
            <Icons.Bell className="w-5 h-5 text-white" />
          </div>
          <h2 className="font-bold text-gray-800">การแจ้งเตือน</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">การแจ้งเตือนแบบ Push</p>
              <p className="text-sm text-gray-500">รับการแจ้งเตือนผ่านเบราว์เซอร์</p>
            </div>
            <Toggle 
              checked={notifications.pushEnabled} 
              onChange={(val) => setNotifications({...notifications, pushEnabled: val})}
            />
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">แจ้งเตือนทางอีเมล</p>
              <p className="text-sm text-gray-500">ส่งการแจ้งเตือนไปยังอีเมลที่ลงทะเบียน</p>
            </div>
            <Toggle 
              checked={notifications.emailEnabled} 
              onChange={(val) => setNotifications({...notifications, emailEnabled: val})}
            />
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-800">แจ้งเตือนทาง SMS</p>
              <p className="text-sm text-gray-500">ส่ง SMS เมื่อมีสถานการณ์ฉุกเฉิน</p>
            </div>
            <Toggle 
              checked={notifications.smsEnabled} 
              onChange={(val) => setNotifications({...notifications, smsEnabled: val})}
            />
          </div>
        </div>
      </div>

      {/* ระดับการแจ้งเตือน */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className="p-5 bg-gradient-to-r from-orange-50 to-red-50 border-b flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <Icons.Warning className="w-5 h-5 text-white" />
          </div>
          <h2 className="font-bold text-gray-800">ระดับการแจ้งเตือนน้ำท่วม</h2>
        </div>
        <div className="p-5 space-y-6">
          <div>
            <div className="flex justify-between mb-3">
              <label className="font-medium text-gray-800">ระดับเตือนภัย (Warning)</label>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full font-bold text-sm">
                {alertThresholds.warningLevel}%
              </span>
            </div>
            <input 
              type="range" 
              min="30" 
              max="70" 
              value={alertThresholds.warningLevel}
              onChange={(e) => setAlertThresholds({...alertThresholds, warningLevel: parseInt(e.target.value)})}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <p className="text-sm text-gray-500 mt-2">แจ้งเตือนเมื่อระดับน้ำถึง {alertThresholds.warningLevel}%</p>
          </div>

          <div>
            <div className="flex justify-between mb-3">
              <label className="font-medium text-gray-800">ระดับวิกฤต (Critical)</label>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full font-bold text-sm">
                {alertThresholds.criticalLevel}%
              </span>
            </div>
            <input 
              type="range" 
              min="60" 
              max="95" 
              value={alertThresholds.criticalLevel}
              onChange={(e) => setAlertThresholds({...alertThresholds, criticalLevel: parseInt(e.target.value)})}
              className="w-full h-2 bg-red-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
            <p className="text-sm text-gray-500 mt-2">แจ้งเตือนฉุกเฉินเมื่อระดับน้ำถึง {alertThresholds.criticalLevel}%</p>
          </div>

          <div className="pt-4 border-t">
            <p className="font-medium text-gray-800 mb-3">ประเภทการแจ้งเตือนที่ต้องการรับ</p>
            <div className="flex flex-wrap gap-3">
              <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer border-2 transition-all ${
                notifications.alertCritical ? 'bg-red-50 border-red-300' : 'bg-gray-50 border-gray-200'
              }`}>
                <input 
                  type="checkbox" 
                  checked={notifications.alertCritical}
                  onChange={(e) => setNotifications({...notifications, alertCritical: e.target.checked})}
                  className="w-4 h-4 text-red-600 rounded"
                />
                <span className={`font-medium ${notifications.alertCritical ? 'text-red-700' : 'text-gray-600'}`}>วิกฤต</span>
              </label>
              <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer border-2 transition-all ${
                notifications.alertWarning ? 'bg-orange-50 border-orange-300' : 'bg-gray-50 border-gray-200'
              }`}>
                <input 
                  type="checkbox" 
                  checked={notifications.alertWarning}
                  onChange={(e) => setNotifications({...notifications, alertWarning: e.target.checked})}
                  className="w-4 h-4 text-orange-600 rounded"
                />
                <span className={`font-medium ${notifications.alertWarning ? 'text-orange-700' : 'text-gray-600'}`}>เตือนภัย</span>
              </label>
              <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer border-2 transition-all ${
                notifications.alertNormal ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-200'
              }`}>
                <input 
                  type="checkbox" 
                  checked={notifications.alertNormal}
                  onChange={(e) => setNotifications({...notifications, alertNormal: e.target.checked})}
                  className="w-4 h-4 text-green-600 rounded"
                />
                <span className={`font-medium ${notifications.alertNormal ? 'text-green-700' : 'text-gray-600'}`}>ปกติ</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={saveSettings}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Icons.Save className="w-5 h-5" />
          บันทึกการตั้งค่า
        </button>
        
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:shadow-none"
        >
          <Icons.Logout className="w-5 h-5" />
          {isLoggingOut ? 'กำลังออกจากระบบ...' : 'ออกจากระบบ'}
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
