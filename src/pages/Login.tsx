import React, { useState } from 'react';
import { Dumbbell, Baby, Smartphone, Lock, EyeOff, Eye, ArrowRight, Fingerprint, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import { authApi } from '../api';

interface LoginProps {
  onLogin: (role: 'coach' | 'parent', userData?: any) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [loginType, setLoginType] = useState<'coach' | 'parent'>('coach');
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 处理登录提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('请输入账号和密码');
      setLoading(false);
      return;
    }

    try {
      const response = await authApi.login({
        username: username.trim(),
        password: password,
        role: loginType.toUpperCase(),
      });

      // 保存登录信息到 localStorage
      localStorage.setItem('user', JSON.stringify(response));
      localStorage.setItem('token', response.token);

      onLogin(loginType, response);
    } catch (err: any) {
      setError(err.message || '登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-start overflow-x-hidden relative">
      {/* 背景装饰 */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] aspect-square bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-[-5%] left-[-10%] w-[60%] aspect-square bg-surface-variant/30 rounded-full blur-3xl -z-10"></div>

      {/* 顶部导航栏 */}
      <header className="w-full h-16 flex items-center justify-between px-6 pt-4 z-10">
        <div className="flex items-center gap-2">
          <Dumbbell className="text-primary" size={28} />
          <h1 className="font-black italic text-2xl tracking-tight text-primary">Kinetic Kids</h1>
        </div>
        <div className="text-on-surface-variant text-sm font-medium cursor-pointer">帮助</div>
      </header>

      <main className="w-full max-w-md flex flex-col items-center px-8 pt-12 pb-24 z-10">
        {/* 角色切换标签 */}
        <div className="w-full bg-surface-container-high rounded-full p-1.5 flex mb-12 relative">
          <motion.div 
            className="absolute inset-y-1.5 w-[calc(50%-6px)] bg-primary rounded-full shadow-sm"
            animate={{ left: loginType === 'coach' ? '6px' : 'calc(50% + 0px)' }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
          <button 
            type="button"
            onClick={() => setLoginType('coach')}
            className={`flex-1 py-3 text-sm font-bold z-10 transition-colors duration-300 ${loginType === 'coach' ? 'text-on-primary' : 'text-on-surface-variant'}`}
          >
            教练登录
          </button>
          <button 
            type="button"
            onClick={() => setLoginType('parent')}
            className={`flex-1 py-3 text-sm font-bold z-10 transition-colors duration-300 ${loginType === 'parent' ? 'text-on-primary' : 'text-on-surface-variant'}`}
          >
            家长登录
          </button>
        </div>

        {/* 品牌标识 */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 bg-primary-container rounded-3xl flex items-center justify-center mb-4 transform -rotate-3 shadow-lg">
            <Baby className="text-primary" size={48} />
          </div>
          <h2 className="text-3xl font-black text-on-surface tracking-tighter">少儿体适能管理</h2>
          <p className="text-on-surface-variant text-sm mt-2 opacity-80">开启孩子活力满载的新篇章</p>
        </div>

        {/* 登录表单 */}
        <form className="w-full space-y-5" onSubmit={handleSubmit}>
          {/* 错误提示 */}
          {error && (
            <div className="bg-error-container text-on-error-container px-4 py-3 rounded-xl text-sm font-medium">
              {error}
            </div>
          )}

          {/* 账号输入 */}
          <div className="group relative">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Smartphone className="text-outline" size={20} />
            </div>
            <input 
              className="w-full h-16 bg-surface-container-highest rounded-2xl pl-14 pr-6 border-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all text-on-surface placeholder:text-on-surface-variant placeholder:opacity-50 font-medium outline-none" 
              placeholder={loginType === 'coach' ? '教练账号 (如: coach1)' : '家长账号 (如: parent1)'}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* 密码输入 */}
          <div className="group relative">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Lock className="text-outline" size={20} />
            </div>
            <input 
              className="w-full h-16 bg-surface-container-highest rounded-2xl pl-14 pr-14 border-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all text-on-surface placeholder:text-on-surface-variant placeholder:opacity-50 font-medium outline-none" 
              placeholder="密码 (默认: 123456)" 
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div 
              className="absolute inset-y-0 right-5 flex items-center cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye className="text-outline" size={20} /> : <EyeOff className="text-outline" size={20} />}
            </div>
          </div>

          {/* 选项 */}
          <div className="flex items-center justify-between px-2 pt-2">
            <label className="flex items-center space-x-2 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded bg-surface-container-high border-outline-variant text-primary focus:ring-primary focus:ring-offset-surface" />
              <span className="text-sm text-on-surface-variant font-medium">记住我</span>
            </label>
            <a className="text-sm text-primary font-bold hover:underline" href="#">忘记密码？</a>
          </div>

          {/* 登录按钮 */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-primary text-on-primary rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
          >
            {loading ? '登录中...' : '立即登录'}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        {/* 第三方登录 */}
        <div className="w-full mt-16 flex flex-col items-center">
          <div className="w-full flex items-center gap-4 mb-8">
            <div className="h-[1px] flex-1 bg-outline-variant opacity-20"></div>
            <span className="text-xs text-on-surface-variant font-medium tracking-widest opacity-60">第三方登录 / 快速开始</span>
            <div className="h-[1px] flex-1 bg-outline-variant opacity-20"></div>
          </div>

          <div className="flex gap-8 mb-10">
            <button type="button" className="w-14 h-14 rounded-full bg-[#07C160] flex items-center justify-center hover:bg-[#06ae56] transition-colors active:scale-90 shadow-lg shadow-[#07C160]/20">
              <div className="w-8 h-8 flex items-center justify-center text-white font-bold text-xl">W</div>
            </button>
            <button type="button" className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-container-highest transition-colors active:scale-90">
              <Fingerprint className="text-on-surface-variant" size={24} />
            </button>
            <button type="button" className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-surface-container-highest transition-colors active:scale-90">
              <Smile className="text-on-surface-variant" size={24} />
            </button>
          </div>
        </div>
      </main>

      {/* 底部免责声明 */}
      <footer className="mt-auto pb-8 px-10 text-center z-10">
        <p className="text-[10px] text-on-surface-variant opacity-40 leading-relaxed">
          登录即代表您已阅读并同意《用户服务协议》与《隐私政策》<br/>
          Powered by Kinetic Kids Tech © 2024
        </p>
      </footer>
    </div>
  );
}
