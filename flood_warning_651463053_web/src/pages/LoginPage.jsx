import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    
    if (password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }

    setIsLoading(true);
    
    try {
      // Show "กำลังเข้าสู่ระบบ..." message
      setError('กำลังเข้าสู่ระบบ...');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      const result = await login(email, password);
      if (result.success) {
        setError('เข้าสู่ระบบสำเร็จ');
        setTimeout(() => {
          navigate('/dashboard');
        }, 500);
      } else {
        setError(result.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
      }
    } catch (e) {
      setError('เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setIsLoading(false);
    }
  };

  const fillTestAccount = () => {
    setEmail('admin');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex">
      {/* Left Side - Branding (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          {/* Logo */}
          <div className="mb-12">
            <div className="w-32 h-32 flex items-center justify-center mb-8">
              <img 
                src="/img/logo.png" 
                alt="CRRU Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-5xl xl:text-6xl font-bold text-white mb-4">
              CRRU Flood early
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              warning system
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-md">ระบบเฝ้าระวังน้ำท่วมล่วงหน้า</p>
          </div>
          
          {/* Features */}
          <div className="space-y-6">
            {[
              { icon: '📊', text: 'Dashboard แสดงข้อมูลเรียลไทม์' },
              { icon: '🗺️', text: 'แผนที่แสดงตำแหน่งสถานีตรวจวัด' },
              { icon: '📹', text: 'ดูภาพจากกล้อง CCTV' },
              { icon: '🤖', text: 'AI วิเคราะห์และพยากรณ์น้ำท่วม' },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <p className="text-gray-300 text-lg">{feature.text}</p>
              </div>
            ))}
          </div>
          
          {/* University Badge */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full">
              <span className="text-2xl">🎓</span>
              <span className="text-gray-300 text-sm">มหาวิทยาลัยราชภัฏเชียงราย</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-10">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/30 mx-auto mb-6 overflow-hidden">
              <img 
                src="/img/logo.png" 
                alt="CRRU Logo" 
                className="w-full h-full object-contain p-2"
              />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">CRRU Flood early warning system</h1>
            <p className="text-gray-400">ระบบเฝ้าระวังน้ำท่วมล่วงหน้า</p>
          </div>
          
          {/* Login Card */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">เข้าสู่ระบบ</h2>
              <p className="text-gray-500">ลงชื่อเข้าใช้บัญชีของคุณ</p>
            </div>
            
            {/* Status Message */}
            {error && (
              <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                error.includes('กำลัง') 
                  ? 'bg-blue-50 border border-blue-200' 
                  : error.includes('สำเร็จ') 
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  error.includes('กำลัง') 
                    ? 'bg-blue-100' 
                    : error.includes('สำเร็จ') 
                    ? 'bg-green-100'
                    : 'bg-red-100'
                }`}>
                  {error.includes('กำลัง') ? (
                    <svg className="w-4 h-4 text-blue-600 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  ) : error.includes('สำเร็จ') ? (
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
                <p className={`text-sm font-medium ${
                  error.includes('กำลัง') 
                    ? 'text-blue-600' 
                    : error.includes('สำเร็จ') 
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}>{error}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">อีเมล / ชื่อผู้ใช้</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="กรอกอีเมลหรือชื่อผู้ใช้"
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900"
                  />
                </div>
              </div>
              
              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">รหัสผ่าน</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="กรอกรหัสผ่านของคุณ"
                    className="w-full pl-12 pr-12 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Forgot Password */}
              <div className="text-right">
                <Link to="/forgot-password" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  ลืมรหัสผ่าน?
                </Link>
              </div>
              
              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 disabled:from-blue-400 disabled:to-cyan-400 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 disabled:shadow-none"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>กำลังเข้าสู่ระบบ...</span>
                  </div>
                ) : (
                  'เข้าสู่ระบบ'
                )}
              </button>
            </form>
            
            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-500">
                ยังไม่มีบัญชี?{' '}
                <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
                  สมัครสมาชิก
                </Link>
              </p>
            </div>
            
            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-400">หรือ</span>
              </div>
            </div>
            
            {/* Back to Home */}
            <div className="text-center">
              <Link to="/" className="text-gray-500 hover:text-gray-700 text-sm">
                ← กลับหน้าหลัก
              </Link>
            </div>
          </div>
          
          {/* Demo Account Card */}
          <div className="mt-6 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold mb-1">บัญชีทดสอบ</p>
                <p className="text-gray-300 text-sm mb-3">
                  ชื่อผู้ใช้: <span className="font-mono text-cyan-300">admin</span><br/>
                  รหัสผ่าน: <span className="font-mono text-cyan-300">admin123</span>
                </p>
                <button
                  type="button"
                  onClick={fillTestAccount}
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                >
                  คลิกเพื่อกรอกอัตโนมัติ →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
