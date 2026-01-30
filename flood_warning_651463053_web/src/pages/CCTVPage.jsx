import React, { useState, useEffect } from 'react';

// SVG Icons
const Icons = {
  Camera: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Play: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z"/>
    </svg>
  ),
  Pause: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
    </svg>
  ),
  Fullscreen: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </svg>
  ),
  Settings: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Record: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8"/>
    </svg>
  ),
  Water: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/>
    </svg>
  ),
  AI: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Warning: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
};

const CCTVPage = () => {
  const [selectedCamera, setSelectedCamera] = useState('ESP-4');
  const [isLoading, setIsLoading] = useState(true);
  const [isRecording, setIsRecording] = useState(false);

  /* Mock Data Definition - Start */
  const cameras = [
    { id: 'ESP-1', name: 'สะพานน้ำกก', location: 'สะพานน้ำกก เชียงราย', status: 'online', waterLevel: '18%', risk: 'low', aiDetection: 1, waterColor: 'น้ำขุ่นเล็กน้อย', waterVelocity: '0.8 m/s' },
    { id: 'ESP-2', name: 'ห้าแยกพ่อขุนเม็งราย', location: 'ห้าแยกพ่อขุนเม็งราย', status: 'online', waterLevel: '35%', risk: 'low', aiDetection: 2, waterColor: 'น้ำขุ่นเหลือง', waterVelocity: '0.6 m/s' },
    { id: 'ESP-3', name: 'ราชภัฏเชียงราย', location: 'มหาวิทยาลัยราชภัฏเชียงราย', status: 'online', waterLevel: '65%', risk: 'moderate', aiDetection: 3, waterColor: 'น้ำเขียวขุ่น', waterVelocity: '1.5 m/s' },
    { id: 'ESP-4', name: 'แม่ฟ้าหลวง', location: 'มหาวิทยาลัยแม่ฟ้าหลวง', status: 'online', waterLevel: '92%', risk: 'high', aiDetection: 5, waterColor: 'น้ำตมน้ำตาล', waterVelocity: '2.5 m/s' }
  ];
  /* Mock Data Definition - End */

  const currentCamera = cameras.find(cam => cam.id === selectedCamera);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [selectedCamera]);

  const getRiskStyle = (risk) => {
    switch (risk) {
      case 'low': return { bg: 'bg-green-100', text: 'text-green-700', color: '#22C55E', label: 'ต่ำ' };
      case 'moderate': return { bg: 'bg-orange-100', text: 'text-orange-700', color: '#F59E0B', label: 'ปานกลาง' };
      case 'high': return { bg: 'bg-red-100', text: 'text-red-700', color: '#EF4444', label: 'สูง' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-700', color: '#6B7280', label: '-' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Icons.Camera className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">กล้องวงจรปิด CCTV</h1>
              <p className="text-purple-200">ติดตามสถานการณ์แบบเรียลไทม์จาก 4 จุดตรวจวัด</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium">LIVE</span>
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-xl text-sm">
              {cameras.filter(c => c.status === 'online').length}/{cameras.length} ออนไลน์
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Camera List */}
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b flex items-center gap-2">
              <Icons.Camera className="w-5 h-5 text-gray-600" />
              <h3 className="font-bold text-gray-800">เลือกกล้อง</h3>
            </div>
            <div className="p-3 space-y-2">
              {cameras.map((camera) => {
                const riskStyle = getRiskStyle(camera.risk);
                const isSelected = selectedCamera === camera.id;
                
                return (
                  <div
                    key={camera.id}
                    onClick={() => setSelectedCamera(camera.id)}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-purple-50 ring-2 ring-purple-500 shadow-md'
                        : 'hover:bg-gray-50 border border-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                          style={{ backgroundColor: isSelected ? '#8B5CF6' : riskStyle.color }}
                        >
                          {camera.id.replace('ESP-', '')}
                        </div>
                        <span className="font-medium text-gray-700 text-sm">{camera.name}</span>
                      </div>
                      <div className={`w-2.5 h-2.5 rounded-full ${camera.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2 py-1 rounded-full font-medium ${riskStyle.bg} ${riskStyle.text}`}>
                        ความเสี่ยง: {riskStyle.label}
                      </span>
                      <span className="text-gray-500">{camera.waterLevel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Video Player */}
        <div className="lg:col-span-3 order-1 lg:order-2">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            {/* Video Container */}
            <div className="relative bg-gray-900 aspect-video">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p>กำลังโหลด...</p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="text-center text-white">
                    <Icons.Camera className="w-20 h-20 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400">กล้อง {currentCamera?.id} - {currentCamera?.name}</p>
                    <p className="text-sm text-gray-500 mt-1">ภาพจำลอง CCTV</p>
                  </div>
                </div>
              )}
              
              {/* Overlay Info */}
              <div className="absolute top-4 left-4 flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 rounded-lg backdrop-blur-sm">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-sm font-medium">REC</span>
                </div>
                <div className="px-3 py-1.5 bg-black/60 rounded-lg backdrop-blur-sm text-white text-sm">
                  {new Date().toLocaleTimeString('th-TH')}
                </div>
              </div>
              
              <div className="absolute top-4 right-4">
                <div className="px-3 py-1.5 bg-black/60 rounded-lg backdrop-blur-sm text-white text-sm">
                  HD 1080p
                </div>
              </div>
              
              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="px-3 py-1.5 rounded-lg text-white text-sm font-medium"
                    style={{ backgroundColor: getRiskStyle(currentCamera?.risk).color }}
                  >
                    {currentCamera?.id}
                  </div>
                  <div className="px-3 py-1.5 bg-black/60 rounded-lg backdrop-blur-sm text-white text-sm">
                    {currentCamera?.location}
                  </div>
                </div>
                <div className="px-3 py-1.5 bg-blue-500 rounded-lg text-white text-sm font-medium flex items-center gap-2">
                  <Icons.Water className="w-4 h-4" />
                  {currentCamera?.waterLevel}
                </div>
              </div>
            </div>
          </div>
              </div>
            </div>
          </div>
  );
};

export default CCTVPage;
