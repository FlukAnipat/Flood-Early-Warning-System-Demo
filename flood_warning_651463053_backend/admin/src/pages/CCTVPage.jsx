import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, RefreshCw, Plus, Edit2, Trash2, X, Save, Wifi, WifiOff, MapPin, Link2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cctvApi } from '../services/api';

// Mock CCTV Cameras
const MOCK_CAMERAS = [
  { 
    id: 'CCTV-001', name: 'กล้องสะพานน้ำกก', location: 'สะพานน้ำกก',
    ipAddress: '192.168.1.101', port: '554', 
    username: 'admin', password: '••••••',
    linkedDeviceId: 'ESP-1', status: 'online'
  },
  { 
    id: 'CCTV-002', name: 'กล้องห้าแยกพ่อขุน', location: 'ห้าแยกพ่อขุนเม็งราย',
    ipAddress: '192.168.1.102', port: '554', 
    username: 'admin', password: '••••••',
    linkedDeviceId: 'ESP-2', status: 'online'
  },
  { 
    id: 'CCTV-003', name: 'กล้อง ม.ราชภัฏ', location: 'มหาวิทยาลัยราชภัฏเชียงราย',
    ipAddress: '192.168.1.103', port: '554', 
    username: 'admin', password: '••••••',
    linkedDeviceId: 'ESP-3', status: 'offline'
  },
  { 
    id: 'CCTV-004', name: 'กล้อง ม.แม่ฟ้าหลวง', location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
    ipAddress: '192.168.1.104', port: '554', 
    username: 'admin', password: '••••••',
    linkedDeviceId: 'ESP-4', status: 'online'
  },
];

// Available ESP devices for linking
const ESP_DEVICES = ['ESP-1', 'ESP-2', 'ESP-3', 'ESP-4', 'ESP-5'];

