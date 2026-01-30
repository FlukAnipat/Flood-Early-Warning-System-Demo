import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

// SVG Icons
const Icons = {
  User: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Mail: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Lock: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Check: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  X: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Edit: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  Camera: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Shield: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
};

// Email validation
const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

const ProfilePage = () => {
  const { user, updateName, updateEmail, updateAvatar } = useAuth();
  const fileInputRef = useRef(null);
  
  const [name, setName] = useState(user?.name || 'ผู้ดูแลระบบ');
  const [email, setEmail] = useState(user?.email || 'admin@crru.ac.th');
  const [avatar, setAvatar] = useState(user?.avatar || null);
  
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const openModal = (type) => {
    setModalType(type);
    setShowPasswordModal(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setNewEmail('');
    setPasswordError('');
  };

  const closeModal = () => {
    setShowPasswordModal(false);
    setPasswordError('');
  };

  // เปลี่ยนรูปโปรไฟล์
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSuccessMessage('');
        setPasswordError('ขนาดไฟล์ต้องไม่เกิน 5MB');
        setTimeout(() => setPasswordError(''), 3000);
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        setAvatar(imageUrl);
        updateAvatar(imageUrl);
        setSuccessMessage('เปลี่ยนรูปโปรไฟล์เรียบร้อยแล้ว');
        setTimeout(() => setSuccessMessage(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveName = () => {
    if (!name.trim()) {
      return;
    }
    updateName(name);
    setSuccessMessage('บันทึกชื่อเรียบร้อยแล้ว');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const confirmChange = () => {
    if (currentPassword !== 'admin123') {
      setPasswordError('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      return;
    }

    if (modalType === 'email') {
      if (!newEmail) {
        setPasswordError('กรุณากรอกอีเมลใหม่');
        return;
      }
      if (!isValidEmail(newEmail)) {
        setPasswordError('รูปแบบอีเมลไม่ถูกต้อง (เช่น example@gmail.com)');
        return;
      }
      if (newEmail === email) {
        setPasswordError('อีเมลใหม่ต้องไม่เหมือนอีเมลเดิม');
        return;
      }
      setEmail(newEmail);
      updateEmail(newEmail);
      setSuccessMessage('เปลี่ยนอีเมลเรียบร้อยแล้ว');
    } else if (modalType === 'password') {
      if (newPassword.length < 6) {
        setPasswordError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
        return;
      }
      if (newPassword !== confirmPassword) {
        setPasswordError('รหัสผ่านใหม่ไม่ตรงกัน');
        return;
      }
      if (newPassword === currentPassword) {
        setPasswordError('รหัสผ่านใหม่ต้องไม่เหมือนรหัสผ่านเดิม');
        return;
      }
      setSuccessMessage('เปลี่ยนรหัสผ่านเรียบร้อยแล้ว');
    }

    closeModal();
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-start justify-center py-8">
      <div className="w-full max-w-3xl space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative flex items-center gap-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-lg">
              <Icons.User className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">โปรไฟล์</h1>
              <p className="text-blue-200 mt-1">จัดการข้อมูลส่วนตัวและการรักษาความปลอดภัย</p>
            </div>
          </div>
        </div>

        {/* Success/Error Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-2xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icons.Check className="w-5 h-5 text-white" />
            </div>
            <span className="font-medium text-lg">{successMessage}</span>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          {/* Avatar Section */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 text-center border-b">
            {/* Avatar with Edit Button */}
            <div className="relative inline-block">
              <div 
                className="w-32 h-32 rounded-3xl flex items-center justify-center text-white text-5xl font-bold mx-auto shadow-xl overflow-hidden cursor-pointer group"
                style={{ backgroundColor: avatar ? 'transparent' : '#3B82F6' }}
                onClick={handleAvatarClick}
              >
                {avatar ? (
                  <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  name.charAt(0)
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-3xl">
                  <Icons.Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              {/* Edit Badge */}
              <button 
                onClick={handleAvatarClick}
                className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors"
              >
                <Icons.Camera className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            <p className="text-sm text-gray-400 mt-3">คลิกที่รูปเพื่อเปลี่ยน (สูงสุด 5MB)</p>
            
            <h2 className="text-3xl font-bold text-gray-800 mt-4">{name}</h2>
            <p className="text-gray-500 mt-2 text-lg">{email}</p>
            <div className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-blue-100 text-blue-700 rounded-full">
              <Icons.Shield className="w-5 h-5" />
              <span className="font-medium">{user?.role === 'admin' ? 'ผู้ดูแลระบบ' : 'ผู้ใช้งาน'}</span>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8 space-y-8">
            {/* ชื่อ */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Icons.User className="w-5 h-5 text-gray-400" />
                ชื่อผู้ใช้
              </label>
              <div className="flex gap-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 px-5 py-4 text-lg border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="กรอกชื่อ"
                />
                <button
                  onClick={saveName}
                  className="px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 font-semibold transition-colors shadow-lg hover:shadow-xl text-lg"
                >
                  บันทึก
                </button>
              </div>
            </div>

            {/* อีเมล */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Icons.Mail className="w-5 h-5 text-gray-400" />
                อีเมล
              </label>
              <div className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  disabled
                  className="flex-1 px-5 py-4 text-lg border border-gray-200 rounded-2xl bg-gray-50 text-gray-600"
                />
                <button
                  onClick={() => openModal('email')}
                  className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 font-semibold transition-colors flex items-center gap-2 text-lg"
                >
                  <Icons.Edit className="w-5 h-5" />
                  เปลี่ยน
                </button>
              </div>
              <p className="text-sm text-gray-400 mt-2 flex items-center gap-1">
                <Icons.Lock className="w-4 h-4" />
                ต้องยืนยันรหัสผ่านก่อนเปลี่ยน
              </p>
            </div>

            {/* รหัสผ่าน */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Icons.Lock className="w-5 h-5 text-gray-400" />
                รหัสผ่าน
              </label>
              <div className="flex gap-4">
                <input
                  type="password"
                  value="••••••••••"
                  disabled
                  className="flex-1 px-5 py-4 text-lg border border-gray-200 rounded-2xl bg-gray-50 text-gray-600"
                />
                <button
                  onClick={() => openModal('password')}
                  className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 font-semibold transition-colors flex items-center gap-2 text-lg"
                >
                  <Icons.Edit className="w-5 h-5" />
                  เปลี่ยน
                </button>
              </div>
              <p className="text-sm text-gray-400 mt-2 flex items-center gap-1">
                <Icons.Lock className="w-4 h-4" />
                ต้องยืนยันรหัสผ่านก่อนเปลี่ยน
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg mx-4 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Icons.Lock className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {modalType === 'email' ? 'เปลี่ยนอีเมล' : 'เปลี่ยนรหัสผ่าน'}
                </h3>
                <p className="text-gray-500 text-sm">ยืนยันตัวตนเพื่อความปลอดภัย</p>
              </div>
            </div>
            
            {passwordError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-5 flex items-center gap-3">
                <Icons.X className="w-5 h-5 flex-shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">รหัสผ่านปัจจุบัน</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านปัจจุบัน"
                  className="w-full px-5 py-4 text-lg border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>

              {modalType === 'email' ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">อีเมลใหม่</label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full px-5 py-4 text-lg border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">รหัสผ่านใหม่</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="อย่างน้อย 6 ตัวอักษร"
                      className="w-full px-5 py-4 text-lg border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">ยืนยันรหัสผ่านใหม่</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                      className="w-full px-5 py-4 text-lg border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={closeModal}
                className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 font-semibold transition-colors text-lg"
              >
                ยกเลิก
              </button>
              <button
                onClick={confirmChange}
                className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 font-semibold transition-colors shadow-lg text-lg"
              >
                ยืนยัน
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
