import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, RefreshCw, Plus, Edit2, Trash2, X, Save, ArrowRight, 
  Cpu, Thermometer, Droplets, Activity
} from 'lucide-react';
import toast from 'react-hot-toast';
import { mapApi } from '../services/api';

const MapPage = () => {
  const [loading, setLoading] = useState(true);
  const [markers, setMarkers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  
  // Mock ESP List (In real app, fetch from devicesApi)
  const [availableDevices, setAvailableDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);

  const [form, setForm] = useState({
    name: '', location: '', lat: '', lng: '', nextStation: '', timeToNext: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Mock data for initial render
      const mockMarkers = [
        { id: 'ESP-1', name: 'สะพานน้ำกก', position: { lat: 19.9192, lng: 99.8058 }, waterLevel: 18, temperature: 27.5, flowSpeed: 0.8, status: 'very_low', nextStation: null, timeToNext: null },
        { id: 'ESP-2', name: 'ห้าแยกพ่อขุน', position: { lat: 19.9100, lng: 99.8267 }, waterLevel: 35, temperature: 28.2, flowSpeed: 0.6, status: 'low', nextStation: 'ESP-1', timeToNext: '7 ชม.' },
        { id: 'ESP-3', name: 'ม.ราชภัฏ', position: { lat: 19.9846, lng: 99.8485 }, waterLevel: 65, temperature: 26.8, flowSpeed: 1.5, status: 'moderate', nextStation: 'ESP-2', timeToNext: '5 ชม.' },
        { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', position: { lat: 20.0581, lng: 99.8957 }, waterLevel: 92, temperature: 25.5, flowSpeed: 2.5, status: 'very_high', nextStation: 'ESP-3', timeToNext: '3 ชม.' },
      ];
      
      const mockDevices = [
        { id: 'ESP-1', name: 'สะพานน้ำกก', waterLevel: 18, temperature: 27.5, flowSpeed: 0.8, status: 'very_low' },
        { id: 'ESP-2', name: 'ห้าแยกพ่อขุน', waterLevel: 35, temperature: 28.2, flowSpeed: 0.6, status: 'low' },
        { id: 'ESP-3', name: 'ม.ราชภัฏ', waterLevel: 65, temperature: 26.8, flowSpeed: 1.5, status: 'moderate' },
        { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', waterLevel: 92, temperature: 25.5, flowSpeed: 2.5, status: 'very_high' },
        { id: 'ESP-NEW', name: 'อุปกรณ์ใหม่', waterLevel: 0, temperature: 0, flowSpeed: 0, status: 'offline' }
      ];

      setMarkers(mockMarkers);
      setAvailableDevices(mockDevices);
      
      // In real implementation:
      // const res = await mapApi.getAll();
      // setMarkers(res.data.markers);
    } catch (error) {
      toast.error('โหลดข้อมูลล้มเหลว');
    }
    setLoading(false);
  };

  const handleDeviceSelect = (deviceId) => {
    const device = availableDevices.find(d => d.id === deviceId);
    if (device) {
      setSelectedDevice(device);
      setForm(prev => ({ ...prev, name: device.name }));
    } else {
      setSelectedDevice(null);
    }
  };

  const handleAdd = () => {
    setEditing(null);
    setSelectedDevice(null);
    setForm({ name: '', location: '', lat: '', lng: '', nextStation: '', timeToNext: '' });
    setShowModal(true);
  };

  const handleEdit = (marker) => {
    setEditing(marker);
    const device = availableDevices.find(d => d.id === marker.id) || {
      id: marker.id, name: marker.name, status: marker.status, 
      waterLevel: marker.waterLevel || 0, temperature: marker.temperature || 0
    };
    setSelectedDevice(device);
    setForm({
      name: marker.name, location: marker.location || '', 
      lat: marker.position?.lat || '', lng: marker.position?.lng || '', 
      nextStation: marker.nextStation || '', timeToNext: marker.timeToNext || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (marker) => {
    if (!window.confirm(`ลบ "${marker.name}" ใช่ไหม?`)) return;
    try {
      // await mapApi.deleteMarker(marker.id);
      setMarkers(markers.filter(m => m.id !== marker.id));
      toast.success('ลบสำเร็จ');
    } catch (error) {
      toast.error('ลบไม่สำเร็จ');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDevice || !form.lat || !form.lng) {
      toast.error('กรุณาเลือกอุปกรณ์และกำหนดพิกัด'); return;
    }
    
    // Logic to save (simulate api call)
    const newMarker = {
      id: selectedDevice.id, 
      name: form.name || selectedDevice.name, 
      location: form.location || form.name,
      position: { lat: parseFloat(form.lat), lng: parseFloat(form.lng) },
      waterLevel: selectedDevice.waterLevel || 0,
      temperature: selectedDevice.temperature || 0,
      flowSpeed: selectedDevice.flowSpeed || 0,
      status: selectedDevice.status || 'offline',
      nextStation: form.nextStation || null, 
      timeToNext: form.timeToNext || null
    };

    if (editing) {
      setMarkers(markers.map(m => m.id === editing.id ? newMarker : m));
      toast.success('แก้ไขสำเร็จ');
    } else {
      setMarkers([...markers, newMarker]);
      toast.success('เพิ่มสำเร็จ');
    }
    setShowModal(false);
  };

  const getStatusColor = (status) => {
    const colors = { very_low: '#3B82F6', low: '#22C55E', moderate: '#F59E0B', high: '#F97316', very_high: '#EF4444', offline: '#9CA3AF' };
    return colors[status] || '#6B7280';
  };

  const getStatusLabel = (status) => {
    const labels = { very_low: 'ปลอดภัย', low: 'เสี่ยงต่ำ', moderate: 'เฝ้าระวัง', high: 'สูง', very_high: 'วิกฤต', offline: 'ออฟไลน์' };
    return labels[status] || '-';
  };

  if (loading) return <div className="flex items-center justify-center h-96"><RefreshCw className="w-8 h-8 text-blue-500 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🗺️ จัดการแผนที่</h1>
          <p className="text-gray-500">จัดการจุดติดตั้งอุปกรณ์ ESP และตำแหน่งบนแผนที่</p>
        </div>
        <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
          <Plus className="w-4 h-4" />เพิ่มจุดติดตั้ง
        </button>
      </div>

      {/* Flow Direction */}
      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <p className="text-sm text-gray-500 mb-3">🌊 ทิศทางน้ำ: ต้นน้ำ → ปลายน้ำ</p>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {markers.slice().reverse().map((m, idx) => (
            <div key={m.id} className="flex items-center">
              <div className="px-3 py-2 rounded-lg text-white text-sm font-medium flex items-center gap-2" style={{ backgroundColor: getStatusColor(m.status) }}>
                <span>{m.id}</span>
                <span className="text-xs opacity-80">{m.waterLevel}%</span>
              </div>
              {idx < markers.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400 mx-1" />}
            </div>
          ))}
        </div>
      </div>

      {/* Markers Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-800">จุดติดตั้ง ({markers.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">อุปกรณ์</th>
                <th className="px-4 py-3 text-left">ที่ตั้ง</th>
                <th className="px-4 py-3 text-center">ระดับน้ำ</th>
                <th className="px-4 py-3 text-center">สถานะ</th>
                <th className="px-4 py-3 text-center">เซ็นเซอร์</th>
                <th className="px-4 py-3 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {markers.map((marker) => (
                <tr key={marker.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-blue-500" />
                      <span className="font-bold text-blue-600">{marker.id}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{marker.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{marker.position.lat.toFixed(4)}, {marker.position.lng.toFixed(4)}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-xl font-bold" style={{ color: getStatusColor(marker.status) }}>{marker.waterLevel}%</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 rounded-full text-xs text-white" style={{ backgroundColor: getStatusColor(marker.status) }}>
                      {getStatusLabel(marker.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-gray-600">
                    <span>{marker.temperature}°C</span> • <span>{marker.flowSpeed}m/s</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => handleEdit(marker)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(marker)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">{editing ? '✏️ แก้ไข' : '➕ เพิ่มจุดติดตั้ง'}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Select ESP */}
                <div>
                  <label className="text-sm font-medium text-gray-700">เลือกอุปกรณ์ ESP *</label>
                  <select value={selectedDevice?.id || ''} onChange={(e) => handleDeviceSelect(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl mt-1">
                    <option value="">-- เลือก --</option>
                    {availableDevices.map(d => (
                      <option key={d.id} value={d.id}>{d.id} - {d.name} ({d.status === 'offline' ? '🔴' : '🟢'})</option>
                    ))}
                  </select>
                </div>

                {/* Sensor Data */}
                {selectedDevice && (
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 mb-2">📊 ข้อมูลเซ็นเซอร์</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-white p-2 rounded-lg">
                        <Droplets className="w-4 h-4 mx-auto text-blue-500" />
                        <p className="text-lg font-bold" style={{ color: getStatusColor(selectedDevice.status) }}>{selectedDevice.waterLevel}%</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <Thermometer className="w-4 h-4 mx-auto text-orange-500" />
                        <p className="text-lg font-bold text-gray-800">{selectedDevice.temperature}°C</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <Activity className="w-4 h-4 mx-auto text-purple-500" />
                        <p className="text-lg font-bold text-gray-800">{selectedDevice.flowSpeed} m/s</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Location */}
                <div>
                  <label className="text-sm font-medium text-gray-700">ชื่อสถานที่</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="สะพานน้ำกก" className="w-full px-3 py-2 border rounded-xl mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Latitude *</label>
                      <input type="number" step="0.0001" value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })}
                        placeholder="19.9192" className="w-full px-3 py-2 border rounded-xl mt-1 font-mono" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Longitude *</label>
                      <input type="number" step="0.0001" value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })}
                        placeholder="99.8058" className="w-full px-3 py-2 border rounded-xl mt-1 font-mono" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700">สถานีถัดไป</label>
                    <input type="text" value={form.nextStation} onChange={(e) => setForm({ ...form, nextStation: e.target.value })}
                      placeholder="ESP-1" className="w-full px-3 py-2 border rounded-xl mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">เวลาถึง</label>
                    <input type="text" value={form.timeToNext} onChange={(e) => setForm({ ...form, timeToNext: e.target.value })}
                      placeholder="3 ชม." className="w-full px-3 py-2 border rounded-xl mt-1" />
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border rounded-xl hover:bg-gray-50">ยกเลิก</button>
                  <button type="submit" disabled={!selectedDevice}
                    className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 flex items-center justify-center gap-2 disabled:opacity-50">
                    <Save className="w-4 h-4" />{editing ? 'บันทึก' : 'เพิ่ม'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default MapPage;
