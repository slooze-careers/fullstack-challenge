'use client';

import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const testAccounts = [
  { email: 'admin@slooze.com', password: 'admin123', role: 'ADMIN', country: 'INDIA' },
  { email: 'captain.marvel@slooze.com', password: 'manager123', role: 'MANAGER', country: 'INDIA' },
  { email: 'captain.america@slooze.com', password: 'manager123', role: 'MANAGER', country: 'AMERICA' },
  { email: 'thanos@slooze.com', password: 'member123', role: 'MEMBER', country: 'INDIA' },
  { email: 'travis@slooze.com', password: 'member123', role: 'MEMBER', country: 'AMERICA' },
];

export default function LoginPage() {
  const { user, login: authLogin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showTestAccounts, setShowTestAccounts] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleLogin = async (e?: React.FormEvent, testEmail?: string, testPassword?: string) => {
    if (e) e.preventDefault();

    const loginEmail = testEmail || email;
    const loginPassword = testPassword || password;

    try {
      setIsSubmitting(true);
      await authLogin(loginEmail, loginPassword);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (user) {
    return null; // Will redirect
  }

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen relative overflow-hidden ${isDark ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900' : 'bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50'}`}>
      {/* Animated background elements */}
      {isDark && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-cyan-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
      )}
      {!isDark && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Theme Toggle */}
          <div className="absolute top-4 right-4">
            <button
              onClick={toggleTheme}
              className={`px-4 py-2 rounded-lg font-semibold transition ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-900'}`}
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>

          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <h1 className={`text-6xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>🍕 Slooze</h1>
            <p className={isDark ? 'text-xl text-slate-400' : 'text-xl text-slate-600'}>Food Ordering Excellence</p>
          </div>

          {/* Login Card */}
          <div className={`${isDark ? 'bg-slate-800/50 border-slate-700 backdrop-blur-lg' : 'bg-white border-slate-200'} rounded-3xl shadow-2xl p-8 border`}>
            <h2 className={`text-3xl font-bold mb-6 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>Welcome Back</h2>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition ${isDark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:ring-teal-500 focus:ring-offset-slate-800' : 'bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-orange-500 focus:ring-offset-white'} border`}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition ${isDark ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:ring-teal-500 focus:ring-offset-slate-800' : 'bg-slate-100 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-orange-500 focus:ring-offset-white'} border`}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 text-white font-semibold rounded-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${isDark ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700' : 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600'}`}
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Test Accounts Toggle */}
            <div className={`mt-6 pt-6 ${isDark ? 'border-slate-700' : 'border-slate-300'} border-t`}>
              <button
                onClick={() => setShowTestAccounts(!showTestAccounts)}
                className={`w-full text-center text-sm transition ${isDark ? 'text-slate-400 hover:text-slate-300' : 'text-slate-600 hover:text-slate-700'}`}
              >
                {showTestAccounts ? '▲ Hide' : '▼ View'} Test Accounts for Demo
              </button>

              {showTestAccounts && (
                <div className="mt-4 space-y-2 max-h-64 overflow-y-auto">
                  {testAccounts.map((account, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleLogin(undefined, account.email, account.password)}
                      className={`w-full text-left p-3 rounded-lg transition group ${isDark ? 'bg-slate-700/50 hover:bg-slate-600/50' : 'bg-slate-100 hover:bg-slate-200'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{account.email}</p>
                          <div className="flex gap-2 mt-1">
                            <span className={`text-xs px-2 py-0.5 rounded ${isDark ? 'bg-teal-500/50 text-teal-100' : 'bg-teal-200 text-teal-800'}`}>
                              {account.role}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded ${isDark ? 'bg-emerald-500/50 text-emerald-100' : 'bg-emerald-200 text-emerald-800'}`}>
                              {account.country}
                            </span>
                          </div>
                        </div>
                        <span className={isDark ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-600 group-hover:text-slate-700'}>
                          →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <p className={`text-center text-sm mt-6 ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
            Powered by Role-Based Access Control & Country Isolation
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