const CCTVPage = () => {
  const [loading, setLoading] = useState(true);
  const [cameras, setCameras] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  
  const [form, setForm] = useState({
    id: '', name: '', location: '',
    ipAddress: '', port: '554',
    username: 'admin', password: '',
    linkedDeviceId: '', status: 'offline'
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await cctvApi.getAll();
      setCameras(response.data.data || []);
    } catch {
      setCameras(MOCK_CAMERAS);
    }
    setLoading(false);
  };

  const handleAdd = () => {
    setEditing(null);
    setForm({
      id: `CCTV-00${cameras.length + 1}`, name: '', location: '',
      ipAddress: '192.168.1.', port: '554',
      username: 'admin', password: '',
      linkedDeviceId: '', status: 'offline'
    });
    setShowModal(true);
  };

  const handleEdit = (camera) => {
    setEditing(camera);
    setForm({ ...camera, password: '' }); // Don't show password
    setShowModal(true);
  };

  const handleDelete = (camera) => {
    if (!window.confirm(`ลบ "${camera.name}" ใช่ไหม?`)) return;
    setCameras(cameras.filter(c => c.id !== camera.id));
    toast.success('ลบสำเร็จ');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id || !form.name || !form.ipAddress) {
      toast.error('กรุณากรอกข้อมูลให้ครบ'); return;
    }
    
    const newCamera = { 
      ...form, 
      password: form.password || '••••••',
      status: form.ipAddress ? 'online' : 'offline' 
    };
    
    if (editing) {
      setCameras(cameras.map(c => c.id === editing.id ? newCamera : c));
      toast.success('แก้ไขสำเร็จ');
    } else {
      setCameras([...cameras, newCamera]);
      toast.success('เพิ่มสำเร็จ');
    }
    setShowModal(false);
  };

  if (loading) return <div className="flex items-center justify-center h-96"><RefreshCw className="w-8 h-8 text-blue-500 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📹 จัดการกล้อง CCTV</h1>
          <p className="text-gray-500">เพิ่ม / ลบ / แก้ไข กล้องวงจรปิด (AI ยังวิเคราะห์ไม่ได้ - รอเชื่อมต่อภาพ)</p>
        </div>
        <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          <Plus className="w-4 h-4" />เพิ่มกล้อง
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Camera className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{cameras.length}</p>
            <p className="text-sm text-gray-500">กล้องทั้งหมด</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Wifi className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">{cameras.filter(c => c.status === 'online').length}</p>
            <p className="text-sm text-gray-500">ออนไลน์</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border flex items-center gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <WifiOff className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-red-600">{cameras.filter(c => c.status === 'offline').length}</p>
            <p className="text-sm text-gray-500">ออฟไลน์</p>
          </div>
        </div>
      </div>

      {/* Camera List */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex items-center gap-2">
          <Camera className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-800">รายการกล้อง ({cameras.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-sm text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">ชื่อ / ที่ตั้ง</th>
                <th className="px-4 py-3 text-center">IP Address</th>
                <th className="px-4 py-3 text-center">เชื่อมต่อ ESP</th>
                <th className="px-4 py-3 text-center">สถานะ</th>
                <th className="px-4 py-3 text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {cameras.map((camera) => (
                <tr key={camera.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold text-blue-600">{camera.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${camera.status === 'online' ? 'bg-green-100' : 'bg-red-100'}`}>
                        <Camera className={`w-5 h-5 ${camera.status === 'online' ? 'text-green-600' : 'text-red-600'}`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{camera.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{camera.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono text-sm text-gray-600">{camera.ipAddress}:{camera.port}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {camera.linkedDeviceId ? (
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium flex items-center justify-center gap-1">
                        <Link2 className="w-3 h-3" />{camera.linkedDeviceId}
                      </span>
                    ) : <span className="text-gray-400">-</span>}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      camera.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {camera.status === 'online' ? '🟢 ออนไลน์' : '🔴 ออฟไลน์'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-1">
                      <button onClick={() => handleEdit(camera)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(camera)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} 
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">{editing ? '✏️ แก้ไขกล้อง' : '➕ เพิ่มกล้อง'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Basic Info */}
              <div className="bg-blue-50 p-4 rounded-xl space-y-3">
                <p className="text-sm font-semibold text-blue-800">📹 ข้อมูลกล้อง</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-600">ID *</label>
                    <input type="text" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} disabled={!!editing}
                      placeholder="CCTV-001" className="w-full px-3 py-2 border rounded-lg disabled:bg-gray-100 font-mono" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600">ชื่อ *</label>
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="กล้องสะพานน้ำกก" className="w-full px-3 py-2 border rounded-lg" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600">ที่ตั้ง</label>
                  <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="สะพานน้ำกก เชียงราย" className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>

              {/* Connection */}
              <div className="bg-green-50 p-4 rounded-xl space-y-3">
                <p className="text-sm font-semibold text-green-800">🌐 การเชื่อมต่อ</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-xs text-gray-600">IP Address *</label>
                    <input type="text" value={form.ipAddress} onChange={(e) => setForm({ ...form, ipAddress: e.target.value })}
                      placeholder="192.168.1.101" className="w-full px-3 py-2 border rounded-lg font-mono" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600">Port</label>
                    <input type="text" value={form.port} onChange={(e) => setForm({ ...form, port: e.target.value })}
                      placeholder="554" className="w-full px-3 py-2 border rounded-lg font-mono" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-gray-600">Username</label>
                    <input type="text" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })}
                      placeholder="admin" className="w-full px-3 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600">Password</label>
                    <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder={editing ? '(ไม่เปลี่ยน)' : '••••••'} className="w-full px-3 py-2 border rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Link to ESP */}
              <div className="bg-purple-50 p-4 rounded-xl">
                <p className="text-sm font-semibold text-purple-800 mb-2">🔗 เชื่อมต่อกับ ESP</p>
                <select value={form.linkedDeviceId} onChange={(e) => setForm({ ...form, linkedDeviceId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg">
                  <option value="">-- ไม่เชื่อมต่อ --</option>
                  {ESP_DEVICES.map(esp => <option key={esp} value={esp}>{esp}</option>)}
                </select>
                <p className="text-xs text-purple-600 mt-1">เชื่อมต่อกับเซ็นเซอร์เพื่อแสดงข้อมูลร่วมกัน</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border rounded-xl hover:bg-gray-50">ยกเลิก</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2">
                  <Save className="w-4 h-4" />{editing ? 'บันทึก' : 'เพิ่ม'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CCTVPage;
