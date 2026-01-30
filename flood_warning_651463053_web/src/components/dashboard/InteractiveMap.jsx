import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { LatLng } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const InteractiveMap = () => {
  const [selectedMarker, setSelectedMarker] = useState(null);
  
  // จังหวัดเชียงราย - จุดศูนย์กลาง
  const center = new LatLng(19.9500, 99.8500);

  // จุดตรวจวัดน้ำในจังหวัดเชียงราย (พิกัดจริง)
  const markers = [
    {
      id: 'ESP-1',
      position: new LatLng(19.9192, 99.8058),
      name: 'ESP-1 - สะพานน้ำกก',
      waterLevel: 18,
      status: 'very_low',
      location: 'สะพานน้ำกก',
      color: '#4CAF50'
    },
    {
      id: 'ESP-2',
      position: new LatLng(19.9100, 99.8267),
      name: 'ESP-2 - ห้าแยกพ่อขุนเม็งราย',
      waterLevel: 35,
      status: 'low',
      location: 'ห้าแยกพ่อขุนเม็งราย',
      color: '#FFA000'
    },
    {
      id: 'ESP-3',
      position: new LatLng(19.9846, 99.8485),
      name: 'ESP-3 - มหาวิทยาลัยราชภัฏเชียงราย',
      waterLevel: 65,
      status: 'moderate',
      location: 'มหาวิทยาลัยราชภัฏเชียงราย',
      color: '#FF9800'
    },
    {
      id: 'ESP-4',
      position: new LatLng(20.0581, 99.8957),
      name: 'ESP-4 - มหาวิทยาลัยแม่ฟ้าหลวง',
      waterLevel: 92,
      status: 'very_high',
      location: 'มหาวิทยาลัยแม่ฟ้าหลวง',
      color: '#F44336'
    },
  ];

  // เส้นทางการไหลของน้ำ
  const floodPath = [
    new LatLng(20.0581, 99.8957), // ESP-4
    new LatLng(19.9846, 99.8485), // ESP-3
    new LatLng(19.9100, 99.8267), // ESP-2
    new LatLng(19.9192, 99.8058), // ESP-1
  ];

  const createCustomIcon = (color) => {
    return L.divIcon({
      html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      iconSize: [20, 20],
      className: 'custom-marker'
    });
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'very_low': return 'ไม่เสี่ยง';
      case 'low': return 'เสี่ยงต่ำ';
      case 'moderate': return 'ปานกลาง';
      case 'high': return 'สูง';
      case 'very_high': return 'รุนแรงมาก';
      default: return 'ไม่ทราบ';
    }
  };

  return (
    <div className="h-96 w-full">
      <MapContainer 
        center={center} 
        zoom={10.5} 
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* เส้นทางการไหลของน้ำ */}
        <Polyline
          positions={floodPath}
          color="blue"
          weight={3}
          opacity={0.6}
          dashArray="10, 10"
        />
        
        {/* Markers */}
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            icon={createCustomIcon(marker.color)}
            eventHandlers={{
              click: () => setSelectedMarker(marker),
            }}
          >
            <Popup>
              <div className="p-2 min-w-48">
                <h3 className="font-bold text-lg mb-2">{marker.name}</h3>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">ระดับน้ำ:</span>
                    <span className="font-medium" style={{ color: marker.color }}>
                      {marker.waterLevel}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">สถานะ:</span>
                    <span className="font-medium" style={{ color: marker.color }}>
                      {getStatusText(marker.status)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">สถานที่:</span>
                    <span className="text-sm">{marker.location}</span>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t">
                  <button className="text-blue-600 text-sm hover:underline">
                    ดูรายละเอียดเพิ่มเติม →
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
