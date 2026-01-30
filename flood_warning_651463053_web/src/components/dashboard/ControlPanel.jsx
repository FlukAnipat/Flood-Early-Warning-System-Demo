import React from 'react';

const ControlPanel = ({ selectedDevice, stations, onDeviceChange, onRefresh, isRefreshing }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-center mb-6">
         <span className="text-xl mr-3">⚙️</span>
         <h3 className="font-bold text-slate-800">ควบคุมการแสดงผล</h3>
      </div>
      
      <div className="space-y-5">
         <div>
            <label className="text-xs font-semibold text-slate-500 mb-2 block uppercase tracking-wide">เลือกสถานีตรวจวัด</label>
            <div className="relative">
               <select 
                 className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none transition-all cursor-pointer hover:bg-slate-100"
                 value={selectedDevice}
                 onChange={(e) => onDeviceChange(e.target.value)}
               >
                 {stations.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
               </select>
               <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                  ▼
               </div>
            </div>
         </div>

         <div className="pt-2 border-t border-slate-100">
            <button 
             onClick={onRefresh}
             className={`w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center transition-all duration-200 transform active:scale-95 ${
               isRefreshing 
                 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                 : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:-translate-y-0.5'
             }`}
             disabled={isRefreshing}
            >
               {isRefreshing ? (
                 <>
                   <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin mr-2"></div>
                   กำลังซิงค์ข้อมูล...
                 </>
               ) : (
                 <>
                   <span className="mr-2 text-lg">🔄</span> อัปเดตข้อมูลทันที
                 </>
               )}
            </button>
            <p className="text-xs text-center text-slate-400 mt-3">
               ข้อมูลจะซิงค์อัตโนมัติทุก 5 นาที
            </p>
         </div>
      </div>
    </div>
  );
};

export default ControlPanel;
