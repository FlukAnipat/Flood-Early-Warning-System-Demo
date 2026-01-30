import { useState } from 'react';
import { 
  Save, AlertTriangle, Radio, Phone, Mail, MapPin, Cpu, Wifi
} from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const [loading, setLoading] = useState(false);
  
  // System Settings
  const [settings, setSettings] = useState({
    // Alert Thresholds
    alertThresholds: {
      normal: 50,
      watch: 55,
      warning: 70,
      critical: 80
    },
    // Contact Info
    contact: {
      phone: '065-123-4567',
      email: '651463053@crru.ac.th',
    },
    // Radio Villages with ESP32 connection
    radioVillages: [
      { 
        id: 'v1', 
        name: 'สะพานน้ำกก', 
        frequency: '104.5 MHz', 
        enabled: true,
        espId: 'ESP-RADIO-01',
        espIp: '192.168.1.201',
        espStatus: 'online'
      },
      { 
        id: 'v2', 
        name: 'ห้าแยกพ่อขุนเม็งราย', 
        frequency: '101.0 MHz', 
        enabled: true,
        espId: 'ESP-RADIO-02',
        espIp: '192.168.1.202',
        espStatus: 'online'
      },
      { 
        id: 'v3', 
        name: 'มหาวิทยาลัยราชภัฏเชียงราย', 
        frequency: '98.5 MHz', 
        enabled: true,
        espId: 'ESP-RADIO-03',
        espIp: '192.168.1.203',
        espStatus: 'online'
      },
      { 
        id: 'v4', 
        name: 'มหาวิทยาลัยแม่ฟ้าหลวง', 
        frequency: '95.0 MHz', 
        enabled: true,
        espId: 'ESP-RADIO-04',
        espIp: '192.168.1.204',
        espStatus: 'online'
      }
    ]
  });

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    toast.success('บันทึกการตั้งค่าเรียบร้อย');
    setLoading(false);
  };

  const toggleVillage = (id) => {
    setSettings({
      ...settings,
      radioVillages: settings.radioVillages.map(v =>
        v.id === id ? { ...v, enabled: !v.enabled } : v
      )
    });
  };

  const updateVillageEsp = (id, field, value) => {
    setSettings({
      ...settings,
      radioVillages: settings.radioVillages.map(v =>
        v.id === id ? { ...v, [field]: value } : v
      )
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">ตั้งค่าระบบ</h1>
          <p className="text-sm text-gray-500">จัดการค่าเกณฑ์และการติดต่อ</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {loading ? 'กำลังบันทึก...' : 'บันทึก'}
        </button>
      </div>

      {/* Alert Thresholds */}
      <div className="bg-white rounded-lg p-5 border border-gray-200">
        <h2 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          เกณฑ์ระดับน้ำสำหรับแจ้งเตือน
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <label className="block text-sm text-green-700 mb-2">ปกติ (สีเขียว)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={settings.alertThresholds.normal}
                onChange={(e) => setSettings({
                  ...settings,
                  alertThresholds: {...settings.alertThresholds, normal: parseInt(e.target.value)}
                })}
                className="w-full px-3 py-2 border border-green-300 rounded-lg text-center text-lg font-semibold"
              />
              <span className="text-green-600 font-medium">%</span>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <label className="block text-sm text-yellow-700 mb-2">เฝ้าระวัง (สีเหลือง)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={settings.alertThresholds.watch}
                onChange={(e) => setSettings({
                  ...settings,
                  alertThresholds: {...settings.alertThresholds, watch: parseInt(e.target.value)}
                })}
                className="w-full px-3 py-2 border border-yellow-300 rounded-lg text-center text-lg font-semibold"
              />
              <span className="text-yellow-600 font-medium">%</span>
            </div>
          </div>

          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <label className="block text-sm text-orange-700 mb-2">เตือนภัย (สีส้ม)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={settings.alertThresholds.warning}
                onChange={(e) => setSettings({
                  ...settings,
                  alertThresholds: {...settings.alertThresholds, warning: parseInt(e.target.value)}
                })}
                className="w-full px-3 py-2 border border-orange-300 rounded-lg text-center text-lg font-semibold"
              />
              <span className="text-orange-600 font-medium">%</span>
            </div>
          </div>

          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <label className="block text-sm text-red-700 mb-2">วิกฤต (สีแดง)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={settings.alertThresholds.critical}
                onChange={(e) => setSettings({
                  ...settings,
                  alertThresholds: {...settings.alertThresholds, critical: parseInt(e.target.value)}
                })}
                className="w-full px-3 py-2 border border-red-300 rounded-lg text-center text-lg font-semibold"
              />
              <span className="text-red-600 font-medium">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Radio Broadcast Villages with ESP32 */}
      <div className="bg-white rounded-lg p-5 border border-gray-200">
        <h2 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
          <Radio className="w-5 h-5 text-blue-500" />
          หมู่บ้านรับสัญญาณวิทยุ + ESP32
        </h2>
        
        <div className="space-y-4">
          {settings.radioVillages.map((village) => (
            <div 
              key={village.id}
              className={`p-4 rounded-lg border ${village.enabled ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-medium text-gray-800">{village.name}</p>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      village.espStatus === 'online' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {village.espStatus === 'online' ? '● Online' : '○ Offline'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">คลื่น {village.frequency}</p>
                  
                  {/* ESP32 Connection Settings */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                        <Cpu className="w-3 h-3" />
                        ESP32 ID
                      </label>
                      <input
                        type="text"
                        value={village.espId}
                        onChange={(e) => updateVillageEsp(village.id, 'espId', e.target.value)}
                        className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm font-mono"
                        placeholder="ESP-RADIO-01"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                        <Wifi className="w-3 h-3" />
                        IP Address
                      </label>
                      <input
                        type="text"
                        value={village.espIp}
                        onChange={(e) => updateVillageEsp(village.id, 'espIp', e.target.value)}
                        className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm font-mono"
                        placeholder="192.168.1.x"
                      />
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleVillage(village.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                    village.enabled
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                >
                  {village.enabled ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-xs text-gray-400 mt-3">
          * เมื่อส่งการแจ้งเตือน ระบบจะส่งคำสั่งไปยัง ESP32 → เล่นไฟล์เสียง → ส่งผ่านคลื่นวิทยุ FM
        </p>
      </div>

      {/* Contact Info */}
      <div className="bg-white rounded-lg p-5 border border-gray-200">
        <h2 className="font-medium text-gray-800 mb-4">ข้อมูลติดต่อ</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Phone className="w-4 h-4" />
              เบอร์โทรศัพท์
            </label>
            <input
              type="text"
              value={settings.contact.phone}
              onChange={(e) => setSettings({
                ...settings,
                contact: {...settings.contact, phone: e.target.value}
              })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Mail className="w-4 h-4" />
              อีเมล
            </label>
            <input
              type="email"
              value={settings.contact.email}
              onChange={(e) => setSettings({
                ...settings,
                contact: {...settings.contact, email: e.target.value}
              })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
