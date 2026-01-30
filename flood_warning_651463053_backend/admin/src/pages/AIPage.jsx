import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, RefreshCw, Plus, Trash2, CheckCircle, Clock, 
  Activity, Settings, PlayCircle, FileText, Upload, Server,
  Info, Database, Cpu, Edit3, X, Save, Eye
} from 'lucide-react';
import toast from 'react-hot-toast';

const AIPage = () => {
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedModelDetail, setSelectedModelDetail] = useState(null);
  const [editingModel, setEditingModel] = useState(null);

  // Mock Models List (Data translated)
  const [models, setModels] = useState([
    { 
      id: 1, 
      name: 'FloodGuard-v1.0-Release', 
      type: 'RandomForest', 
      status: 'inactive', 
      accuracy: 88.5, 
      updated: '01/01/2026',
      description: 'โมเดลรุ่นเก่าใช้ Random Forest เหมาะสำหรับการพยากรณ์ระดับน้ำพื้นฐานจากข้อมูลในอดีต แต่ไม่มีความสามารถในการวิเคราะห์ภาพ',
      features: ['ระดับน้ำ', 'ประวัติปริมาณฝน'],
      dataset: '10,000 ตัวอย่าง (2024-2025)',
      latency: '15ms'
    },
    { 
      id: 2, 
      name: 'FloodGuard-Hybrid-v2.1', 
      type: 'CNN-LSTM', 
      status: 'active', 
      accuracy: 98.2, 
      updated: '29/01/2026',
      description: 'โมเดลไฮบริดขั้นสูงรวม CNN สำหรับวิเคราะห์ภาพและ LSTM สำหรับพยากรณ์ข้อมูลเวลา แม่นยำสูงสำหรับเตือนภัยน้ำท่วมฉับพลันและแยกแยะสิ่งกีดขวาง',
      features: ['ระดับน้ำ', 'ความเร็วน้ำ', 'ภาพ CCTV (RGB)', 'ปริมาณฝน'],
      dataset: '55,000 ตัวอย่าง (2023-2026)',
      latency: '45ms'
    },
    { 
      id: 3, 
      name: 'DeepFlow-Test-Beta', 
      type: 'Transformer', 
      status: 'inactive', 
      accuracy: 75.4, 
      updated: '30/01/2026',
      description: 'โมเดลทดลองใช้ Transformer (Vision Transformer) กำลังทดสอบ Beta มีแนวโน้มดีสำหรับการพยากรณ์ระยะยาว แต่ยังไม่เสถียรกับข้อมูลที่มีสัญญาณรบกวน',
      features: ['เซ็นเซอร์ทั้งหมด', 'ข้อมูลดาวเทียม', 'รายงานโซเชียลมีเดีย'],
      dataset: '5,000 ตัวอย่าง (สังเคราะห์)',
      latency: '120ms'
    },
  ]);

  const [aiResults, setAiResults] = useState([]);
  const [modelForm, setModelForm] = useState({ 
    name: '', type: 'CNN-LSTM', accuracy: 0, 
    description: '', features: '', dataset: '', latency: '' 
  });

  const activeModel = models.find(m => m.status === 'active');

  useEffect(() => {
    if (activeModel) {
      generateMockData(activeModel.accuracy);
    }
  }, []);

  const generateMockData = (accuracy) => {
    const getConf = (base) => {
      const variance = (100 - accuracy) * 1.5;
      const result = base - (Math.random() * variance);
      return Math.max(50, Math.min(99.9, result)).toFixed(1);
    };

    setAiResults([
      { id: 'ESP-4', name: 'ม.แม่ฟ้าหลวง', sensor_level: 92, sensor_flow: 2.5, img_status: 'ขุ่นเข้ม/มีเศษขยะ', prediction: 'วิกฤต', conf: getConf(99) },
      { id: 'ESP-3', name: 'ม.ราชภัฏ', sensor_level: 65, sensor_flow: 1.5, img_status: 'ขุ่นเลน', prediction: 'เสี่ยงสูง', conf: getConf(92) },
      { id: 'ESP-2', name: 'ห้าแยกพ่อขุน', sensor_level: 35, sensor_flow: 0.6, img_status: 'เหลืองขุ่น', prediction: 'ปานกลาง', conf: getConf(88) },
      { id: 'ESP-1', name: 'สะพานน้ำกก', sensor_level: 18, sensor_flow: 0.8, img_status: 'ใส', prediction: 'ปลอดภัย', conf: getConf(96) },
    ]);
  };

  const handleRunModel = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      generateMockData(activeModel.accuracy);
      toast.success(`วิเคราะห์ข้อมูลเรียบร้อย (โมเดล: ${activeModel.name})`);
    }, 1500);
  };

  const handleActivateModel = (id) => {
    const targetModel = models.find(m => m.id === id);
    setModels(models.map(m => ({
      ...m,
      status: m.id === id ? 'active' : 'inactive'
    })));
    generateMockData(targetModel.accuracy);
    toast.success(`เปลี่ยนโมเดลหลักเป็น ${targetModel.name}`);
  };

  const handleDeleteModel = (id) => {
    if (models.find(m => m.id === id).status === 'active') {
      toast.error('ไม่สามารถลบโมเดลที่ใช้งานอยู่ได้');
      return;
    }
    if (confirm('คุณต้องการลบโมเดลนี้ใช่หรือไม่?')) {
      const newModels = models.filter(m => m.id !== id);
      setModels(newModels);
      toast.success('ลบโมเดลเรียบร้อย');
    }
  };

  const handleShowDetails = (model) => {
    setSelectedModelDetail(model);
    setShowDetailModal(true);
  };

  const openAddModal = () => {
    setEditingModel(null);
    setModelForm({ 
      name: '', type: 'CNN-LSTM', accuracy: 80, 
      description: '', features: '', dataset: '', latency: '' 
    });
    setShowModelModal(true);
  };

  const openEditModal = (model) => {
    setEditingModel(model);
    setModelForm({
      name: model.name,
      type: model.type,
      accuracy: model.accuracy,
      description: model.description || '',
      features: model.features ? model.features.join(', ') : '',
      dataset: model.dataset || '',
      latency: model.latency || ''
    });
    setShowModelModal(true);
  };

  const handleSaveModel = (e) => {
    e.preventDefault();
    if (!modelForm.name) return;

    const featuresArray = modelForm.features.split(',').map(s => s.trim()).filter(Boolean);

    if (editingModel) {
      setModels(models.map(m => m.id === editingModel.id ? {
        ...m,
        ...modelForm,
        features: featuresArray,
        updated: new Date().toLocaleDateString('th-TH')
      } : m));
      toast.success('แก้ไขข้อมูลโมเดลเรียบร้อย');
    } else {
      const newModel = {
        id: models.length + 100, 
        ...modelForm,
        features: featuresArray,
        status: 'inactive',
        updated: new Date().toLocaleDateString('th-TH'),
        description: modelForm.description || 'ไม่มีคำอธิบาย',
        dataset: modelForm.dataset || 'ไม่ระบุ',
        latency: modelForm.latency || '-'
      };
      setModels([...models, newModel]);
      toast.success('เพิ่มโมเดลใหม่เรียบร้อย');
    }
    setShowModelModal(false);
  };

  const getRiskBadge = (risk) => {
    const styles = {
      'วิกฤต': 'bg-red-100 text-red-700',
      'เสี่ยงสูง': 'bg-orange-100 text-orange-700',
      'ปานกลาง': 'bg-yellow-100 text-yellow-700',
      'ปลอดภัย': 'bg-green-100 text-green-700'
    };
    return <span className={`px-2 py-1 rounded-md text-xs font-bold ${styles[risk] || 'bg-gray-100'}`}>{risk}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🤖 จัดการโมเดล AI</h1>
          <p className="text-gray-500 text-sm">เลือกและจัดการโมเดลสำหรับการวิเคราะห์ (ตัวเดียวคุมทั้งระบบ)</p>
        </div>
        <button 
          onClick={handleRunModel} 
          disabled={processing}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium text-sm transition-all ${
            processing ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {processing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <PlayCircle className="w-4 h-4" />}
          {processing ? 'กำลังประมวลผล...' : `รันวิเคราะห์`}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Model List (CRUD) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border rounded-lg shadow-sm p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-gray-700 flex items-center gap-2">
                <Server className="w-4 h-4" /> โมเดลที่มีอยู่
              </h2>
              <button 
                onClick={openAddModal}
                className="p-1 px-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded text-xs font-medium flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> เพิ่มโมเดล
              </button>
            </div>
            
            <div className="space-y-3">
              {models.map(model => (
                <div 
                  key={model.id} 
                  className={`p-3 rounded-lg border text-sm relative transition-all ${
                    model.status === 'active' ? 'border-green-500 bg-green-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-gray-800">{model.name}</span>
                    {model.status === 'active' && <span className="px-2 py-0.5 bg-green-200 text-green-800 text-[10px] rounded-full font-bold">ใช้อยู่</span>}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span className="bg-white border px-2 py-0.5 rounded">{model.type}</span>
                    <span className={`font-mono font-bold ${model.accuracy > 90 ? 'text-green-600' : model.accuracy > 80 ? 'text-yellow-600' : 'text-red-500'}`}>
                      แม่นยำ: {model.accuracy}%
                    </span>
                  </div>
                  
                  <div className="flex gap-2 mt-3 border-t pt-2">
                    {model.status !== 'active' ? (
                      <button 
                        onClick={() => handleActivateModel(model.id)}
                        className="flex-1 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded font-medium"
                      >
                        เลือกใช้
                      </button>
                    ) : (
                      <div className="flex-1 text-xs text-center text-green-600 font-medium py-1">กำลังทำงาน...</div>
                    )}

                    <button 
                      onClick={() => handleShowDetails(model)}
                      className="px-2 py-1 text-gray-500 hover:bg-gray-100 rounded"
                      title="ดูรายละเอียด"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    
                    <button 
                      onClick={() => openEditModal(model)}
                      className="px-2 py-1 text-gray-500 hover:bg-gray-100 rounded"
                      title="แก้ไข"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {model.status !== 'active' && (
                      <button 
                        onClick={() => handleDeleteModel(model.id)}
                        className="px-2 py-1 text-red-500 hover:bg-red-50 rounded border border-transparent hover:border-red-100"
                        title="ลบ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Analysis Dashboard */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Active Model Stats */}
          {activeModel && (
            <div className="bg-white border rounded-lg shadow-sm p-5">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-gray-500 text-xs uppercase font-bold tracking-wide flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" /> โมเดลที่กำลังทำงาน
                </h3>
                <span className="text-xs text-gray-400">ID: {activeModel.id}</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="text-3xl font-bold text-gray-800 mb-1">{activeModel.name}</div>
                  <div className="text-sm text-gray-500 mb-3">{activeModel.description}</div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {activeModel.features?.map((f, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 rounded-md text-gray-600">{f}</span>
                    ))}
                  </div>
                </div>
                
                <div className="md:w-px md:bg-gray-200"></div>

                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div className="p-3 bg-green-50 rounded-lg border border-green-100 text-center">
                    <p className="text-xs text-green-600 font-medium uppercase">ความแม่นยำ</p>
                    <p className="text-2xl font-bold text-green-700">{activeModel.accuracy}%</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-blue-600 font-medium uppercase">เวลาตอบสนอง</p>
                    <p className="text-2xl font-bold text-blue-700">{activeModel.latency}</p>
                  </div>
                  <div className="col-span-2 text-center text-xs text-gray-500 mt-2">
                    เทรนด้วย: {activeModel.dataset}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Table */}
          <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-700 flex items-center gap-2">
                <FileText className="w-4 h-4" /> ผลลัพธ์การวิเคราะห์ล่าสุด
              </h3>
            </div>
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b">
                <tr>
                  <th className="px-4 py-2">จุดตรวจวัด</th>
                  <th className="px-4 py-2">ข้อมูลนำเข้า (Input)</th>
                  <th className="px-4 py-2">ระดับความเสี่ยง</th>
                  <th className="px-4 py-2 text-right">ความมั่นใจ</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {aiResults.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">{row.name}</div>
                      <div className="text-xs text-gray-400">{row.id}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">
                      ระดับ: {row.sensor_level}% • {row.img_status}
                    </td>
                    <td className="px-4 py-3">
                      {getRiskBadge(row.prediction)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-mono font-bold ${
                        row.conf > 90 ? 'text-green-600' : row.conf > 70 ? 'text-yellow-600' : 'text-red-500'
                      }`}>
                        {row.conf}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedModelDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-500" />
                  {selectedModelDetail.name}
                </h3>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full mt-1 inline-block">
                  {selectedModelDetail.type}
                </span>
              </div>
              <button onClick={() => setShowDetailModal(false)} className="text-gray-400 hover:text-gray-600"><X/></button>
            </div>
            
            <div className="space-y-4 text-sm">
              <div className="bg-gray-50 p-3 rounded-lg border">
                <p className="text-gray-600 italic">"{selectedModelDetail.description}"</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">ความแม่นยำ (Accuracy)</label>
                  <p className="text-lg font-bold text-gray-800">{selectedModelDetail.accuracy}%</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">เวลาตอบสนอง (Latency)</label>
                  <p className="text-lg font-bold text-gray-800">{selectedModelDetail.latency}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">อัพเดทล่าสุด</label>
                  <p className="text-gray-800">{selectedModelDetail.updated}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">สถานะ</label>
                  <p className={`font-bold ${selectedModelDetail.status === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
                    {selectedModelDetail.status === 'active' ? 'กำลังใช้งาน' : 'ไม่ได้ใช้งาน'}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">ฟีเจอร์ที่ใช้งาน (Input Features)</label>
                <div className="flex flex-wrap gap-2">
                  {selectedModelDetail.features?.map((f, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded border border-blue-100 text-xs">{f}</span>
                  ))}
                </div>
              </div>

               <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">ข้อมูลเทรนโมเดล (Training Dataset)</label>
                <div className="flex items-center gap-2 text-gray-700 bg-gray-50 p-2 rounded">
                  <Database className="w-4 h-4 text-gray-400" />
                  {selectedModelDetail.dataset}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t flex justify-end gap-2">
              <button 
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm"
              >
                ปิด
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add/Edit Model Modal */}
      {showModelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">
                {editingModel ? 'แก้ไขโมเดล' : 'นำเข้าโมเดลใหม่'}
              </h3>
              <button onClick={() => setShowModelModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5"/></button>
            </div>
            
            <form onSubmit={handleSaveModel} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อโมเดล *</label>
                  <input type="text" value={modelForm.name} onChange={e => setModelForm({...modelForm, name: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="เช่น FloodGuard-v3.0" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ประเภท *</label>
                  <select value={modelForm.type} onChange={e => setModelForm({...modelForm, type: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                    <option value="CNN-LSTM">CNN-LSTM</option>
                    <option value="RandomForest">Random Forest</option>
                    <option value="Transformer">Transformer</option>
                    <option value="Regression">Regression</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ความแม่นยำ (%)</label>
                  <input type="number" step="0.1" value={modelForm.accuracy} onChange={e => setModelForm({...modelForm, accuracy: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 border rounded-lg" placeholder="0.0" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
                <textarea rows="2" value={modelForm.description} onChange={e => setModelForm({...modelForm, description: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" placeholder="อธิบายจุดเด่นหรือกรณีการใช้งาน..." />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">ขนาด Dataset</label>
                   <input type="text" value={modelForm.dataset} onChange={e => setModelForm({...modelForm, dataset: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg" placeholder="เช่น 50,000 ตัวอย่าง" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">เวลาตอบสนอง (Latency)</label>
                   <input type="text" value={modelForm.latency} onChange={e => setModelForm({...modelForm, latency: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg" placeholder="เช่น 20ms" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ฟีเจอร์ที่ใช้ (คั่นด้วยจุลภาค)</label>
                <input type="text" value={modelForm.features} onChange={e => setModelForm({...modelForm, features: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" placeholder="ระดับน้ำ, ความเร็ว, ภาพ, ฝน..." />
              </div>

              {!editingModel && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ไฟล์โมเดล</label>
                  <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center text-xs text-gray-500 cursor-pointer hover:bg-gray-50">
                    <Upload className="w-5 h-5 mx-auto mb-1 text-gray-400" /> อัพโหลดไฟล์ .h5 / .pkl
                  </div>
                </div>
              )}

              <div className="pt-4 flex gap-3 border-t mt-4">
                <button type="button" onClick={() => setShowModelModal(false)} className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm font-medium">ยกเลิก</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center justify-center gap-2">
                  <Save className="w-4 h-4" /> {editingModel ? 'บันทึกแก้ไข' : 'เพิ่มโมเดล'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default AIPage;
