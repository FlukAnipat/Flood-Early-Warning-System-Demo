import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Newspaper, Search, Plus, RefreshCw, Eye, Edit, Trash2, Pin, PinOff,
  Globe, Smartphone, Layout, Calendar, User, X, Check,
  Send, FileText, AlertTriangle, Lock, ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../components/Pagination';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [viewNews, setViewNews] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      // Mock data - มี sourceType เพื่อแยกระหว่าง API กับ Admin
      const mockNews = [
        // ข่าวจาก API ภายนอก (แก้ไขไม่ได้)
        {
          id: 'api-news-1',
          platform: 'both',
          type: 'emergency',
          sourceType: 'api', // จาก API ภายนอก
          title: 'ประกาศเตือนภัยน้ำท่วมฉุกเฉิน',
          content: 'กรมป้องกันและบรรเทาสาธารณภัยประกาศเตือนภัยน้ำท่วมระดับ 3 ในพื้นที่ลุ่มน้ำกก',
          summary: 'เตือนภัยระดับ 3 พื้นที่ลุ่มน้ำกก',
          source: 'กรมป้องกันและบรรเทาสาธารณภัย',
          externalUrl: 'https://disaster.go.th/news/12345',
          isPublished: true,
          isPinned: true,
          views: 1542,
          createdAt: '2026-01-28T10:00:00Z'
        },
        {
          id: 'api-news-2',
          platform: 'both',
          type: 'warning',
          sourceType: 'api', // จาก API ภายนอก
          title: 'เฝ้าระวังฝนตกหนักใน 24 ชม.',
          content: 'กรมอุตุนิยมวิทยาคาดการณ์ฝนตกหนักถึงหนักมากในพื้นที่ภาคเหนือตอนบน',
          summary: 'เฝ้าระวังฝนตกหนัก',
          source: 'กรมอุตุนิยมวิทยา',
          externalUrl: 'https://tmd.go.th/forecast/warning',
          isPublished: true,
          isPinned: false,
          views: 856,
          createdAt: '2026-01-27T14:30:00Z'
        },
        // ข่าวที่ Admin สร้างเอง (แก้ไขได้)
        {
          id: 'admin-news-1',
          platform: 'app',
          type: 'announcement',
          sourceType: 'admin', // Admin สร้างเอง
          title: '[APP] อัพเดทแอปเวอร์ชันใหม่',
          content: 'ระบบแจ้งเตือนได้รับการปรับปรุงให้แม่นยำขึ้น กรุณาอัพเดทแอปเป็นเวอร์ชันล่าสุด',
          summary: 'อัพเดทระบบแจ้งเตือน',
          source: 'ศูนย์เตือนภัยพิบัติ CRRU',
          isPublished: true,
          isPinned: false,
          views: 320,
          createdAt: '2026-01-25T09:00:00Z'
        },
        {
          id: 'admin-news-2',
          platform: 'web',
          type: 'announcement',
          sourceType: 'admin', // Admin สร้างเอง
          title: '[WEB] รายงานสถานการณ์น้ำประจำสัปดาห์',
          content: 'สรุปสถานการณ์น้ำในพื้นที่จังหวัดเชียงรายประจำสัปดาห์ที่ 4 มกราคม 2569',
          summary: 'รายงานประจำสัปดาห์',
          source: 'ศูนย์เตือนภัยพิบัติ CRRU',
          isPublished: true,
          isPinned: false,
          views: 1205,
          createdAt: '2026-01-26T08:00:00Z'
        },
        {
          id: 'admin-news-3',
          platform: 'both',
          type: 'warning',
          sourceType: 'admin', // Admin สร้างเอง
          title: 'เตือนภัย: ระดับน้ำแม่น้ำกกเพิ่มสูง',
          content: 'ระดับน้ำในแม่น้ำกกมีแนวโน้มเพิ่มสูงขึ้น ประชาชนริมน้ำควรเตรียมพร้อมรับมือ',
          summary: 'ระดับน้ำเพิ่มสูง',
          source: 'ศูนย์เตือนภัยพิบัติ CRRU',
          isPublished: true,
          isPinned: true,
          views: 2500,
          createdAt: '2026-01-29T08:00:00Z'
        }
      ];
      setNews(mockNews);
    } catch (error) {
      toast.error('ไม่สามารถโหลดข้อมูลข่าวสารได้');
    }
    setLoading(false);
  };

  // Filter news
  const filteredNews = news.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       n.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPlatform = platformFilter === 'all' || n.platform === platformFilter;
    const matchType = typeFilter === 'all' || n.type === typeFilter;
    const matchSource = sourceFilter === 'all' || n.sourceType === sourceFilter;
    return matchSearch && matchPlatform && matchType && matchSource;
  }).sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Pagination
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const paginatedNews = filteredNews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const stats = {
    total: news.length,
    apiNews: news.filter(n => n.sourceType === 'api').length,
    adminNews: news.filter(n => n.sourceType === 'admin').length,
    published: news.filter(n => n.isPublished).length,
    pinned: news.filter(n => n.isPinned).length
  };

  // Actions
  const handleTogglePublish = (id) => {
    const item = news.find(n => n.id === id);
    if (item?.sourceType === 'api') {
      toast.error('ไม่สามารถแก้ไขข่าวจาก API ภายนอกได้');
      return;
    }
    setNews(news.map(n => n.id === id ? { ...n, isPublished: !n.isPublished } : n));
    toast.success(item?.isPublished ? 'ยกเลิกการเผยแพร่' : 'เผยแพร่ข่าวแล้ว');
  };

  const handleTogglePin = (id) => {
    setNews(news.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
    const item = news.find(n => n.id === id);
    toast.success(item?.isPinned ? 'ยกเลิกปักหมุด' : 'ปักหมุดข่าวแล้ว');
  };

  const handleDeleteNews = (id) => {
    const item = news.find(n => n.id === id);
    if (item?.sourceType === 'api') {
      toast.error('ไม่สามารถลบข่าวจาก API ภายนอกได้');
      return;
    }
    if (window.confirm('ยืนยันการลบข่าวนี้?')) {
      setNews(news.filter(n => n.id !== id));
      toast.success('ลบข่าวเรียบร้อย');
    }
  };

  const handleEditNews = (item) => {
    if (item.sourceType === 'api') {
      toast.error('ไม่สามารถแก้ไขข่าวจาก API ภายนอกได้');
      return;
    }
    setEditingNews(item);
    setShowModal(true);
  };

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'app': return <Smartphone className="w-4 h-4" />;
      case 'web': return <Globe className="w-4 h-4" />;
      default: return <Layout className="w-4 h-4" />;
    }
  };

  const getPlatformLabel = (platform) => {
    switch(platform) {
      case 'app': return 'Mobile App';
      case 'web': return 'Website';
      default: return 'ทั้งสองแพลตฟอร์ม';
    }
  };

  const getPlatformColor = (platform) => {
    switch(platform) {
      case 'app': return 'bg-purple-100 text-purple-700';
      case 'web': return 'bg-blue-100 text-blue-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'emergency': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'announcement': return <FileText className="w-4 h-4 text-blue-500" />;
      default: return <FileText className="w-4 h-4 text-blue-500" />;
    }
  };

  const getTypeLabel = (type) => {
    switch(type) {
      case 'emergency': return 'ฉุกเฉิน';
      case 'warning': return 'เตือนภัย';
      case 'announcement': return 'ประชาสัมพันธ์';
      default: return 'ประชาสัมพันธ์';
    }
  };

  const isEditable = (item) => item.sourceType === 'admin';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📰 จัดการข่าวสาร</h1>
          <p className="text-gray-500">ข่าว API = อ่านอย่างเดียว | ข่าว Admin = แก้ไขได้</p>
        </div>
        <button
          onClick={() => { setEditingNews(null); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-5 h-5" />
          สร้างข่าวใหม่
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">ทั้งหมด</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-orange-100">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-orange-500" />
            <p className="text-sm text-gray-500">จาก API</p>
          </div>
          <p className="text-2xl font-bold text-orange-600">{stats.apiNews}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-blue-100">
          <div className="flex items-center gap-2">
            <Edit className="w-4 h-4 text-blue-500" />
            <p className="text-sm text-gray-500">Admin สร้าง</p>
          </div>
          <p className="text-2xl font-bold text-blue-600">{stats.adminNews}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
          <p className="text-sm text-gray-500">เผยแพร่</p>
          <p className="text-2xl font-bold text-green-600">{stats.published}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-purple-100">
          <p className="text-sm text-gray-500">ปักหมุด</p>
          <p className="text-2xl font-bold text-purple-600">{stats.pinned}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ค้นหาข่าว..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">แหล่งทั้งหมด</option>
            <option value="api">🔒 จาก API</option>
            <option value="admin">✏️ Admin สร้าง</option>
          </select>

          {/* Platform Filter */}
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">แพลตฟอร์มทั้งหมด</option>
            <option value="app">📱 Mobile App</option>
            <option value="web">🌐 Website</option>
            <option value="both">📱🌐 ทั้งคู่</option>
          </select>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">ประเภททั้งหมด</option>
            <option value="emergency">🚨 ฉุกเฉิน</option>
            <option value="warning">⚠️ เตือนภัย</option>
            <option value="announcement">📢 ประชาสัมพันธ์</option>
          </select>

          <button onClick={fetchNews} className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* News List */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-sm">
            กำลังโหลด...
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-sm">
            ไม่พบข่าวสาร
          </div>
        ) : (
          paginatedNews.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-white rounded-xl shadow-sm border overflow-hidden ${
                item.isPinned ? 'border-orange-200 bg-orange-50/30' : 'border-gray-100'
              } ${!item.isPublished ? 'opacity-60' : ''}`}
            >
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Image (if exists) */}
                  {item.imageUrl && (
                    <div className="w-full md:w-48 h-48 md:h-auto shrink-0">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    </div>
                  )}
                  
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {/* Source Type Badge */}
                        {item.sourceType === 'api' ? (
                          <span className="flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full border border-orange-200">
                            <Lock className="w-3 h-3" /> API (อ่านอย่างเดียว)
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full border border-blue-200">
                            <Edit className="w-3 h-3" /> Admin (แก้ไขได้)
                          </span>
                        )}
                        {item.isPinned && (
                          <span className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                            <Pin className="w-3 h-3" /> ปักหมุด
                          </span>
                        )}
                        <span className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full ${getPlatformColor(item.platform)}`}>
                          {getPlatformIcon(item.platform)}
                          {getPlatformLabel(item.platform)}
                        </span>
                        <span className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {getTypeIcon(item.type)}
                          {getTypeLabel(item.type)}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          item.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {item.isPublished ? '✅ เผยแพร่' : '📝 ฉบับร่าง'}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-semibold text-gray-800 mb-1 text-lg">{item.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 md:line-clamp-3 mb-3">{item.content}</p>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {item.source}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(item.createdAt).toLocaleDateString('th-TH')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {item.views.toLocaleString()} views
                        </span>
                        {item.externalUrl && (
                          <a 
                            href={item.externalUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-500 hover:text-blue-600"
                          >
                            <ExternalLink className="w-3 h-3" />
                            ลิงก์ต้นทาง
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => setViewNews(item)}
                        className="flex-1 px-3 py-1.5 text-sm bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-2"
                      >
                        <Eye className="w-4 h-4" /> ดูรายละเอียด
                      </button>
                      
                      {isEditable(item) && (
                        <>
                          <button
                            onClick={() => handleEditNews(item)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="แก้ไข"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleTogglePin(item.id)}
                            className={`p-1.5 rounded-lg ${item.isPinned ? 'text-yellow-600 bg-yellow-50' : 'text-gray-400 hover:bg-gray-50'}`}
                            title={item.isPinned ? 'ยกเลิกปักหมุด' : 'ปักหมุด'}
                          >
                            <Pin className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteNews(item.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                            title="ลบ"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredNews.length}
        itemsPerPage={itemsPerPage}
      />

      {/* Legend */}
      <div className="bg-blue-50 rounded-xl p-4">
        <h3 className="font-medium text-blue-800 mb-2">📰 การจัดการข่าว</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-orange-500" /> <strong>API</strong> = ดึงจากภายนอก (อ่านอย่างเดียว)</span>
          <span className="flex items-center gap-2"><Edit className="w-4 h-4 text-blue-500" /> <strong>Admin</strong> = สร้างเอง (แก้ไข/ลบได้)</span>
        </div>
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <NewsModal
            news={editingNews}
            onClose={() => { setShowModal(false); setEditingNews(null); }}
            onSave={(data) => {
              if (editingNews) {
                setNews(news.map(n => n.id === editingNews.id ? { ...n, ...data } : n));
                toast.success('อัพเดทข่าวเรียบร้อย');
              } else {
                const newNews = {
                  id: `admin-news-${Date.now()}`,
                  ...data,
                  sourceType: 'admin', // ข่าวที่ Admin สร้างเอง
                  isPublished: false,
                  isPinned: false,
                  views: 0,
                  createdAt: new Date().toISOString()
                };
                setNews([newNews, ...news]);
                toast.success('สร้างข่าวเรียบร้อย');
              }
              setShowModal(false);
              setEditingNews(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* View Modal */}
      <AnimatePresence>
        {viewNews && (
          <ViewNewsModal
            news={viewNews}
            onClose={() => setViewNews(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// News Create/Edit Modal
const NewsModal = ({ news, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    platform: news?.platform || 'both',
    type: news?.type || 'announcement',
    title: news?.title || '',
    content: news?.content || '',
    summary: news?.summary || '',
    source: news?.source || 'ศูนย์เตือนภัย CRRU',
    imageUrl: news?.imageUrl || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      toast.error('กรุณากรอกหัวข้อและเนื้อหา');
      return;
    }
    onSave(formData);
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, imageUrl: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl w-full max-w-lg my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">
              {news ? 'แก้ไขข่าว' : 'สร้างข่าวใหม่'}
            </h2>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">แพลตฟอร์ม</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              >
                <option value="app">📱 Mobile App</option>
                <option value="web">🌐 Website</option>
                <option value="both">📱🌐 ทั้งคู่</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">ประเภท</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              >
                <option value="emergency">🚨 ฉุกเฉิน</option>
                <option value="warning">⚠️ เตือนภัย</option>
                <option value="announcement">📢 ประชาสัมพันธ์</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">หัวข้อ *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              placeholder="หัวข้อข่าว"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">เนื้อหา *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              placeholder="รายละเอียดข่าว..."
            />
          </div>

          {/* Image Section */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">รูปภาพประกอบ</label>
            
            {formData.imageUrl ? (
              <div className="relative">
                <img 
                  src={formData.imageUrl} 
                  alt="Preview" 
                  className="w-full h-40 object-cover rounded-lg border border-gray-200"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 space-y-3">
                {/* File Upload */}
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData({ ...formData, imageUrl: reader.result });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
                  />
                </div>
                
                {/* Or URL */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-gray-200"></div>
                  <span className="text-xs text-gray-400">หรือ</span>
                  <div className="flex-1 h-px bg-gray-200"></div>
                </div>
                
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  placeholder="วาง URL รูปภาพ"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">สรุปสั้นๆ</label>
            <input
              type="text"
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              placeholder="สรุปข่าวสั้นๆ"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">แหล่งที่มา</label>
            <input
              type="text"
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              placeholder="แหล่งที่มาของข่าว"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              {news ? 'บันทึก' : 'สร้างข่าว'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// View News Modal
const ViewNewsModal = ({ news, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 bg-blue-50 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">👁️ READ - ดูข่าว</h2>
            <button onClick={onClose} className="p-2 hover:bg-blue-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {/* Source Type */}
            {news.sourceType === 'api' ? (
              <span className="flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
                <Lock className="w-3 h-3" /> จาก API ภายนอก
              </span>
            ) : (
              <span className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                <Edit className="w-3 h-3" /> Admin สร้าง
              </span>
            )}
            <span className={`px-3 py-1 text-sm rounded-full ${
              news.platform === 'app' ? 'bg-purple-100 text-purple-700' :
              news.platform === 'web' ? 'bg-blue-100 text-blue-700' :
              'bg-green-100 text-green-700'
            }`}>
              {news.platform === 'app' ? '📱 App' : news.platform === 'web' ? '🌐 Web' : '📱🌐 Both'}
            </span>
            <span className={`px-3 py-1 text-sm rounded-full ${
              news.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
            }`}>
              {news.isPublished ? '✅ เผยแพร่แล้ว' : '📝 ฉบับร่าง'}
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-800">{news.title}</h3>
          
          <p className="text-gray-600 whitespace-pre-wrap">{news.content}</p>

          <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
            <span>📅 {new Date(news.createdAt).toLocaleString('th-TH')}</span>
            <span>👁️ {news.views.toLocaleString()} views</span>
            <span>📝 {news.source}</span>
          </div>

          {news.externalUrl && (
            <a 
              href={news.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-500 hover:text-blue-600"
            >
              <ExternalLink className="w-4 h-4" />
              ดูข่าวต้นทาง
            </a>
          )}
        </div>

        <div className="p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200"
          >
            ปิด
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default NewsPage;
