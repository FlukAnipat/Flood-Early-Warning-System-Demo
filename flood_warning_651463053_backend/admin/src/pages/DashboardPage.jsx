import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Bell, Newspaper, Users, Droplets, Thermometer, Activity,
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle, XCircle,
  Eye, ArrowRight, BarChart3, PieChart, LineChart, RefreshCw,
  Smartphone, Globe, Radio, MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    devices: { total: 0, active: 0, critical: 0, warning: 0 },
    alerts: { total: 0, unread: 0, today: 0 },
    news: { total: 0, published: 0, app: 0, web: 0 },
    users: { total: 0, admins: 0, operators: 0 }
  });
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [deviceReadings, setDeviceReadings] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    // Mock data - ข้อมูลตรงกับ server/src/data/
    setStats({
      devices: { total: 4, active: 4, critical: 1, warning: 1 },  // 4 ESP devices
      alerts: { total: 12, unread: 3, today: 5 },
      news: { total: 6, published: 6, app: 3, web: 2 },
      users: { total: 3, admins: 1, operators: 1, viewers: 1 }    // 3 users
    });

    setRecentAlerts([
      { id: 1, type: 'critical', title: 'ระดับน้ำวิกฤต', location: 'มหาวิทยาลัยแม่ฟ้าหลวง', time: '5 นาทีที่แล้ว' },
      { id: 2, type: 'warning', title: 'เฝ้าระวังระดับน้ำ', location: 'มหาวิทยาลัยราชภัฏเชียงราย', time: '1 ชั่วโมงที่แล้ว' },
      { id: 3, type: 'info', title: 'อัพเดทเซ็นเซอร์', location: 'สะพานน้ำกก', time: '2 ชั่วโมงที่แล้ว' }
    ]);

    setDeviceReadings([
      { id: 'ESP-1', name: 'สะพานน้ำกก', waterLevel: 18, status: 'normal', trend: 'stable' },
      { id: 'ESP-2', name: 'ห้าแยกพ่อขุนเม็งราย', waterLevel: 25, status: 'normal', trend: 'stable' },
      { id: 'ESP-3', name: 'ม.ราชภัฏเชียงราย', waterLevel: 75, status: 'warning', trend: 'increasing' },
      { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', waterLevel: 92, status: 'critical', trend: 'increasing' }
    ]);

    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      default: return 'text-green-600 bg-green-100';
    }
  };

  const getAlertColor = (type) => {
    switch(type) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-orange-500';
      default: return 'bg-blue-500';
    }
  };

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'decreasing': return <TrendingDown className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-primary-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📊 Dashboard วิเคราะห์ระบบ</h1>
          <p className="text-gray-500">ภาพรวมและวิเคราะห์ข้อมูลทั้งหมด</p>
        </div>
        <button
          onClick={fetchDashboardData}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
        >
          <RefreshCw className="w-5 h-5" />
          รีเฟรช
        </button>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Devices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Cpu className="w-6 h-6 text-blue-600" />
            </div>
            <Link to="/devices" className="text-blue-500 hover:text-blue-600">
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-gray-500">อุปกรณ์ IoT</p>
          <p className="text-3xl font-bold text-gray-800">{stats.devices.total}</p>
          <div className="flex gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
              {stats.devices.active} ใช้งาน
            </span>
            {stats.devices.critical > 0 && (
              <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">
                {stats.devices.critical} วิกฤต
              </span>
            )}
          </div>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-xl">
              <Bell className="w-6 h-6 text-red-600" />
            </div>
            <Link to="/alerts" className="text-red-500 hover:text-red-600">
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-gray-500">การแจ้งเตือน</p>
          <p className="text-3xl font-bold text-gray-800">{stats.alerts.total}</p>
          <div className="flex gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
              {stats.alerts.unread} ยังไม่อ่าน
            </span>
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
              {stats.alerts.today} วันนี้
            </span>
          </div>
        </motion.div>

        {/* News */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <Newspaper className="w-6 h-6 text-green-600" />
            </div>
            <Link to="/news" className="text-green-500 hover:text-green-600">
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-gray-500">ข่าวสาร</p>
          <p className="text-3xl font-bold text-gray-800">{stats.news.total}</p>
          <div className="flex gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
              📱 {stats.news.app} App
            </span>
            <span className="text-xs px-2 py-1 bg-cyan-100 text-cyan-700 rounded-full">
              🌐 {stats.news.web} Web
            </span>
          </div>
        </motion.div>

        {/* Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-xl">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <Link to="/users" className="text-purple-500 hover:text-purple-600">
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-gray-500">ผู้ใช้งาน</p>
          <p className="text-3xl font-bold text-gray-800">{stats.users.total}</p>
          <div className="flex gap-1 mt-2 flex-wrap">
            <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">
              {stats.users.admins} Admin
            </span>
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
              {stats.users.operators} Operator
            </span>
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
              {stats.users.viewers} Viewer
            </span>
          </div>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Water Level Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              ระดับน้ำตามอุปกรณ์
            </h3>
            <Link to="/devices" className="text-sm text-blue-500 hover:text-blue-600">
              ดูทั้งหมด →
            </Link>
          </div>
          
          <div className="space-y-4">
            {deviceReadings.map((device) => (
              <div key={device.id} className="flex items-center gap-4">
                <div className="w-32 text-sm text-gray-600 truncate">{device.name}</div>
                <div className="flex-1">
                  <div className="h-6 bg-gray-100 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${device.waterLevel}%` }}
                      transition={{ duration: 1 }}
                      className={`h-full rounded-full ${
                        device.status === 'critical' ? 'bg-red-500' :
                        device.status === 'warning' ? 'bg-orange-500' :
                        'bg-blue-500'
                      }`}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
                      {device.waterLevel}%
                    </span>
                  </div>
                </div>
                <div className="w-8">{getTrendIcon(device.trend)}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Platform Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-purple-500" />
              การกระจายแพลตฟอร์ม
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Smartphone className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">45%</p>
              <p className="text-sm text-gray-500">Mobile App</p>
            </div>
            <div className="text-center p-4 bg-cyan-50 rounded-xl">
              <Globe className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-cyan-600">35%</p>
              <p className="text-sm text-gray-500">Website</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <Radio className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">20%</p>
              <p className="text-sm text-gray-500">Both</p>
            </div>
          </div>

          <div className="h-4 bg-gray-100 rounded-full overflow-hidden flex">
            <div className="h-full bg-purple-500" style={{ width: '45%' }}></div>
            <div className="h-full bg-cyan-500" style={{ width: '35%' }}></div>
            <div className="h-full bg-green-500" style={{ width: '20%' }}></div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity & Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <Bell className="w-5 h-5 text-red-500" />
              การแจ้งเตือนล่าสุด
            </h3>
            <Link to="/alerts" className="text-sm text-blue-500 hover:text-blue-600">
              ดูทั้งหมด →
            </Link>
          </div>

          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-2 h-2 rounded-full mt-2 ${getAlertColor(alert.type)}`}></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{alert.title}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {alert.location}
                  </p>
                </div>
                <span className="text-xs text-gray-400">{alert.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-500" />
              สถานะระบบ
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Backend API</span>
              </div>
              <span className="text-sm font-medium text-green-600">ออนไลน์</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Admin Dashboard</span>
              </div>
              <span className="text-sm font-medium text-green-600">ออนไลน์</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">IoT Sensors</span>
              </div>
              <span className="text-sm font-medium text-green-600">4/4 ออนไลน์</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-700">Radio Broadcast</span>
              </div>
              <span className="text-sm font-medium text-yellow-600">4/5 หมู่บ้าน</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
