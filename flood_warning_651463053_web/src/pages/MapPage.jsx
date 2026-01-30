import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// SVG Icons
const Icons = {
  Map: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  Refresh: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Speed: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Clock: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Warning: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Arrow: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
};

// ข้อมูลจุดตรวจวัด พร้อมความเร็วน้ำและเวลาถึงจุดถัดไป
// ESP-4 (ต้นน้ำ) -> ESP-3 -> ESP-2 -> ESP-1 (ปลายน้ำ)
const MAP_MARKERS = [
  { 
    id: 'ESP-1', 
    position: [19.9192, 99.8058], 
    name: 'สะพานน้ำกก', 
    waterLevel: 18, 
    status: 'very_low',
    waterColor: 'น้ำขุ่นเล็กน้อย',
    colorCode: '#FFD700',
    flowSpeed: 0.8, // m/s
    flowSpeedText: 'ปกติ',
    waterClarity: 85,
    nextStation: null, // ปลายทาง
    timeFromPrev: '7 ชม.', // เวลาจาก ESP-2
    distanceFromPrev: 20.16, // km จาก ESP-2
  },
  { 
    id: 'ESP-2', 
    position: [19.9100, 99.8267], 
    name: 'ห้าแยกพ่อขุนเม็งราย', 
    waterLevel: 35, 
    status: 'low',
    waterColor: 'น้ำขุ่นเหลือง',
    colorCode: '#DAA520',
    flowSpeed: 0.6, // m/s
    flowSpeedText: 'ช้า',
    waterClarity: 65,
    nextStation: 'ESP-1',
    timeToNext: '7 ชม.',
    timeFromPrev: '5 ชม.', // เวลาจาก ESP-3
    distanceToNext: 20.16, // km ถึง ESP-1
    distanceFromPrev: 10.8, // km จาก ESP-3
  },
  { 
    id: 'ESP-3', 
    position: [19.9846, 99.8485], 
    name: 'มหาวิทยาลัยราชภัฏเชียงราย', 
    waterLevel: 65, 
    status: 'moderate',
    waterColor: 'น้ำเขียวขุ่น',
    colorCode: '#9ACD32',
    flowSpeed: 1.5, // m/s
    flowSpeedText: 'ปานกลาง',
    waterClarity: 45,
    nextStation: 'ESP-2',
    timeToNext: '5 ชม.',
    timeFromPrev: '3 ชม.', // เวลาจาก ESP-4
    distanceToNext: 10.8, // km ถึง ESP-2
    distanceFromPrev: 16.2, // km จาก ESP-4
  },
  { 
    id: 'ESP-4', 
    position: [20.0581, 99.8957], 
    name: 'มหาวิทยาลัยแม่ฟ้าหลวง', 
    waterLevel: 92, 
    status: 'very_high',
    waterColor: 'น้ำตมน้ำตาล',
    colorCode: '#8B4513',
    flowSpeed: 2.5, // m/s
    flowSpeedText: 'เร็วมาก',
    waterClarity: 15,
    nextStation: 'ESP-3',
    timeToNext: '3 ชม.',
    distanceToNext: 16.2, // km ถึง ESP-3
    isSource: true, // ต้นน้ำ
  },
];

const CHIANG_RAI_CENTER = [19.97, 99.86];

const getStatusColor = (status) => {
  switch (status) {
    case 'very_low': return '#3B82F6';
    case 'low': return '#22C55E';
    case 'moderate': return '#F59E0B';
    case 'very_high': return '#EF4444';
    default: return '#6B7280';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'very_low': return 'ปลอดภัย';
    case 'low': return 'เสี่ยงต่ำ';
    case 'moderate': return 'เฝ้าระวัง';
    case 'very_high': return 'วิกฤต';
    default: return '-';
  }
};

const getFlowSpeedColor = (speed) => {
  if (speed >= 2) return '#EF4444'; // เร็วมาก - แดง
  if (speed >= 1) return '#F59E0B'; // ปานกลาง - ส้ม
  return '#22C55E'; // ช้า/ปกติ - เขียว
};

