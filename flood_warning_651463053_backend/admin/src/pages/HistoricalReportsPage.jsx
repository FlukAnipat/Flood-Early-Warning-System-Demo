import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, Droplets, CloudRain, Calendar, Download, RefreshCw,
  TrendingUp, TrendingDown, Activity, ChevronDown, Filter,
  Thermometer, Wind, MapPin, Cpu
} from 'lucide-react';
import toast from 'react-hot-toast';

const HistoricalReportsPage = () => {
  const [loading, setLoading] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [devices, setDevices] = useState([]);
  const [chartData, setChartData] = useState({
    waterLevel: [],
    rainfall: [],
    temperature: [],
    humidity: []
  });
  const [summary, setSummary] = useState({
    avgWaterLevel: 0,
    maxWaterLevel: 0,
    totalRainfall: 0,
    avgTemperature: 0
  });

  const periods = [
    { id: '24hours', label: '24 ชั่วโมง', days: 1 },
    { id: '7days', label: '7 วัน', days: 7 },
    { id: '30days', label: '30 วัน', days: 30 }
  ];

  useEffect(() => {
    fetchDevices();
  }, []);

  useEffect(() => {
    fetchHistoricalData();
  }, [selectedDevice, selectedPeriod]);

  const fetchDevices = async () => {
    // Mock devices
    setDevices([
      { id: 'ESP-1', name: 'สะพานน้ำกก', ip: '192.168.1.101' },
      { id: 'ESP-2', name: 'ห้าแยกพ่อขุนเม็งราย', ip: '192.168.1.102' },
      { id: 'ESP-3', name: 'ม.ราชภัฏเชียงราย', ip: '192.168.1.103' },
      { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', ip: '192.168.1.104' }
    ]);
  };

  const fetchHistoricalData = async () => {
    setLoading(true);
    
    const period = periods.find(p => p.id === selectedPeriod);
    const days = period?.days || 7;
    const dataPoints = selectedPeriod === '24hours' ? 24 : days;
    
    // Generate mock historical data
    const waterLevelData = [];
    const rainfallData = [];
    const tempData = [];
    const humidityData = [];
    
    const now = new Date();
    
    for (let i = dataPoints - 1; i >= 0; i--) {
      const date = new Date(now);
      if (selectedPeriod === '24hours') {
        date.setHours(date.getHours() - i);
      } else {
        date.setDate(date.getDate() - i);
      }
      
      const baseLevel = selectedDevice === 'ESP-4' ? 85 : 
                        selectedDevice === 'ESP-3' ? 65 : 
                        selectedDevice === 'ESP-2' ? 35 : 25;
      
      waterLevelData.push({
        date: date.toISOString(),
        label: selectedPeriod === '24hours' 
          ? date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }),
        value: Math.max(0, Math.min(100, baseLevel + (Math.random() - 0.5) * 20))
      });
      
      rainfallData.push({
        date: date.toISOString(),
        label: selectedPeriod === '24hours'
          ? date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }),
        value: Math.random() * 50
      });
      
      tempData.push({
        date: date.toISOString(),
        label: selectedPeriod === '24hours'
          ? date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }),
        value: 25 + Math.random() * 10
      });
      
      humidityData.push({
        date: date.toISOString(),
        label: selectedPeriod === '24hours'
          ? date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }),
        value: 60 + Math.random() * 30
      });
    }
    
    setChartData({
      waterLevel: waterLevelData,
      rainfall: rainfallData,
      temperature: tempData,
      humidity: humidityData
    });
    
    // Calculate summary
    const avgWater = waterLevelData.reduce((a, b) => a + b.value, 0) / waterLevelData.length;
    const maxWater = Math.max(...waterLevelData.map(d => d.value));
    const totalRain = rainfallData.reduce((a, b) => a + b.value, 0);
    const avgTemp = tempData.reduce((a, b) => a + b.value, 0) / tempData.length;
    
    setSummary({
      avgWaterLevel: avgWater.toFixed(1),
      maxWaterLevel: maxWater.toFixed(1),
      totalRainfall: totalRain.toFixed(1),
      avgTemperature: avgTemp.toFixed(1)
    });
    
    setLoading(false);
  };

  const handleExport = (format) => {
    toast.success(`กำลังส่งออกข้อมูลเป็น ${format.toUpperCase()}...`);
    // In real app, this would generate and download the file
  };

  const getStatusColor = (value) => {
    if (value >= 85) return 'text-red-500';
    if (value >= 70) return 'text-orange-500';
    if (value >= 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  // Simple bar chart component
  const BarChartComponent = ({ data, color, maxValue = 100, unit = '%' }) => {
    const max = maxValue || Math.max(...data.map(d => d.value)) || 1;
    
    return (
      <div className="h-64 flex items-end gap-1 overflow-x-auto pb-8">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center min-w-[30px] flex-1 group">
            <div className="relative w-full flex justify-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.value / max) * 200}px` }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
                className={`w-full max-w-[40px] ${color} rounded-t-md relative cursor-pointer hover:opacity-80`}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                  {item.value.toFixed(1)}{unit}
                </div>
              </motion.div>
            </div>
            <span className="text-[10px] text-gray-500 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    );
  };

  // Line chart component
  const LineChartComponent = ({ data, color, maxValue }) => {
    const max = maxValue || Math.max(...data.map(d => d.value)) || 1;
    const height = 200;
    const width = Math.max(600, data.length * 40);
    
    const points = data.map((d, i) => ({
      x: (i / (data.length - 1)) * (width - 40) + 20,
      y: height - (d.value / max) * (height - 40) - 20
    }));
    
    const pathD = points.reduce((acc, p, i) => {
      return acc + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`);
    }, '');
    
    return (
      <div className="overflow-x-auto">
        <svg width={width} height={height + 40} className="min-w-full">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((pct) => (
            <g key={pct}>
              <line
                x1="20"
                y1={height - (pct / 100) * (height - 40) - 20}
                x2={width - 20}
                y2={height - (pct / 100) * (height - 40) - 20}
                stroke="#e5e7eb"
                strokeDasharray="4"
              />
              <text
                x="5"
                y={height - (pct / 100) * (height - 40) - 15}
                fontSize="10"
                fill="#9ca3af"
              >
                {((pct / 100) * max).toFixed(0)}
              </text>
            </g>
          ))}
          
          {/* Line path */}
          <motion.path
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
          
          {/* Data points */}
          {points.map((p, i) => (
            <g key={i} className="group cursor-pointer">
              <circle cx={p.x} cy={p.y} r="5" fill={color} />
              <circle cx={p.x} cy={p.y} r="8" fill={color} opacity="0" className="group-hover:opacity-30" />
              <text
                x={p.x}
                y={p.y - 12}
                fontSize="10"
                textAnchor="middle"
                fill="#374151"
                className="opacity-0 group-hover:opacity-100"
              >
                {data[i].value.toFixed(1)}
              </text>
            </g>
          ))}
          
          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={i}
              x={points[i]?.x || 0}
              y={height + 20}
              fontSize="9"
              textAnchor="middle"
              fill="#9ca3af"
              transform={`rotate(-45, ${points[i]?.x || 0}, ${height + 20})`}
            >
              {d.label}
            </text>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">ประวัติข้อมูลย้อนหลัง</h1>
          <p className="text-sm text-gray-500">ตรวจสอบข้อมูลระดับน้ำและปริมาณฝน</p>
        </div>
        
        <button
          onClick={fetchHistoricalData}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          รีเฟรช
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4">
        {/* Device Selector */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Cpu className="w-4 h-4 inline mr-1" />
            เลือกอุปกรณ์
          </label>
          <select
            value={selectedDevice}
            onChange={(e) => setSelectedDevice(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">ทุกอุปกรณ์ (ค่าเฉลี่ย)</option>
            {devices.map(device => (
              <option key={device.id} value={device.id}>
                {device.name} ({device.id})
              </option>
            ))}
          </select>
        </div>
        
        {/* Period Selector */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            ช่วงเวลา
          </label>
          <div className="flex gap-2">
            {periods.map(period => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                  selectedPeriod === period.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Droplets className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">ระดับน้ำเฉลี่ย</span>
          </div>
          <p className={`text-2xl font-bold ${getStatusColor(parseFloat(summary.avgWaterLevel))}`}>
            {summary.avgWaterLevel}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-sm text-gray-500">ระดับน้ำสูงสุด</span>
          </div>
          <p className={`text-2xl font-bold ${getStatusColor(parseFloat(summary.maxWaterLevel))}`}>
            {summary.maxWaterLevel}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-100 rounded-lg">
              <CloudRain className="w-5 h-5 text-cyan-600" />
            </div>
            <span className="text-sm text-gray-500">ปริมาณฝนรวม</span>
          </div>
          <p className="text-2xl font-bold text-cyan-600">
            {summary.totalRainfall} mm
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Thermometer className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500">อุณหภูมิเฉลี่ย</span>
          </div>
          <p className="text-2xl font-bold text-orange-600">
            {summary.avgTemperature}°C
          </p>
        </motion.div>
      </div>

      {/* Charts */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Water Level Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-500" />
                ระดับน้ำ (%)
              </h3>
              <span className="text-sm text-gray-500">
                {periods.find(p => p.id === selectedPeriod)?.label}
              </span>
            </div>
            <LineChartComponent 
              data={chartData.waterLevel} 
              color="#3b82f6"
              maxValue={100}
            />
          </motion.div>

          {/* Rainfall Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-cyan-500" />
                ปริมาณฝน (mm)
              </h3>
              <span className="text-sm text-gray-500">
                {periods.find(p => p.id === selectedPeriod)?.label}
              </span>
            </div>
            <BarChartComponent 
              data={chartData.rainfall} 
              color="bg-cyan-500"
              maxValue={60}
              unit="mm"
            />
          </motion.div>

          {/* Temperature Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-orange-500" />
                อุณหภูมิ (°C)
              </h3>
              <span className="text-sm text-gray-500">
                {periods.find(p => p.id === selectedPeriod)?.label}
              </span>
            </div>
            <LineChartComponent 
              data={chartData.temperature} 
              color="#f97316"
              maxValue={40}
            />
          </motion.div>

          {/* Humidity Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <Wind className="w-5 h-5 text-green-500" />
                ความชื้น (%)
              </h3>
              <span className="text-sm text-gray-500">
                {periods.find(p => p.id === selectedPeriod)?.label}
              </span>
            </div>
            <BarChartComponent 
              data={chartData.humidity} 
              color="bg-green-500"
              maxValue={100}
              unit="%"
            />
          </motion.div>
        </div>
      )}

      {/* Data Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-500" />
            ตารางข้อมูลดิบ
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">วันที่/เวลา</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">ระดับน้ำ (%)</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">ปริมาณฝน (mm)</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">อุณหภูมิ (°C)</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">ความชื้น (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {chartData.waterLevel.slice(-10).reverse().map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">{item.label}</td>
                  <td className={`px-6 py-4 text-sm text-center font-medium ${getStatusColor(item.value)}`}>
                    {item.value.toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-cyan-600">
                    {chartData.rainfall[chartData.waterLevel.length - 10 + index]?.value.toFixed(1) || '-'} mm
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-orange-600">
                    {chartData.temperature[chartData.waterLevel.length - 10 + index]?.value.toFixed(1) || '-'}°C
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-green-600">
                    {chartData.humidity[chartData.waterLevel.length - 10 + index]?.value.toFixed(1) || '-'}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 text-center text-sm text-gray-500">
          แสดง 10 รายการล่าสุด จากทั้งหมด {chartData.waterLevel.length} รายการ
        </div>
      </motion.div>
    </div>
  );
};

export default HistoricalReportsPage;
