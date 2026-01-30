'use client';

import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { gql, useQuery } from '@apollo/client';
import Link from 'next/link';

const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id
      name
      country
    }
  }
`;

const GET_USER_ORDERS = gql`
  query GetOrders {
    myOrders {
      id
      status
      totalAmount
      createdAt
    }
  }
`;

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const { data: restaurantsData } = useQuery(GET_RESTAURANTS);
  const { data: ordersData } = useQuery(GET_USER_ORDERS);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const isDark = theme === 'dark';

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-500';
      case 'MANAGER': return 'bg-blue-500';
      case 'MEMBER': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getCountryFlag = (country: string) => {
    return country === 'INDIA' ? '🇮🇳' : '🇺🇸';
  };

  const getRoleFeatures = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return [
          '✅ View ALL countries',
          '✅ Manage restaurants',
          '✅ Place & cancel orders',
          '✅ Manage payment methods',
          '✅ Full system access'
        ];
      case 'MANAGER':
        return [
          '✅ View own country only',
          '✅ Browse restaurants',
          '✅ Place & cancel orders',
          '❌ No payment management'
        ];
      case 'MEMBER':
        return [
          '✅ View own country only',
          '✅ Browse restaurants',
          '✅ Create cart',
          '❌ Cannot place orders',
          '❌ Cannot cancel orders'
        ];
      default:
        return [];
    }
  };

  return (
    <div className={isDark ? 'min-h-screen bg-slate-950' : 'min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50'}>
      {/* Header */}
      <nav className={isDark ? 'bg-slate-900 border-b border-slate-800' : 'bg-white/60 backdrop-blur-lg border-b border-teal-200'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>🍕 Slooze</h1>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getRoleColor(user.role)}`}>
                  {user.role}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                  {getCountryFlag(user.country)} {user.country}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className={`px-3 py-2 rounded-lg ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'} transition`}
              >
                {isDark ? '☀️ Light' : '🌙 Dark'}
              </button>
              <button
                onClick={logout}
                className={`px-4 py-2 rounded-lg font-semibold transition ${isDark ? 'bg-red-900/30 hover:bg-red-900/50 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'}`}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className={`${isDark ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100'} rounded-2xl p-8 mb-8 border ${isDark ? 'border-slate-700' : 'border-amber-200'}`}>
          <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-amber-900'} mb-2`}>
            Welcome back, {user.firstName}! 👋
          </h2>
          <p className={isDark ? 'text-slate-300 text-lg' : 'text-amber-800 text-lg'}>
            You are logged in as <span className="font-bold">{user.role}</span> with access to <span className="font-bold">{getCountryFlag(user.country)} {user.country}</span> region
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`${isDark ? 'bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-purple-700' : 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-200'} rounded-2xl p-6 border`}>
            <div className={`${isDark ? 'text-purple-300' : 'text-purple-700'} text-sm font-medium mb-2`}>Available Restaurants</div>
            <div className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-purple-900'} mb-2`}>
              {restaurantsData?.restaurants?.length || 0}
            </div>
            <div className={isDark ? 'text-purple-200 text-sm' : 'text-purple-700 text-sm'}>
              {user.role === 'ADMIN' ? 'All countries' : `In ${user.country}`}
            </div>
          </div>

          <div className={`${isDark ? 'bg-gradient-to-br from-teal-900/50 to-cyan-900/50 border-teal-700' : 'bg-gradient-to-br from-teal-100 to-cyan-100 border-teal-300'} rounded-2xl p-6 border`}>
            <div className={`${isDark ? 'text-teal-300' : 'text-teal-700'} text-sm font-medium mb-2`}>Your Orders</div>
            <div className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-teal-900'} mb-2`}>
              {ordersData?.myOrders?.length || 0}
            </div>
            <div className={isDark ? 'text-teal-200 text-sm' : 'text-teal-700 text-sm'}>Total orders placed</div>
          </div>

          <div className={`${isDark ? 'bg-gradient-to-br from-emerald-900/50 to-green-900/50 border-emerald-700' : 'bg-gradient-to-br from-emerald-100 to-green-100 border-emerald-300'} rounded-2xl p-6 border`}>
            <div className={`${isDark ? 'text-emerald-300' : 'text-emerald-700'} text-sm font-medium mb-2`}>Access Level</div>
            <div className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-emerald-900'} mb-2`}>
              {user.role}
            </div>
            <div className={isDark ? 'text-emerald-200 text-sm' : 'text-emerald-700 text-sm'}>Role-based permissions</div>
          </div>
        </div>

        {/* Role Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className={`${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl p-6 border`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>🔐 Your Permissions</h3>
            <ul className="space-y-2">
              {getRoleFeatures(user.role).map((feature, idx) => (
                <li key={idx} className={isDark ? 'text-slate-200 text-sm' : 'text-slate-700 text-sm'}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl p-6 border`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>🌍 Country-Based Access</h3>
            <div className="space-y-4">
              <div>
                <div className={`${isDark ? 'text-slate-400' : 'text-slate-600'} text-sm mb-2`}>Your Access Region:</div>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {getCountryFlag(user.country)} {user.country}
                </div>
              </div>
              {user.role !== 'ADMIN' && (
                <div className={`${isDark ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-100 border-yellow-300'} rounded-lg p-3 border`}>
                  <p className={isDark ? 'text-yellow-200 text-sm' : 'text-yellow-800 text-sm'}>
                    ⚠️ You can only view restaurants and orders from your country
                  </p>
                </div>
              )}
              {user.role === 'ADMIN' && (
                <div className={`${isDark ? 'bg-green-900/20 border-green-700' : 'bg-green-100 border-green-300'} rounded-lg p-3 border`}>
                  <p className={isDark ? 'text-green-200 text-sm' : 'text-green-800 text-sm'}>
                    ✅ As Admin, you have access to all countries
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">🚀 Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/restaurants"
              className="p-6 bg-gradient-to-br from-purple-500/30 to-purple-600/30 rounded-xl hover:from-purple-500/50 hover:to-purple-600/50 transition group"
            >
              <div className="text-4xl mb-3">🍽️</div>
              <div className="text-white font-semibold mb-1">Browse Restaurants</div>
              <div className="text-purple-200 text-sm">Discover delicious food</div>
            </Link>

            <Link
              href="/orders"
              className="p-6 bg-gradient-to-br from-blue-500/30 to-blue-600/30 rounded-xl hover:from-blue-500/50 hover:to-blue-600/50 transition group"
            >
              <div className="text-4xl mb-3">📦</div>
              <div className="text-white font-semibold mb-1">My Orders</div>
              <div className="text-blue-200 text-sm">Track your orders</div>
            </Link>

            {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
              <button className="p-6 bg-gradient-to-br from-green-500/30 to-green-600/30 rounded-xl hover:from-green-500/50 hover:to-green-600/50 transition group">
                <div className="text-4xl mb-3">✅</div>
                <div className="text-white font-semibold mb-1">Place Order</div>
                <div className="text-green-200 text-sm">Create new order</div>
              </button>
            )}

            {user.role === 'ADMIN' && (
              <Link
                href="/payments"
                className="p-6 bg-gradient-to-br from-pink-500/30 to-pink-600/30 rounded-xl hover:from-pink-500/50 hover:to-pink-600/50 transition group"
              >
                <div className="text-4xl mb-3">💳</div>
                <div className="text-white font-semibold mb-1">Payment Methods</div>
                <div className="text-pink-200 text-sm">Admin only</div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
