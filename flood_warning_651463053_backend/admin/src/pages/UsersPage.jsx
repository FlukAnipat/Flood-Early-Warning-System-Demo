import { useState, useEffect } from 'react';
import { 
  Users,
  Search,
  Plus,
  RefreshCw,
  Edit,
  Trash,
  MoreVertical,
  Shield,
  ShieldCheck,
  Eye,
  UserCheck,
  UserX,
  Smartphone,
  Globe,
  X
} from 'lucide-react';
import { usersApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [menuOpen, setMenuOpen] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const itemsPerPage = 10;
  const { user: currentUser, hasPermission } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    role: 'viewer',
    department: '',
    platform: 'both' // app, web, both
  });

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, currentPage, searchQuery]);

  const fetchUsers = async () => {
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage
      };
      if (roleFilter) params.role = roleFilter;
      if (searchQuery) params.search = searchQuery;
      
      const response = await usersApi.getAll(params);
      setUsers(response.data.data);
      setTotalPages(response.data.pagination?.totalPages || 1);
      setTotalUsers(response.data.pagination?.total || 0);
    } catch (error) {
      toast.error('ไม่สามารถโหลดข้อมูลได้');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const submitData = { ...formData };
      
      // Handle platforms array for API
      if (formData.platform === 'both') {
        submitData.platforms = ['app', 'web'];
      } else if (formData.platform === 'app') {
        submitData.platforms = ['app'];
      } else if (formData.platform === 'web') {
        submitData.platforms = ['web'];
      }
      
      if (editUser) {
        await usersApi.update(editUser.id, submitData);
        toast.success('อัพเดทผู้ใช้สำเร็จ');
      } else {
        await usersApi.create(submitData);
        toast.success('เพิ่มผู้ใช้สำเร็จ');
      }
      setShowAddModal(false);
      setEditUser(null);
      resetForm();
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email,
      password: '',
      role: user.role,
      department: user.department || '',
      platform: user.platforms && user.platforms.length === 2 ? 'both' : 
               user.platforms && user.platforms.includes('app') ? 'app' : 'web'
    });
    setShowAddModal(true);
    setMenuOpen(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('ต้องการลบผู้ใช้นี้?')) return;
    
    try {
      await usersApi.delete(id);
      fetchUsers();
      toast.success('ลบผู้ใช้สำเร็จ');
    } catch (error) {
      toast.error(error.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
    setMenuOpen(null);
  };

  const handleToggleActive = async (user) => {
    try {
      await usersApi.update(user.id, { isActive: !user.isActive });
      fetchUsers();
      toast.success('อัพเดทสำเร็จ');
    } catch (error) {
      toast.error('เกิดข้อผิดพลาด');
    }
    setMenuOpen(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      username: '',
      email: '',
      password: '',
      role: 'viewer',
      department: '',
      platform: 'both'
    });
  };

  const filteredUsers = users; // Remove client-side filtering since API handles it

  // Pagination is now handled by API
  const paginatedUsers = users;

  // Count by platform
  const appUsers = users.filter(u => u.platforms && (u.platforms.includes('app') || u.platforms.length === 2)).length;
  const webUsers = users.filter(u => u.platforms && (u.platforms.includes('web') || u.platforms.length === 2)).length;

  const getRoleBadge = (role) => {
    const styles = {
      admin: 'bg-purple-100 text-purple-700',
      operator: 'bg-blue-100 text-blue-700',
      viewer: 'bg-gray-100 text-gray-700'
    };
    const labels = {
      admin: 'ผู้ดูแลระบบ',
      operator: 'เจ้าหน้าที่',
      viewer: 'บุคคลทั่วไป'
    };
    
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[role] || 'bg-gray-100'}`}>
        {labels[role] || role}
      </span>
    );
  };

  const getPlatformBadge = (platforms) => {
    if (!platforms || platforms.length === 0) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-600 rounded text-xs">
          ไม่มีข้อมูล
        </span>
      );
    }
    
    if (platforms.length === 2 || (platforms.includes('app') && platforms.includes('web'))) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-600 rounded text-xs">
          <Smartphone className="w-3 h-3" />
          <Globe className="w-3 h-3" />
          App + Web
        </span>
      );
    }
    
    if (platforms.includes('app')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 rounded text-xs">
          <Smartphone className="w-3 h-3" />
          App
        </span>
      );
    }
    
    if (platforms.includes('web')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">
          <Globe className="w-3 h-3" />
          Web
        </span>
      );
    }
    
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-600 rounded text-xs">
        ไม่มีข้อมูล
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">ผู้ใช้งาน</h1>
          <p className="text-sm text-gray-500">จัดการผู้ใช้และสิทธิ์การเข้าถึง</p>
        </div>
        {hasPermission('manage_users') && (
          <button 
            onClick={() => { resetForm(); setEditUser(null); setShowAddModal(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            เพิ่มผู้ใช้
          </button>
        )}
      </div>

      {/* Stats - with App/Web counts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{users.length}</p>
              <p className="text-sm text-gray-500">ทั้งหมด</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{appUsers}</p>
              <p className="text-sm text-gray-500">ใช้ App</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{webUsers}</p>
              <p className="text-sm text-gray-500">ใช้ Web</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.isActive).length}</p>
              <p className="text-sm text-gray-500">ใช้งานอยู่</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาผู้ใช้..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
          
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
          >
            <option value="">ทุกบทบาท</option>
            <option value="admin">ผู้ดูแลระบบ</option>
            <option value="operator">เจ้าหน้าที่</option>
            <option value="viewer">บุคคลทั่วไป</option>
          </select>
          
          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            รีเฟรช
          </button>
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {/* List Items */}
        <div className="divide-y divide-gray-100">
          {paginatedUsers.map((user) => (
            <div key={user.id} className={`p-4 hover:bg-gray-50 ${!user.isActive ? 'opacity-50' : ''}`}>
              <div className="flex items-center justify-between gap-4">
                {/* User Info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate">{user.name}</p>
                    <p className="text-sm text-gray-500 truncate">{user.email}</p>
                  </div>
                </div>

                {/* Role Badge */}
                <div className="hidden sm:block">
                  {getRoleBadge(user.role)}
                </div>

                {/* Platform Badge */}
                <div className="hidden md:block">
                  {getPlatformBadge(user.platforms)}
                </div>

                {/* Status */}
                <div className="hidden sm:block">
                  {user.isActive ? (
                    <span className="inline-flex items-center gap-1 text-xs text-green-600">
                      <UserCheck className="w-3 h-3" />
                      ใช้งาน
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                      <UserX className="w-3 h-3" />
                      ปิด
                    </span>
                  )}
                </div>

                {/* Action Buttons - Always Visible */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEdit(user)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="แก้ไข"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleToggleActive(user)}
                    className={`p-2 rounded-lg transition-colors ${user.isActive ? 'text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'}`}
                    title={user.isActive ? 'ปิดใช้งาน' : 'เปิดใช้งาน'}
                  >
                    {user.isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    disabled={user.id === currentUser?.id}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="ลบ"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Mobile: Show badges below */}
              <div className="flex flex-wrap gap-2 mt-2 sm:hidden">
                {getRoleBadge(user.role)}
                {getPlatformBadge(user.platforms)}
                {user.isActive ? (
                  <span className="text-xs text-green-600">✓ ใช้งาน</span>
                ) : (
                  <span className="text-xs text-gray-400">✗ ปิด</span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {users.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">ไม่พบผู้ใช้</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              แสดง {totalUsers > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} - {Math.min(currentPage * itemsPerPage, totalUsers)} จาก {totalUsers} รายการ
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ก่อนหน้า
              </button>
              
              {/* Show page numbers */}
              {totalPages <= 5 ? (
                // Show all pages if <= 5
                [...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 text-sm rounded ${currentPage === i + 1 ? 'bg-blue-600 text-white' : 'border border-gray-200 hover:bg-gray-50'}`}
                  >
                    {i + 1}
                  </button>
                ))
              ) : (
                // Show smart pagination for > 5 pages
                (() => {
                  const pages = [];
                  const start = Math.max(1, currentPage - 2);
                  const end = Math.min(totalPages, currentPage + 2);
                  
                  if (start > 1) {
                    pages.push(1);
                    if (start > 2) pages.push('...');
                  }
                  
                  for (let i = start; i <= end; i++) {
                    pages.push(i);
                  }
                  
                  if (end < totalPages) {
                    if (end < totalPages - 1) pages.push('...');
                    pages.push(totalPages);
                  }
                  
                  return pages.map((page, index) => 
                    page === '...' ? (
                      <span key={`ellipsis-${index}`} className="px-2 py-1 text-sm text-gray-400">...</span>
                    ) : (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 text-sm rounded ${currentPage === page ? 'bg-blue-600 text-white' : 'border border-gray-200 hover:bg-gray-50'}`}
                      >
                        {page}
                      </button>
                    )
                  );
                })()
              )}
              
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ถัดไป
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => { setShowAddModal(false); setEditUser(null); }}
        >
          <div 
            className="bg-white rounded-lg w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800">
                {editUser ? 'แก้ไขผู้ใช้' : 'เพิ่มผู้ใช้ใหม่'}
              </h3>
              <button 
                onClick={() => { setShowAddModal(false); setEditUser(null); }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">ชื่อผู้ใช้</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    {editUser ? 'รหัสผ่านใหม่' : 'รหัสผ่าน'}
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                    required={!editUser}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">อีเมล</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">บทบาท</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    <option value="viewer">บุคคลทั่วไป</option>
                    <option value="operator">เจ้าหน้าที่</option>
                    <option value="admin">ผู้ดูแลระบบ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">แพลตฟอร์ม</label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({...formData, platform: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  >
                    <option value="both">📱🌐 App + Web (ทั้งหมด)</option>
                    <option value="app">📱 App เท่านั้น</option>
                    <option value="web">🌐 Web เท่านั้น</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">แผนก (ถ้ามี)</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  placeholder="เช่น ปภ.เชียงราย"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); setEditUser(null); }}
                  className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editUser ? 'บันทึก' : 'เพิ่มผู้ใช้'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
