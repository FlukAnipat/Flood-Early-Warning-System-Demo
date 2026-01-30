import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Search, Plus, RefreshCw, Eye, Edit, Trash2, Check, X,
  AlertTriangle, AlertCircle, Info, CheckCircle, Radio, Send,
  Smartphone, Globe, Layout, Filter, MapPin, Droplets
} from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../components/Pagination';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [showRadioModal, setShowRadioModal] = useState(false);
  const [viewAlert, setViewAlert] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      // Mock data
      const mockAlerts = [
        {
          id: 'app-alert-1',
          platform: 'app',
          type: 'critical',
          title: '[APP] เตือนภัยน้ำท่วมระดับวิกฤต',
          message: 'ระดับน้ำที่ ESP-4 มหาวิทยาลัยแม่ฟ้าหลวงสูงเกิน 85%',
          deviceId: 'ESP-4',
          location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
          waterLevel: 92,
          isRead: false,
          isPushSent: true,
          createdAt: '2026-01-29T01:30:00Z'
        },
        {
          id: 'web-alert-1',
          platform: 'web',
          type: 'warning',
          title: '[WEB] เฝ้าระวังระดับน้ำ',
          message: 'ระดับน้ำที่ ESP-3 มหาวิทยาลัยราชภัฏเชียงราย เพิ่มขึ้นถึง 75%',
          deviceId: 'ESP-3',
          location: 'มหาวิทยาลัยราชภัฏเชียงราย',
          waterLevel: 75,
          isRead: false,
          isPushSent: false,
          createdAt: '2026-01-28T22:15:00Z'
        },
        {
          id: 'both-alert-1',
          platform: 'both',
          type: 'success',
          title: 'สถานการณ์กลับสู่ปกติ',
          message: 'ระดับน้ำที่ ESP-1 ลดลงสู่ระดับปกติแล้ว',
          deviceId: 'ESP-1',
          location: 'สะพานน้ำกก',
          waterLevel: 18,
          isRead: true,
          isPushSent: true,
          createdAt: '2026-01-27T10:00:00Z'
        },
        {
          id: 'app-alert-2',
          platform: 'app',
          type: 'info',
          title: '[APP] อัพเดทข้อมูลเซ็นเซอร์',
          message: 'ระบบได้รับข้อมูลจากเซ็นเซอร์ ESP-2 เรียบร้อยแล้ว',
          deviceId: 'ESP-2',
          location: 'ห้าแยกพ่อขุนเม็งราย',
          waterLevel: 25,
          isRead: true,
          isPushSent: false,
          createdAt: '2026-01-28T18:00:00Z'
        }
      ];
      setAlerts(mockAlerts);
    } catch (error) {
      toast.error('ไม่สามารถโหลดข้อมูลการแจ้งเตือนได้');
    }
    setLoading(false);
  };

  // Filter alerts
  const filteredAlerts = alerts.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       a.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPlatform = platformFilter === 'all' || a.platform === platformFilter;
    const matchType = typeFilter === 'all' || a.type === typeFilter;
    return matchSearch && matchPlatform && matchType;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Stats
  const stats = {
    total: alerts.length,
    unread: alerts.filter(a => !a.isRead).length,
    critical: alerts.filter(a => a.type === 'critical').length,
    warning: alerts.filter(a => a.type === 'warning').length,
    appAlerts: alerts.filter(a => a.platform === 'app').length,
    webAlerts: alerts.filter(a => a.platform === 'web').length
  };

  // Pagination
  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const paginatedAlerts = filteredAlerts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Actions
  const handleMarkAsRead = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isRead: true } : a));
    toast.success('อ่านแล้ว');
  };

  const handleMarkAllAsRead = () => {
    setAlerts(alerts.map(a => ({ ...a, isRead: true })));
    toast.success('อ่านทั้งหมดแล้ว');
  };

  const handleDeleteAlert = (id) => {
    if (window.confirm('ยืนยันการลบการแจ้งเตือนนี้?')) {
      setAlerts(alerts.filter(a => a.id !== id));
      toast.success('ลบการแจ้งเตือนเรียบร้อย');
    }
  };

  const handleSendPush = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, isPushSent: true } : a));
    toast.success('ส่ง Push Notification แล้ว');
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'critical': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getTypeColor = (type) => {
    switch(type) {
      case 'critical': return 'bg-red-100 border-red-200 text-red-800';
      case 'warning': return 'bg-orange-100 border-orange-200 text-orange-800';
      case 'success': return 'bg-green-100 border-green-200 text-green-800';
      default: return 'bg-blue-100 border-blue-200 text-blue-800';
    }
  };

  const getTypeLabel = (type) => {
    switch(type) {
      case 'critical': return 'วิกฤต';
      case 'warning': return 'เตือน';
      case 'success': return 'ปกติ';
      default: return 'ข้อมูล';
    }
  };

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'app': return <Smartphone className="w-4 h-4" />;
      case 'web': return <Globe className="w-4 h-4" />;
      default: return <Layout className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🔔 จัดการการแจ้งเตือน</h1>
          <p className="text-gray-500">CRUD REST API - สร้าง/ดู/ลบ/ส่ง Push Notification</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowRadioModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all"
          >
            <Radio className="w-5 h-5" />
            📻 ประกาศวิทยุ
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl hover:opacity-90 transition-all"
          >
            <Plus className="w-5 h-5" />
            สร้างแจ้งเตือน
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">ทั้งหมด</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100">
          <p className="text-sm text-gray-500">ยังไม่อ่าน</p>
          <p className="text-2xl font-bold text-blue-600">{stats.unread}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-red-100">
          <p className="text-sm text-gray-500">🚨 วิกฤต</p>
          <p className="text-2xl font-bold text-red-600">{stats.critical}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-orange-100">
          <p className="text-sm text-gray-500">⚠️ เตือน</p>
          <p className="text-2xl font-bold text-orange-600">{stats.warning}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500">📱 App</p>
          <p className="text-2xl font-bold text-purple-600">{stats.appAlerts}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-cyan-100">
          <p className="text-sm text-gray-500">🌐 Web</p>
          <p className="text-2xl font-bold text-cyan-600">{stats.webAlerts}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาการแจ้งเตือน..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Platform Filter */}
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">แพลตฟอร์มทั้งหมด</option>
              <option value="app">📱 Mobile App</option>
              <option value="web">🌐 Website</option>
              <option value="both">📱🌐 ทั้งคู่</option>
            </select>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">ประเภททั้งหมด</option>
              <option value="critical">🚨 วิกฤต</option>
              <option value="warning">⚠️ เตือน</option>
              <option value="info">ℹ️ ข้อมูล</option>
              <option value="success">✅ ปกติ</option>
            </select>

            <button onClick={fetchAlerts} className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl">
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          {stats.unread > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2 px-4 py-2 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100"
            >
              <Check className="w-4 h-4" />
              อ่านทั้งหมด
            </button>
          )}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {loading ? (
          <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-sm">
            กำลังโหลด...
          </div>
        ) : filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-sm">
            ไม่พบการแจ้งเตือน
          </div>
        ) : (
          paginatedAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`bg-white rounded-xl shadow-sm border overflow-hidden ${
                !alert.isRead ? 'border-l-4 border-l-blue-500' : 'border-gray-100'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Type Icon */}
                    <div className={`p-3 rounded-xl ${
                      alert.type === 'critical' ? 'bg-red-100' :
                      alert.type === 'warning' ? 'bg-orange-100' :
                      alert.type === 'success' ? 'bg-green-100' :
                      'bg-blue-100'
                    }`}>
                      {getTypeIcon(alert.type)}
                    </div>

                    <div className="flex-1">
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`px-2 py-1 text-xs rounded-full border ${getTypeColor(alert.type)}`}>
                          {getTypeLabel(alert.type)}
                        </span>
                        <span className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full ${
                          alert.platform === 'app' ? 'bg-purple-100 text-purple-700' :
                          alert.platform === 'web' ? 'bg-cyan-100 text-cyan-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {getPlatformIcon(alert.platform)}
                          {alert.platform === 'app' ? 'App' : alert.platform === 'web' ? 'Web' : 'Both'}
                        </span>
                        {!alert.isRead && (
                          <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                            ใหม่
                          </span>
                        )}
                        {alert.isPushSent && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            📤 ส่งแล้ว
                          </span>
                        )}
                      </div>

                      {/* Title & Message */}
                      <h3 className="font-semibold text-gray-800">{alert.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{alert.message}</p>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Droplets className="w-3 h-3" />
                          {alert.waterLevel}%
                        </span>
                        <span>{new Date(alert.createdAt).toLocaleString('th-TH')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1">
                    {/* READ */}
                    <button
                      onClick={() => setViewAlert(alert)}
                      className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"
                      title="ดู (READ)"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {/* MARK AS READ */}
                    {!alert.isRead && (
                      <button
                        onClick={() => handleMarkAsRead(alert.id)}
                        className="p-2 text-green-500 hover:bg-green-50 rounded-lg"
                        title="อ่านแล้ว"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    {/* SEND PUSH */}
                    {!alert.isPushSent && (
                      <button
                        onClick={() => handleSendPush(alert.id)}
                        className="p-2 text-purple-500 hover:bg-purple-50 rounded-lg"
                        title="ส่ง Push"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    )}
                    {/* DELETE */}
                    <button
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      title="ลบ (DELETE)"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredAlerts.length}
        itemsPerPage={itemsPerPage}
      />

      {/* Legend */}
      <div className="bg-blue-50 rounded-xl p-4">
        <h3 className="font-medium text-blue-800 mb-2">การจัดการการแจ้งเตือน</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2"><Plus className="w-4 h-4 text-primary-500" /> <strong>CREATE</strong> - สร้างใหม่</span>
          <span className="flex items-center gap-2"><Eye className="w-4 h-4 text-blue-500" /> <strong>READ</strong> - ดูข้อมูล</span>
          <span className="flex items-center gap-2"><Trash2 className="w-4 h-4 text-red-500" /> <strong>DELETE</strong> - ลบ</span>
          <span className="flex items-center gap-2"><Send className="w-4 h-4 text-purple-500" /> <strong>PUSH</strong> - ส่งการแจ้งเตือน</span>
        </div>
      </div>

      {/* Create Alert Modal */}
      <AnimatePresence>
        {showModal && (
          <CreateAlertModal
            onClose={() => setShowModal(false)}
            onSave={(data) => {
              const newAlert = {
                id: `${data.platform}-alert-${Date.now()}`,
                ...data,
                isRead: false,
                isPushSent: false,
                createdAt: new Date().toISOString()
              };
              setAlerts([newAlert, ...alerts]);
              toast.success('สร้างการแจ้งเตือนเรียบร้อย');
              setShowModal(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Radio Broadcast Modal */}
      <AnimatePresence>
        {showRadioModal && (
          <RadioBroadcastModal
            onClose={() => setShowRadioModal(false)}
            onSend={(data) => {
              toast.success(`📻 ส่งประกาศไป ${data.villages.length} หมู่บ้านแล้ว`);
              setShowRadioModal(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* View Alert Modal */}
      <AnimatePresence>
        {viewAlert && (
          <ViewAlertModal
            alert={viewAlert}
            onClose={() => setViewAlert(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Create Alert Modal
const CreateAlertModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    platform: 'both',
    type: 'warning',
    title: '',
    message: '',
    location: '',
    waterLevel: 50
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.message) {
      toast.error('กรุณากรอกหัวข้อและข้อความ');
      return;
    }
    onSave(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">➕ CREATE - สร้างการแจ้งเตือน</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">แพลตฟอร์ม</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl"
              >
                <option value="app">📱 App</option>
                <option value="web">🌐 Web</option>
                <option value="both">📱🌐 ทั้งคู่</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ประเภท</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl"
              >
                <option value="critical">🚨 วิกฤต</option>
                <option value="warning">⚠️ เตือน</option>
                <option value="info">ℹ️ ข้อมูล</option>
                <option value="success">✅ ปกติ</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">หัวข้อ *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl"
              placeholder="เช่น เตือนภัยน้ำท่วม"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ข้อความ *</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl"
              placeholder="รายละเอียดการแจ้งเตือน"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ตำแหน่ง</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl"
                placeholder="เชียงราย"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ระดับน้ำ (%)</label>
              <input
                type="number"
                value={formData.waterLevel}
                onChange={(e) => setFormData({ ...formData, waterLevel: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl"
                min="0"
                max="100"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 border border-gray-200 rounded-xl hover:bg-gray-50">
              ยกเลิก
            </button>
            <button type="submit" className="flex-1 py-3 gradient-primary text-white rounded-xl hover:opacity-90">
              สร้างแจ้งเตือน
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// Radio Broadcast Modal
const RadioBroadcastModal = ({ onClose, onSend }) => {
  const stations = [
    { id: 'v1', name: 'สะพานน้ำกก', frequency: '104.5 MHz', espId: 'ESP-RADIO-01', enabled: true },
    { id: 'v2', name: 'ห้าแยกพ่อขุนเม็งราย', frequency: '101.0 MHz', espId: 'ESP-RADIO-02', enabled: true },
    { id: 'v3', name: 'มหาวิทยาลัยราชภัฏเชียงราย', frequency: '98.5 MHz', espId: 'ESP-RADIO-03', enabled: true },
    { id: 'v4', name: 'มหาวิทยาลัยแม่ฟ้าหลวง', frequency: '95.0 MHz', espId: 'ESP-RADIO-04', enabled: true }
  ];

  // Pre-recorded audio files on ESP32
  const audioFiles = [
    { id: 1, name: 'เตือนภัยน้ำท่วม - ระดับวิกฤต', file: '001_critical.mp3', level: 'critical' },
    { id: 2, name: 'เตือนภัยน้ำท่วม - ระดับเตือน', file: '002_warning.mp3', level: 'warning' },
    { id: 3, name: 'เฝ้าระวังสถานการณ์น้ำ', file: '003_watch.mp3', level: 'watch' },
    { id: 4, name: 'สถานการณ์กลับสู่ปกติ', file: '004_normal.mp3', level: 'normal' },
    { id: 5, name: 'ทดสอบระบบกระจายเสียง', file: '005_test.mp3', level: 'test' }
  ];

  const [selectedStations, setSelectedStations] = useState(
    stations.filter(s => s.enabled).map(s => s.id)
  );
  const [selectedAudio, setSelectedAudio] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedStations.length === 0) {
      toast.error('กรุณาเลือกสถานีอย่างน้อย 1 แห่ง');
      return;
    }
    const audio = audioFiles.find(a => a.id === selectedAudio);
    onSend({ stations: selectedStations, audioFile: audio });
  };

  const getLevelColor = (level) => {
    switch(level) {
      case 'critical': return 'bg-red-100 text-red-700';
      case 'warning': return 'bg-orange-100 text-orange-700';
      case 'watch': return 'bg-yellow-100 text-yellow-700';
      case 'normal': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-gray-200 bg-orange-50 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Radio className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-semibold text-gray-800">ประกาศวิทยุ</h2>
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-orange-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Select Audio File */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">เลือกไฟล์เสียงประกาศ</label>
            <div className="space-y-2">
              {audioFiles.map((audio) => (
                <label 
                  key={audio.id} 
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
                    selectedAudio === audio.id ? 'border-orange-400 bg-orange-50' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="audioFile"
                    checked={selectedAudio === audio.id}
                    onChange={() => setSelectedAudio(audio.id)}
                    className="w-4 h-4 text-orange-500"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{audio.name}</p>
                    <p className="text-xs text-gray-400">{audio.file}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${getLevelColor(audio.level)}`}>
                    {audio.level}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Select Stations */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">เลือกสถานีส่งสัญญาณ</label>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {stations.map((station) => (
                <label key={station.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedStations.includes(station.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedStations([...selectedStations, station.id]);
                        } else {
                          setSelectedStations(selectedStations.filter(id => id !== station.id));
                        }
                      }}
                      className="w-4 h-4 text-orange-500"
                    />
                    <div>
                      <p className="font-medium text-sm">{station.name}</p>
                      <p className="text-xs text-gray-500">FM {station.frequency} • {station.espId}</p>
                    </div>
                  </div>
                  <span className="text-xs text-green-600">● Online</span>
                </label>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * ระบบจะส่งคำสั่งไปยัง ESP32 เพื่อเล่นไฟล์เสียง → ส่งผ่านคลื่น FM
          </p>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
              ยกเลิก
            </button>
            <button type="submit" className="flex-1 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center justify-center gap-2">
              <Radio className="w-4 h-4" />
              ส่ง ({selectedStations.length} สถานี)
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// View Alert Modal
const ViewAlertModal = ({ alert, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`p-6 border-b rounded-t-2xl ${
          alert.type === 'critical' ? 'bg-red-50' :
          alert.type === 'warning' ? 'bg-orange-50' :
          'bg-blue-50'
        }`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">👁️ READ - ดูรายละเอียด</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <h3 className="text-lg font-bold text-gray-800">{alert.title}</h3>
          <p className="text-gray-600">{alert.message}</p>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">ตำแหน่ง</p>
              <p className="font-medium">{alert.location}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">ระดับน้ำ</p>
              <p className="font-medium">{alert.waterLevel}%</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">อุปกรณ์</p>
              <p className="font-medium">{alert.deviceId}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">เวลา</p>
              <p className="font-medium">{new Date(alert.createdAt).toLocaleString('th-TH')}</p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100">
          <button onClick={onClose} className="w-full py-3 bg-gray-100 rounded-xl hover:bg-gray-200">
            ปิด
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AlertsPage;