// Custom Marker
const createMarkerIcon = (marker) => {
  const color = getStatusColor(marker.status);
  const meters = (marker.waterLevel * 0.1 + 1.0).toFixed(1);
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <div style="
          background:white;
          border:2px solid ${color};
          border-radius:12px;
          padding:6px 10px;
          box-shadow:0 4px 12px rgba(0,0,0,0.15);
          text-align:center;
        ">
          <div style="font-size:10px;font-weight:700;color:${color};">${marker.id}</div>
          <div style="font-size:14px;font-weight:800;color:${color};">${marker.waterLevel}%</div>
          <div style="font-size:10px;color:#666;">${meters}m</div>
          <div style="font-size:9px;color:${getFlowSpeedColor(marker.flowSpeed)};font-weight:600;margin-top:2px;">${marker.flowSpeed} m/s</div>
        </div>
        <div style="width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid ${color};margin-top:-1px;"></div>
      </div>
    `,
    iconSize: [80, 100],
    iconAnchor: [40, 100],
    popupAnchor: [0, -100],
  });
};

const MapPage = () => {
  const [selectedMarker, setSelectedMarker] = useState(null);
  const flowPath = [...MAP_MARKERS].reverse().map(m => m.position);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Icons.Map className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">แผนที่พื้นที่เสี่ยง</h1>
              <p className="text-blue-200">จังหวัดเชียงราย • AI วิเคราะห์ความเร็วน้ำและเวลาถึง</p>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-all"
          >
            <Icons.Refresh className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Flow Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <Icons.Arrow className="w-5 h-5 text-blue-600" />
          <span className="font-bold text-gray-800">ทิศทางการไหลของน้ำ</span>
          <span className="text-sm text-gray-500">(ESP-4 → ESP-3 → ESP-2 → ESP-1)</span>
        </div>
        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
          {MAP_MARKERS.slice().reverse().map((marker, index) => (
            <React.Fragment key={marker.id}>
              <div className="flex flex-col items-center">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-lg"
                  style={{ backgroundColor: getStatusColor(marker.status) }}
                >
                  {marker.id.replace('ESP-', '')}
                </div>
                <span className="text-xs text-gray-600 mt-1 font-medium">{marker.id}</span>
                <span className="text-xs text-gray-400">{marker.flowSpeed} m/s</span>
              </div>
              {index < MAP_MARKERS.length - 1 && (
                <div className="flex flex-col items-center px-2">
                  <div className="text-blue-500 text-lg">→</div>
                  <span className="text-xs text-gray-500">{MAP_MARKERS.slice().reverse()[index].timeToNext}</span>
                  <span className="text-xs text-gray-400">{MAP_MARKERS.slice().reverse()[index].distanceToNext} km</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Map + Sidebar */}
      <div className="flex gap-5">
        {/* Map */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div style={{ height: 'calc(100vh - 340px)', minHeight: '500px' }}>
            <MapContainer center={CHIANG_RAI_CENTER} zoom={11} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Polyline positions={flowPath} pathOptions={{ color: '#3B82F6', weight: 4, dashArray: '10,5', opacity: 0.7 }} />
              
              {MAP_MARKERS.map((marker) => (
                <Marker 
                  key={marker.id} 
                  position={marker.position} 
                  icon={createMarkerIcon(marker)}
                  eventHandlers={{ click: () => setSelectedMarker(marker) }}
                >
                  <Popup minWidth={220}>
                    <div className="text-center p-2">
                      <div className="font-bold text-lg" style={{ color: getStatusColor(marker.status) }}>{marker.id}</div>
                      <div className="text-gray-600">{marker.name}</div>
                      <div className="text-2xl font-bold mt-2" style={{ color: getStatusColor(marker.status) }}>
                        {marker.waterLevel}%
                      </div>
                      <div className="text-sm text-gray-500">{(marker.waterLevel * 0.1 + 1.0).toFixed(1)} เมตร</div>
                      <div className="mt-2 p-2 bg-blue-50 rounded-lg">
                        <div className="text-sm font-medium" style={{ color: getFlowSpeedColor(marker.flowSpeed) }}>
                          ความเร็วน้ำ: {marker.flowSpeed} m/s ({marker.flowSpeedText})
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
          
          {/* Legend */}
          <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
            <div className="flex gap-4">
              {[
                { status: 'very_low', label: 'ปลอดภัย' },
                { status: 'low', label: 'เสี่ยงต่ำ' },
                { status: 'moderate', label: 'เฝ้าระวัง' },
                { status: 'very_high', label: 'วิกฤต' },
              ].map(item => (
                <div key={item.status} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: getStatusColor(item.status) }}></span>
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 text-xs">
              <span className="text-green-600">● ช้า</span>
              <span className="text-orange-500">● ปานกลาง</span>
              <span className="text-red-500">● เร็วมาก</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 space-y-3">
          <div className="text-sm font-medium text-gray-500 mb-2">รายละเอียดจุดตรวจวัด</div>
          {MAP_MARKERS.map((marker) => {
            const color = getStatusColor(marker.status);
            const isSelected = selectedMarker?.id === marker.id;
            
            return (
              <div 
                key={marker.id}
                onClick={() => setSelectedMarker(marker)}
                className={`bg-white rounded-xl shadow-md cursor-pointer transition-all hover:shadow-lg ${
                  isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                style={{ borderLeft: `4px solid ${color}` }}
              >
                <div className="p-4">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-md"
                      style={{ backgroundColor: color }}
                    >
                      {marker.id.replace('ESP-', '')}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-800">{marker.id}</div>
                      <div className="text-xs text-gray-500">{marker.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold" style={{ color }}>{marker.waterLevel}%</div>
                      <div className="text-xs text-gray-400">{(marker.waterLevel * 0.1 + 1.0).toFixed(1)}m</div>
                    </div>
                  </div>
                  
                  {/* ความเร็วน้ำ */}
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg mb-2">
                    <Icons.Speed className="w-4 h-4" style={{ color: getFlowSpeedColor(marker.flowSpeed) }} />
                    <span className="text-sm text-gray-600">ความเร็วน้ำ:</span>
                    <span className="text-sm font-bold" style={{ color: getFlowSpeedColor(marker.flowSpeed) }}>
                      {marker.flowSpeed} m/s ({marker.flowSpeedText})
                    </span>
                  </div>
                  
                  {/* เวลาถึงจุดถัดไป */}
                  {marker.nextStation && (
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg mb-2">
                      <Icons.Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">ถึง {marker.nextStation}:</span>
                      <span className="text-sm font-bold text-blue-600">
                        {marker.timeToNext} ({marker.distanceToNext} km)
                      </span>
                    </div>
                  )}
                  
                  {/* เวลาจากจุดก่อนหน้า */}
                  {marker.timeFromPrev && (
                    <div className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg">
                      <Icons.Warning className="w-4 h-4 text-orange-600" />
                      <span className="text-sm text-gray-600">น้ำจากจุดก่อนหน้า:</span>
                      <span className="text-sm font-bold text-orange-600">{marker.timeFromPrev}</span>
                    </div>
                  )}
                  
                  {/* ต้นน้ำ */}
                  {marker.isSource && (
                    <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                      <Icons.Warning className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-bold text-red-600">ต้นน้ำ - น้ำท่วมแล้ว!</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MapPage;
