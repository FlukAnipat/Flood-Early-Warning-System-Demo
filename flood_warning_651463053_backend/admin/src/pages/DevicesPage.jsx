import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Search, Plus, RefreshCw, MapPin, Thermometer, Droplets, 
  Activity, Power, PowerOff, RotateCcw, Settings2, Wrench, Trash2,
  Edit, Eye, ChevronDown, Filter, Download, BarChart3, AlertTriangle,
  CheckCircle, XCircle, MoreVertical, X, Check, Sliders
} from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../components/Pagination';

const DevicesPage = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingDevice, setEditingDevice] = useState(null);
  const [viewDevice, setViewDevice] = useState(null);
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    setLoading(true);
    try {
      // Mock data
      const mockDevices = [
        {
          id: 'ESP-1',
          name: 'สะพานน้ำกก',
          location: 'เชียงราย',
          lat: 19.9192,
          lng: 99.8058,
          isActive: true,
          status: 'normal',
          installDate: '2024-01-15',
          lastMaintenance: '2025-12-01',
          currentReading: { waterLevel: 18, temperature: 29, humidity: 78 }
        },
        {
          id: 'ESP-2',
          name: 'ห้าแยกพ่อขุนเม็งราย',
          location: 'เชียงราย',
          lat: 19.9070,
          lng: 99.8325,
          isActive: true,
          status: 'normal',
          installDate: '2024-01-20',
          lastMaintenance: '2025-11-15',
          currentReading: { waterLevel: 25, temperature: 28, humidity: 82 }
        },
        {
          id: 'ESP-3',
          name: 'มหาวิทยาลัยราชภัฏเชียงราย',
          location: 'เชียงราย',
          lat: 19.9500,
          lng: 99.8500,
          isActive: true,
          status: 'warning',
          installDate: '2024-02-01',
          lastMaintenance: '2025-10-20',
          currentReading: { waterLevel: 75, temperature: 30, humidity: 75 }
        },
        {
          id: 'ESP-4',
          name: 'มหาวิทยาลัยแม่ฟ้าหลวง',
          location: 'เชียงราย',
          lat: 19.9250,
          lng: 99.8750,
          isActive: true,
          status: 'critical',
          installDate: '2024-02-15',
          lastMaintenance: '2025-09-10',
          currentReading: { waterLevel: 92, temperature: 31, humidity: 80 }
        },
        {
          id: 'ESP-5',
          name: 'บ้านดู่',
          location: 'เชียงราย',
          lat: 19.8800,
          lng: 99.7900,
          isActive: false,
          status: 'normal',
          installDate: '2024-03-01',
          lastMaintenance: '2025-08-15',
          currentReading: { waterLevel: 30, temperature: 27, humidity: 70 }
        }
      ];
      setDevices(mockDevices);
    } catch (error) {
      toast.error('ไม่สามารถโหลดข้อมูลอุปกรณ์ได้');
    }
    setLoading(false);
  };

  // Filter devices
  const filteredDevices = devices.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       d.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || d.status === statusFilter;
    const matchActive = activeFilter === 'all' || 
                       (activeFilter === 'active' && d.isActive) ||
                       (activeFilter === 'inactive' && !d.isActive);
    return matchSearch && matchStatus && matchActive;
  });

  // Pagination
  const totalPages = Math.ceil(filteredDevices.length / itemsPerPage);
  const paginatedDevices = filteredDevices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const stats = {
    total: devices.length,
    active: devices.filter(d => d.isActive).length,
    normal: devices.filter(d => d.status === 'normal').length,
    warning: devices.filter(d => d.status === 'warning').length,
    critical: devices.filter(d => d.status === 'critical').length
  };

  // Actions
  const handleToggleDevice = (id) => {
    setDevices(devices.map(d => d.id === id ? { ...d, isActive: !d.isActive } : d));
    const device = devices.find(d => d.id === id);
    toast.success(device?.isActive ? 'ปิดอุปกรณ์แล้ว' : 'เปิดอุปกรณ์แล้ว');
  };

  const handleRestartDevice = (id) => {
    toast.success('กำลังรีสตาร์ทอุปกรณ์...');
  };

  const handleDeleteDevice = (id) => {
    if (window.confirm('ยืนยันการลบอุปกรณ์นี้?')) {
      setDevices(devices.filter(d => d.id !== id));
      toast.success('ลบอุปกรณ์เรียบร้อย');
    }
  };

  const handleBulkAction = (action) => {
    if (selectedDevices.length === 0) {
      toast.error('กรุณาเลือกอุปกรณ์ก่อน');
      return;
    }
    
    switch(action) {
      case 'activate':
        setDevices(devices.map(d => selectedDevices.includes(d.id) ? { ...d, isActive: true } : d));
        toast.success(`เปิดอุปกรณ์ ${selectedDevices.length} เครื่อง`);
        break;
      case 'deactivate':
        setDevices(devices.map(d => selectedDevices.includes(d.id) ? { ...d, isActive: false } : d));
        toast.success(`ปิดอุปกรณ์ ${selectedDevices.length} เครื่อง`);
        break;
      case 'restart':
        toast.success(`รีสตาร์ทอุปกรณ์ ${selectedDevices.length} เครื่อง`);
        break;
    }
    setSelectedDevices([]);
  };

  const toggleSelectDevice = (id) => {
    if (selectedDevices.includes(id)) {
      setSelectedDevices(selectedDevices.filter(d => d !== id));
    } else {
      setSelectedDevices([...selectedDevices, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedDevices.length === filteredDevices.length) {
      setSelectedDevices([]);
    } else {
      setSelectedDevices(filteredDevices.map(d => d.id));
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'warning': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'critical': return 'วิกฤต';
      case 'warning': return 'เตือน';
      default: return 'ปกติ';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🔧 จัดการอุปกรณ์ IoT</h1>
          <p className="text-gray-500">CRUD REST API - สร้าง/ดู/แก้ไข/ลบ/ควบคุมอุปกรณ์ทั้งหมด</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setEditingDevice(null); setShowModal(true); }}
            className="flex items-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl hover:opacity-90 transition-all"
          >
            <Plus className="w-5 h-5" />
            เพิ่มอุปกรณ์
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Cpu className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ทั้งหมด</p>
              <p className="text-xl font-bold text-gray-800">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Power className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ใช้งาน</p>
              <p className="text-xl font-bold text-green-600">{stats.active}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ปกติ</p>
              <p className="text-xl font-bold text-emerald-600">{stats.normal}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-orange-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">เตือน</p>
              <p className="text-xl font-bold text-orange-600">{stats.warning}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-red-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">วิกฤต</p>
              <p className="text-xl font-bold text-red-600">{stats.critical}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Actions Bar */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาอุปกรณ์..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">สถานะทั้งหมด</option>
              <option value="normal">ปกติ</option>
              <option value="warning">เตือน</option>
              <option value="critical">วิกฤต</option>
            </select>

            {/* Active Filter */}
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">การใช้งานทั้งหมด</option>
              <option value="active">เปิดใช้งาน</option>
              <option value="inactive">ปิดใช้งาน</option>
            </select>

            <button onClick={fetchDevices} className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl">
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          {/* Bulk Actions */}
          {selectedDevices.length > 0 && (
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl">
              <span className="text-sm text-blue-700 font-medium">เลือก {selectedDevices.length} เครื่อง</span>
              <button onClick={() => handleBulkAction('activate')} className="p-2 text-green-600 hover:bg-green-100 rounded-lg" title="เปิดทั้งหมด">
                <Power className="w-4 h-4" />
              </button>
              <button onClick={() => handleBulkAction('deactivate')} className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg" title="ปิดทั้งหมด">
                <PowerOff className="w-4 h-4" />
              </button>
              <button onClick={() => handleBulkAction('restart')} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg" title="รีสตาร์ททั้งหมด">
                <RotateCcw className="w-4 h-4" />
              </button>
              <button onClick={() => setSelectedDevices([])} className="p-2 text-red-600 hover:bg-red-100 rounded-lg" title="ยกเลิก">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Devices Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedDevices.length === filteredDevices.length && filteredDevices.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-primary-500 rounded"
                  />
                </th>
                <th className="text-left px-4 py-4 text-sm font-medium text-gray-500">อุปกรณ์</th>
                <th className="text-left px-4 py-4 text-sm font-medium text-gray-500">สถานะ</th>
                <th className="text-left px-4 py-4 text-sm font-medium text-gray-500">ระดับน้ำ</th>
                <th className="text-left px-4 py-4 text-sm font-medium text-gray-500">อุณหภูมิ</th>
                <th className="text-left px-4 py-4 text-sm font-medium text-gray-500">การใช้งาน</th>
                <th className="text-right px-4 py-4 text-sm font-medium text-gray-500">CRUD Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-4 py-12 text-center text-gray-500">
                    กำลังโหลด...
                  </td>
                </tr>
              ) : filteredDevices.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-4 py-12 text-center text-gray-500">
                    ไม่พบอุปกรณ์
                  </td>
                </tr>
              ) : (
                paginatedDevices.map((device) => (
                  <motion.tr
                    key={device.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`hover:bg-gray-50 ${!device.isActive ? 'opacity-60' : ''}`}
                  >
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedDevices.includes(device.id)}
                        onChange={() => toggleSelectDevice(device.id)}
                        className="w-4 h-4 text-primary-500 rounded"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${device.isActive ? 'bg-blue-100' : 'bg-gray-100'}`}>
                          <Cpu className={`w-5 h-5 ${device.isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{device.name}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {device.location} • {device.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(device.status)}`}>
                        {getStatusLabel(device.status)}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span className="font-medium">{device.currentReading?.waterLevel}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <span>{device.currentReading?.temperature}°C</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => handleToggleDevice(device.id)}
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                          device.isActive
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {device.isActive ? <Power className="w-3 h-3" /> : <PowerOff className="w-3 h-3" />}
                        {device.isActive ? 'เปิด' : 'ปิด'}
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1">
                        {/* READ */}
                        <button
                          onClick={() => setViewDevice(device)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                          title="ดูรายละเอียด (READ)"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {/* UPDATE */}
                        <button
                          onClick={() => { setEditingDevice(device); setShowModal(true); }}
                          className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-all"
                          title="แก้ไข (UPDATE)"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {/* CONTROL */}
                        <button
                          onClick={() => handleRestartDevice(device.id)}
                          className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg transition-all"
                          title="รีสตาร์ท"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        {/* DELETE */}
                        <button
                          onClick={() => handleDeleteDevice(device.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="ลบ (DELETE)"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredDevices.length}
        itemsPerPage={itemsPerPage}
      />

      {/* CRUD Legend */}
      <div className="bg-blue-50 rounded-xl p-4">
        <h3 className="font-medium text-blue-800 mb-2">การจัดการอุปกรณ์</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2"><Plus className="w-4 h-4 text-primary-500" /> <strong>CREATE</strong> - เพิ่มอุปกรณ์ใหม่</span>
          <span className="flex items-center gap-2"><Eye className="w-4 h-4 text-blue-500" /> <strong>READ</strong> - ดูรายละเอียด</span>
          <span className="flex items-center gap-2"><Edit className="w-4 h-4 text-green-500" /> <strong>UPDATE</strong> - แก้ไขข้อมูล</span>
          <span className="flex items-center gap-2"><Trash2 className="w-4 h-4 text-red-500" /> <strong>DELETE</strong> - ลบอุปกรณ์</span>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <DeviceModal
            device={editingDevice}
            onClose={() => { setShowModal(false); setEditingDevice(null); }}
            onSave={(data) => {
              if (editingDevice) {
                setDevices(devices.map(d => d.id === editingDevice.id ? { ...d, ...data } : d));
                toast.success('อัพเดทอุปกรณ์เรียบร้อย');
              } else {
                const newDevice = {
                  id: `ESP-${devices.length + 1}`,
                  ...data,
                  isActive: true,
                  status: 'normal',
                  installDate: new Date().toISOString().split('T')[0],
                  lastMaintenance: null,
                  currentReading: { waterLevel: 0, temperature: 25, humidity: 70 }
                };
                setDevices([...devices, newDevice]);
                toast.success('เพิ่มอุปกรณ์เรียบร้อย');
              }
              setShowModal(false);
              setEditingDevice(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* View Device Modal */}
      <AnimatePresence>
        {viewDevice && (
          <ViewDeviceModal
            device={viewDevice}
            onClose={() => setViewDevice(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Device Create/Edit Modal
const DeviceModal = ({ device, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: device?.name || '',
    deviceType: device?.deviceType || 'ESP32',
    macAddress: device?.macAddress || '',
    ipAddress: device?.ipAddress || '',
    wifiSsid: device?.wifiSsid || '',
    token: device?.token || '',
    location: device?.location || '',
    lat: device?.lat || '',
    lng: device?.lng || '',
    sensors: device?.sensors || ['water_level', 'temperature', 'humidity'],
    description: device?.description || ''
  });

  const sensorOptions = [
    { id: 'water_level', name: 'วัดระดับน้ำ (Ultrasonic)' },
    { id: 'temperature', name: 'วัดอุณหภูมิ (DHT22)' },
    { id: 'humidity', name: 'วัดความชื้น (DHT22)' },
    { id: 'rainfall', name: 'วัดปริมาณฝน (Rain Gauge)' }
  ];

  const handleSensorToggle = (sensorId) => {
    if (formData.sensors.includes(sensorId)) {
      setFormData({ ...formData, sensors: formData.sensors.filter(s => s !== sensorId) });
    } else {
      setFormData({ ...formData, sensors: [...formData.sensors, sensorId] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location) {
      toast.error('กรุณากรอกชื่อและตำแหน่ง');
      return;
    }
    onSave(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl w-full max-w-lg my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">
              {device ? 'แก้ไขอุปกรณ์' : 'เพิ่มอุปกรณ์ใหม่'}
            </h2>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-sm text-gray-700 mb-1">ชื่อจุดติดตั้ง *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                placeholder="เช่น สะพานน้ำกก"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">ประเภทบอร์ด</label>
              <select
                value={formData.deviceType}
                onChange={(e) => setFormData({ ...formData, deviceType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              >
                <option value="ESP32">ESP32</option>
                <option value="NodeMCU">NodeMCU (ESP8266)</option>
                <option value="ESP32-CAM">ESP32-CAM</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">ตำแหน่ง *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                placeholder="เชียงราย"
              />
            </div>
          </div>

          {/* Network Config */}
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs font-medium text-blue-700 mb-2">🌐 การเชื่อมต่อเครือข่าย</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">MAC Address</label>
                <input
                  type="text"
                  value={formData.macAddress}
                  onChange={(e) => setFormData({ ...formData, macAddress: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono"
                  placeholder="AA:BB:CC:DD:EE:FF"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">IP Address (Static)</label>
                <input
                  type="text"
                  value={formData.ipAddress}
                  onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono"
                  placeholder="192.168.1.x"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">WiFi SSID</label>
                <input
                  type="text"
                  value={formData.wifiSsid}
                  onChange={(e) => setFormData({ ...formData, wifiSsid: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  placeholder="ชื่อ WiFi"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">API Token</label>
                <input
                  type="text"
                  value={formData.token}
                  onChange={(e) => setFormData({ ...formData, token: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono"
                  placeholder="esp32-xxx"
                />
              </div>
            </div>
          </div>

          {/* GPS */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Latitude</label>
              <input
                type="text"
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                placeholder="19.9192"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Longitude</label>
              <input
                type="text"
                value={formData.lng}
                onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                placeholder="99.8058"
              />
            </div>
          </div>

          {/* Sensors */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">เซ็นเซอร์ที่ติดตั้ง</label>
            <div className="grid grid-cols-2 gap-2">
              {sensorOptions.map((sensor) => (
                <label
                  key={sensor.id}
                  className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer ${
                    formData.sensors.includes(sensor.id) 
                      ? 'bg-blue-50 border-blue-300' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.sensors.includes(sensor.id)}
                    onChange={() => handleSensorToggle(sensor.id)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-xs">{sensor.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">หมายเหตุ</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              placeholder="รายละเอียดเพิ่มเติม..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              {device ? 'บันทึก' : 'เพิ่มอุปกรณ์'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// View Device Modal
const ViewDeviceModal = ({ device, onClose }) => {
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
        className="bg-white rounded-2xl w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 bg-blue-50 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">👁️ READ - ดูรายละเอียด</h2>
                <p className="text-sm text-gray-500">{device.id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-blue-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">ชื่ออุปกรณ์</p>
              <p className="font-semibold text-gray-800">{device.name}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">ตำแหน่ง</p>
              <p className="font-semibold text-gray-800">{device.location}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">พิกัด</p>
              <p className="font-semibold text-gray-800">{device.lat}, {device.lng}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">สถานะ</p>
              <p className={`font-semibold ${
                device.status === 'critical' ? 'text-red-600' :
                device.status === 'warning' ? 'text-orange-600' : 'text-green-600'
              }`}>
                {device.status === 'critical' ? 'วิกฤต' : device.status === 'warning' ? 'เตือน' : 'ปกติ'}
              </p>
            </div>
          </div>

          {/* Current Reading */}
          <div>
            <h3 className="font-medium text-gray-700 mb-3">📊 ค่าเซ็นเซอร์ปัจจุบัน</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl text-center">
                <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{device.currentReading?.waterLevel}%</p>
                <p className="text-sm text-gray-500">ระดับน้ำ</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl text-center">
                <Thermometer className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-orange-600">{device.currentReading?.temperature}°C</p>
                <p className="text-sm text-gray-500">อุณหภูมิ</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-center">
                <Activity className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{device.currentReading?.humidity}%</p>
                <p className="text-sm text-gray-500">ความชื้น</p>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">วันติดตั้ง</p>
              <p className="font-semibold text-gray-800">{device.installDate}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">บำรุงรักษาล่าสุด</p>
              <p className="font-semibold text-gray-800">{device.lastMaintenance || '-'}</p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200"
          >
            ปิด
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DevicesPage;
