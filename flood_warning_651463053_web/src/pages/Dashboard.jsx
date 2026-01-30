import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockIoTData, NEWS_DATA } from '../data/mockData';
import { STATION_DATA, AI_FORECAST_DATA, getWaterLevelStatus } from '../data/systemData';

// ESP Flow Data
const ESP_FLOW_DATA = [
  { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', waterLevel: 92, waterColor: 'น้ำตมน้ำตาล', colorCode: '#8B4513', flowSpeed: 2.5, flowSpeedText: 'เร็วมาก', waterClarity: 15, timeToNext: '3 ชม.' },
  { id: 'ESP-3', name: 'ม.ราชภัฏเชียงราย', waterLevel: 65, waterColor: 'น้ำเขียวขุ่น', colorCode: '#9ACD32', flowSpeed: 1.5, flowSpeedText: 'ปานกลาง', waterClarity: 45, timeToNext: '5 ชม.' },
  { id: 'ESP-2', name: 'ห้าแยกพ่อขุนฯ', waterLevel: 35, waterColor: 'น้ำขุ่นเหลือง', colorCode: '#DAA520', flowSpeed: 0.6, flowSpeedText: 'ช้า', waterClarity: 65, timeToNext: '7 ชม.' },
  { id: 'ESP-1', name: 'สะพานน้ำกก', waterLevel: 18, waterColor: 'น้ำขุ่นเล็กน้อย', colorCode: '#FFD700', flowSpeed: 0.8, flowSpeedText: 'ปกติ', waterClarity: 85 },
];

// Icons
const Icons = {
  Water: ({ className = "w-5 h-5" }) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/></svg>,
  Temp: ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Cloud: ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>,
  Signal: ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>,
  AI: ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  Refresh: ({ className = "w-4 h-4" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
  Arrow: ({ className = "w-4 h-4" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>,
  Map: ({ className = "w-4 h-4" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
  TrendUp: ({ className = "w-4 h-4" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
};

const getFlowColor = (speed) => speed >= 2.0 ? '#ef4444' : speed >= 1.0 ? '#f97316' : '#22c55e';

const Dashboard = () => {
  const [selectedDevice, setSelectedDevice] = useState('ESP-1');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const deviceData = mockIoTData[selectedDevice] || mockIoTData['ESP-1'];
  const waterStatus = getWaterLevelStatus(deviceData.waterLevel);

  useEffect(() => {
    const saved = localStorage.getItem('selectedDevice');
    if (saved && STATION_DATA.find(s => s.id === saved)) setSelectedDevice(saved);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6 p-1">
      {/* Professional Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Icons.Water className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">System Online</span>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Flood Early Warning System</h1>
              <p className="text-slate-400 text-sm">ระบบเฝ้าระวังและแจ้งเตือนภัยน้ำท่วม • มหาวิทยาลัยราชภัฏเชียงราย</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-3xl font-mono font-bold text-white tracking-wider">{currentTime.toLocaleTimeString('th-TH')}</div>
              <div className="text-slate-400 text-sm">{currentTime.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
            <button onClick={handleRefresh} className={`p-3 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 rounded-xl text-white transition-all ${isRefreshing ? 'animate-spin' : ''}`}>
              <Icons.Refresh className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats in Header */}
        <div className="relative z-10 grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-700/50">
          {[
            { label: "อุณหภูมิ", value: deviceData.temperature.toFixed(1), unit: "°C", icon: <Icons.Temp />, color: "from-amber-500 to-orange-500", trend: "+0.5" },
            { label: "ความชื้นสัมพัทธ์", value: deviceData.humidity.toFixed(0), unit: "%", icon: <Icons.Water />, color: "from-cyan-500 to-blue-500", trend: "-2.1" },
            { label: "ปริมาณน้ำฝนสะสม", value: deviceData.rainfall.toFixed(1), unit: "mm", icon: <Icons.Cloud />, color: "from-violet-500 to-purple-500", trend: "+5.2" },
            { label: "เซ็นเซอร์ออนไลน์", value: "4/4", unit: "", icon: <Icons.Signal />, color: "from-emerald-500 to-green-500", status: "Active" },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all group">
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center text-white shadow-lg`}>
                  {stat.icon}
                </div>
                {stat.trend && (
                  <span className={`text-xs font-medium ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'} flex items-center gap-0.5`}>
                    <Icons.TrendUp className="w-3 h-3" /> {stat.trend}
                  </span>
                )}
                {stat.status && <span className="text-xs font-medium text-emerald-400">{stat.status}</span>}
              </div>
              <div className="mt-3">
                <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-0.5">{stat.value}<span className="text-sm text-slate-400 ml-1">{stat.unit}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-5">
        {/* Water Level + Stations */}
        <div className="col-span-4 space-y-5">
          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <Icons.Water />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">ระดับน้ำปัจจุบัน</h3>
                  <p className="text-slate-400 text-xs">สถานี {selectedDevice}</p>
                </div>
              </div>
              <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${waterStatus.bg} ${waterStatus.text} shadow-sm`}>
                {waterStatus.label}
              </span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="relative w-28 h-28 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="48" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                  <circle cx="56" cy="56" r="48" fill="none" 
                    stroke={waterStatus.text.includes('blue') ? '#3b82f6' : waterStatus.text.includes('green') ? '#22c55e' : waterStatus.text.includes('orange') ? '#f97316' : '#ef4444'}
                    strokeWidth="8" strokeLinecap="round" strokeDasharray={`${deviceData.waterLevel * 3.01} 301`} className="transition-all duration-1000" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-2xl font-black ${waterStatus.text}`}>{Math.round(deviceData.waterLevel)}%</span>
                  <span className="text-slate-400 text-xs">{(deviceData.waterLevel * 0.1 + 1).toFixed(1)} ม.</span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">แนวโน้ม 1 ชม.</span>
                    <span className="font-bold text-orange-500 flex items-center gap-1"><Icons.TrendUp className="w-3 h-3" /> +2.3%</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">อัปเดต</span>
                    <span className="font-medium text-slate-700">{deviceData.lastUpdate}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">สถานีตรวจวัด</h3>
              <Link to="/map" className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-xs font-semibold transition-colors">
                <Icons.Map className="w-3.5 h-3.5" /> แผนที่
              </Link>
            </div>
            
            <div className="space-y-2">
              {STATION_DATA.map((station, idx) => {
                const st = getWaterLevelStatus(station.waterLevel);
                const isSelected = selectedDevice === station.id;
                return (
                  <div key={station.id} onClick={() => { setSelectedDevice(station.id); localStorage.setItem('selectedDevice', station.id); }}
                    className={`p-3 rounded-xl cursor-pointer transition-all flex items-center gap-3 ${isSelected ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30' : 'bg-slate-50 hover:bg-slate-100 border border-slate-100'}`}>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold shadow-sm ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-700 border border-slate-200'}`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-sm truncate ${isSelected ? 'text-white' : 'text-slate-800'}`}>{station.name}</p>
                      <p className={`text-xs ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>{station.id}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-black ${isSelected ? 'text-white' : st.text}`}>{station.waterLevel}%</p>
                      <p className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>{st.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Forecast */}
        <div className="col-span-5 bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <Icons.AI className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">AI พยากรณ์น้ำท่วม</h3>
                <p className="text-slate-400 text-xs">วิเคราะห์ข้อมูล 4 สถานีแบบเรียลไทม์</p>
              </div>
            </div>
            <div className="text-right bg-orange-50 px-4 py-2 rounded-xl">
              <p className="text-orange-600 text-xs font-medium">ความเสี่ยงรวม</p>
              <p className="text-2xl font-black text-orange-500">{AI_FORECAST_DATA.riskPercent}%</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-4 mb-4 border border-slate-100">
            <p className="text-slate-600 text-xs font-semibold mb-3 uppercase tracking-wider">ทิศทางการไหล • ต้นน้ำ → ปลายน้ำ</p>
            <div className="flex items-center justify-between">
              {ESP_FLOW_DATA.map((esp, idx) => (
                <React.Fragment key={esp.id}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-md border-2 border-white" style={{ backgroundColor: esp.colorCode }}>
                      {esp.id.replace('ESP-', '')}
                    </div>
                    <span className="text-xs font-bold text-slate-700 mt-1.5">{esp.id}</span>
                    <span className="text-[10px] text-slate-500">{esp.flowSpeed} m/s</span>
                  </div>
                  {idx < ESP_FLOW_DATA.length - 1 && (
                    <div className="flex flex-col items-center">
                      <div className="text-blue-500"><Icons.Arrow /></div>
                      <span className="text-[10px] text-slate-400 mt-1">{esp.timeToNext}</span>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {ESP_FLOW_DATA.map((esp) => (
              <div key={esp.id} className="bg-slate-50 rounded-xl p-3 border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm" style={{ backgroundColor: esp.colorCode }}>
                    {esp.id.replace('ESP-', '')}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{esp.name}</p>
                    <p className="text-[10px] text-slate-400">{esp.id} • ระดับน้ำ {esp.waterLevel}%</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-100">
                    <span className="text-slate-400">สีน้ำ</span>
                    <p className="font-semibold text-slate-700">{esp.waterColor}</p>
                  </div>
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-100">
                    <span className="text-slate-400">ความเร็ว</span>
                    <p className="font-bold" style={{ color: getFlowColor(esp.flowSpeed) }}>{esp.flowSpeed} m/s</p>
                  </div>
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-100">
                    <span className="text-slate-400">ความใส</span>
                    <p className="font-semibold text-slate-700">{esp.waterClarity}%</p>
                  </div>
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-100">
                    <span className="text-slate-400">สภาพ</span>
                    <p className="font-semibold text-slate-700">{esp.flowSpeedText}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              <span className="text-sm text-slate-600">สถานะ: <span className="font-bold text-orange-600">{AI_FORECAST_DATA.status}</span></span>
            </div>
            <span className="text-sm text-slate-600">แนะนำ: <span className="font-bold text-blue-600">{AI_FORECAST_DATA.recommendation}</span></span>
          </div>
        </div>

        {/* News */}
        <div className="col-span-3 bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">ข่าวสารล่าสุด</h3>
            <Link to="/news" className="text-xs text-blue-600 hover:text-blue-700 font-semibold">ทั้งหมด →</Link>
          </div>
          
          <div className="space-y-4">
            {NEWS_DATA.map((news) => (
              <div key={news.id} className="group cursor-pointer">
                <div className="relative h-28 rounded-xl overflow-hidden mb-2 shadow-md">
                  <img src={news.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <span className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold text-white shadow ${news.type === 'warning' ? 'bg-orange-500' : news.type === 'alert' ? 'bg-red-500' : 'bg-blue-500'}`}>
                    {news.type === 'warning' ? 'เตือนภัย' : news.type === 'alert' ? 'ฉุกเฉิน' : 'ข่าว'}
                  </span>
                  <span className="absolute bottom-2 left-2 text-white text-[10px]">{news.time}</span>
                </div>
                <h4 className="font-semibold text-slate-800 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">{news.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
