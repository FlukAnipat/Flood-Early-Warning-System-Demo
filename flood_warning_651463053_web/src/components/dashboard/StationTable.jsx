import React from 'react';
import { getWaterLevelStatus, getWaterQualityColor } from '../../data/systemData';

const StationTable = ({ stationData, onSelectStation }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white">
        <div>
           <h3 className="text-lg font-bold text-slate-800">ข้อมูลสถานีตรวจวัด</h3>
           <p className="text-sm text-slate-500 mt-1">รายงานข้อมูลล่าสุดจาก {stationData.length} สถานีหลัก</p>
        </div>
        <button className="px-4 py-2 rounded-lg text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">
          ดูรายงานฉบับเต็ม
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
               <th className="px-8 py-4 font-semibold">สถานี / ที่ตั้ง</th>
               <th className="px-6 py-4 font-semibold text-center">ระดับน้ำ</th>
               <th className="px-6 py-4 font-semibold text-center">คุณภาพน้ำ</th>
               <th className="px-6 py-4 font-semibold text-center">สถานะ</th>
               <th className="px-6 py-4 font-semibold text-right">อัปเดต</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {stationData.map((station) => {
               const status = getWaterLevelStatus(station.waterLevel);
               return (
                  <tr 
                    key={station.id} 
                    className="group hover:bg-blue-50/50 transition-colors cursor-pointer"
                    onClick={() => onSelectStation(station.id)}
                  >
                     <td className="px-8 py-5">
                        <div className="flex items-center">
                           <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              {station.id.replace('ESP-', '')}
                           </div>
                           <div>
                              <p className="font-semibold text-slate-800 text-sm group-hover:text-blue-700">{station.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{station.location}</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-6 py-5 text-center">
                        <span className="font-mono font-bold text-slate-700 text-sm">{station.waterLevel}%</span>
                     </td>
                     <td className="px-6 py-5 text-center">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                           {station.waterQuality.color}
                        </span>
                     </td>
                     <td className="px-6 py-5 text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text} bg-opacity-10 border border-current border-opacity-20`}>
                           {status.status}
                        </span>
                     </td>
                     <td className="px-6 py-5 text-right text-sm text-slate-500">
                        {station.lastUpdate}
                     </td>
                  </tr>
               );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StationTable;
