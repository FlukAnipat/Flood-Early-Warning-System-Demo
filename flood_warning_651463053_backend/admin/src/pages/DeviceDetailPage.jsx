import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  Radio,
  MapPin,
  Thermometer,
  Droplets,
  Cloud,
  Activity,
  Clock,
  Settings,
  RefreshCw
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { devicesApi } from '../services/api';
import toast from 'react-hot-toast';

const DeviceDetailPage = () => {
  const { id } = useParams();
  const [device, setDevice] = useState(null);
  const [readings, setReadings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDevice();
    fetchReadings();
  }, [id]);

  const fetchDevice = async () => {
    try {
      const response = await devicesApi.getById(id);
      setDevice(response.data.data);
    } catch (error) {
      toast.error('ไม่สามารถโหลดข้อมูลอุปกรณ์ได้');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchReadings = async () => {
    try {
      const response = await devicesApi.getReadings(id, 24);
      setReadings(response.data.data.readings || []);
    } catch (error) {
      console.error('Failed to fetch readings:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (!device) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">ไม่พบอุปกรณ์</p>
        <Link to="/devices" className="text-primary-600 mt-4 inline-block">
          ← กลับไปหน้ารายการ
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const styles = {
      normal: 'bg-green-100 text-green-700 border-green-200',
      warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      critical: 'bg-red-100 text-red-700 border-red-200'
    };
    const labels = {
      normal: '🟢 ปกติ',
      warning: '🟡 เฝ้าระวัง',
      critical: '🔴 วิกฤต'
    };
    return (
      <span className={`px-4 py-2 rounded-lg border text-sm font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const chartData = readings.map((r, index) => ({
    time: new Date(r.timestamp).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
    waterLevel: r.waterLevel,
    temperature: r.temperature
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/devices"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{device.name}</h1>
          <p className="text-gray-500">{device.id}</p>
        </div>
        {getStatusBadge(device.status)}
      </div>

      {/* Current Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ระดับน้ำ</p>
              <p className="text-2xl font-bold text-gray-800">{device.currentReading?.waterLevel || 0}%</p>
            </div>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all ${
                (device.currentReading?.waterLevel || 0) >= 85 ? 'bg-red-500' :
                (device.currentReading?.waterLevel || 0) >= 70 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${device.currentReading?.waterLevel || 0}%` }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">อุณหภูมิ</p>
              <p className="text-2xl font-bold text-gray-800">{device.currentReading?.temperature?.toFixed(1) || 0}°C</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center">
              <Activity className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ความชื้น</p>
              <p className="text-2xl font-bold text-gray-800">{device.currentReading?.humidity?.toFixed(0) || 0}%</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Cloud className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">ปริมาณฝน</p>
              <p className="text-2xl font-bold text-gray-800">{device.currentReading?.rainfall?.toFixed(1) || 0} mm</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">ประวัติระดับน้ำ 24 ชั่วโมง</h3>
          <button
            onClick={fetchReadings}
            className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
            รีเฟรช
          </button>
        </div>
        
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 12 }} />
              <YAxis 
                yAxisId="left"
                domain={[0, 100]} 
                tick={{ fontSize: 12 }}
                label={{ value: 'ระดับน้ำ (%)', angle: -90, position: 'insideLeft' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                domain={[20, 40]} 
                tick={{ fontSize: 12 }}
                label={{ value: 'อุณหภูมิ (°C)', angle: 90, position: 'insideRight' }}
              />
              <Tooltip />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="waterLevel" 
                name="ระดับน้ำ" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={false}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="temperature" 
                name="อุณหภูมิ" 
                stroke="#f59e0b" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-500">
            ไม่มีข้อมูล
          </div>
        )}
      </motion.div>

      {/* Device Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">ข้อมูลอุปกรณ์</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Radio className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">รหัสอุปกรณ์</p>
                <p className="font-medium text-gray-800">{device.id}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">ตำแหน่ง</p>
                <p className="font-medium text-gray-800">{device.location}</p>
                <p className="text-sm text-gray-500">{device.lat}, {device.lng}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">วันที่ติดตั้ง</p>
                <p className="font-medium text-gray-800">
                  {new Date(device.installDate).toLocaleDateString('th-TH', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">บำรุงรักษาล่าสุด</p>
                <p className="font-medium text-gray-800">
                  {device.lastMaintenance 
                    ? new Date(device.lastMaintenance).toLocaleDateString('th-TH')
                    : 'ไม่ระบุ'
                  }
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">คุณภาพน้ำ</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">สี</span>
              <span className="font-medium text-gray-800">{device.waterQuality?.color || '-'}</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">ความขุ่น</span>
              <span className="font-medium text-gray-800">{device.waterQuality?.turbidity || '-'}</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">ค่า pH</span>
              <span className="font-medium text-gray-800">{device.waterQuality?.phLevel || '-'}</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">ออกซิเจนละลาย</span>
              <span className="font-medium text-gray-800">{device.waterQuality?.dissolvedOxygen || '-'} mg/L</span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">ระดับความปลอดภัย</span>
              <span className={`font-medium ${
                device.waterQuality?.safetyLevel?.includes('อันตราย') ? 'text-red-600' : 'text-green-600'
              }`}>
                {device.waterQuality?.safetyLevel || '-'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DeviceDetailPage;
