import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // ตรวจสอบว่ามี session อยู่หรือไม่
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (username, password) => {
    // จำลองการ login
    const users = [
      { id: 1, username: 'admin', password: 'admin123', name: 'ผู้ดูแลระบบ', email: 'admin@crru.ac.th', role: 'admin', avatar: null },
    ];

    const foundUser = users.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      const userData = {
        id: foundUser.id,
        username: foundUser.username,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        avatar: foundUser.avatar
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // อัปเดตข้อมูล user
  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  // อัปเดตชื่อ
  const updateName = (newName) => {
    updateUser({ name: newName });
  };

  // อัปเดตอีเมล
  const updateEmail = (newEmail) => {
    updateUser({ email: newEmail });
  };

  // อัปเดตรูปโปรไฟล์
  const updateAvatar = (avatarUrl) => {
    updateUser({ avatar: avatarUrl });
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser,
    updateName,
    updateEmail,
    updateAvatar
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
