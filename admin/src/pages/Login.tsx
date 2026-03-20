import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../api';

export function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 严格要求后台登录角色必须是 ADMIN 以彻底隔离权限
      const res = await adminApi.login({ username, password, role: 'ADMIN' });
      
      // 保存 admin 身份 Token
      localStorage.setItem('admin_token', res.token);
      localStorage.setItem('admin_user', JSON.stringify(res));
      navigate('/');
    } catch (err: any) {
      setError(err.message || '登录失败，请检查账密或网络');
      // // 开发阶段为了防止无后端卡住，可放开回退机制
      // localStorage.setItem('admin_token', 'dev-token');
      // navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl shadow-lg overflow-hidden border border-outline-variant">
        <div className="bg-primary p-8 text-on-primary text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-4">
            <Dumbbell size={32} />
          </div>
          <h1 className="text-2xl font-black tracking-widest uppercase">Kinetic Kids</h1>
          <p className="opacity-80 mt-1 font-medium">后台管理系统 (Admin Panel)</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {error && (
            <div className="bg-error-container text-on-error-container p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-sm font-bold text-on-surface-variant px-1">账号 (管理员/主教练)</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              required
            />
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-bold text-on-surface-variant px-1">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl px-4 py-3 font-medium text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              required
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-on-primary py-3.5 rounded-xl font-bold text-lg shadow-md transition-all active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
          >
            {loading ? '正在验证身份...' : '登录后台'}
          </button>
        </form>
      </div>
    </div>
  );
}
