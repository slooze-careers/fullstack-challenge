'use client';

import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { gql, useQuery } from '@apollo/client';
import Link from 'next/link';

const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id
      name
      description
      image
      country
      menuItems {
        id
        name
        description
        price
      }
    }
  }
`;

export default function RestaurantsPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const router = useRouter();
  const { data, loading, error } = useQuery(GET_RESTAURANTS);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  const getCountryFlag = (country: string) => {
    return country === 'INDIA' ? '🇮🇳' : '🇺🇸';
  };

  // Filter restaurants by country (Admin sees all, others see only their country)
  const filteredRestaurants = data?.restaurants?.filter((restaurant: any) => 
    user.role === 'ADMIN' || restaurant.country === user.country
  ) || [];

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950' : 'bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50'}`}>
      {/* Header */}
      <nav className={`${isDark ? 'bg-slate-900/50 border-slate-700' : 'bg-white/60 border-teal-200'} backdrop-blur-lg border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className={`text-2xl font-bold ${isDark ? 'text-white hover:text-teal-300' : 'text-teal-900 hover:text-emerald-600'} transition`}>
              🍕 Slooze
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className={isDark ? 'text-teal-300 hover:text-white transition' : 'text-teal-600 hover:text-emerald-600 transition'}>
                Dashboard
              </Link>
              <Link href="/orders" className={isDark ? 'text-teal-300 hover:text-white transition' : 'text-teal-600 hover:text-emerald-600 transition'}>
                Orders
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>🍽️ Restaurants</h1>
          <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
            {user.role === 'ADMIN' 
              ? 'Viewing all restaurants across all countries' 
              : `Showing restaurants in ${getCountryFlag(user.country)} ${user.country}`}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className={`inline-block animate-spin rounded-full h-12 w-12 border-b-2 ${isDark ? 'border-white' : 'border-slate-900'}`}></div>
            <p className={`${isDark ? 'text-white' : 'text-slate-900'} mt-4`}>Loading restaurants...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className={`${isDark ? 'bg-red-900/20 border-red-700' : 'bg-red-100 border-red-300'} rounded-2xl p-6 border`}>
            <p className={isDark ? 'text-red-200' : 'text-red-800'}>Error: {error.message}</p>
          </div>
        )}

        {/* Restaurants Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant: any) => (
              <div
                key={restaurant.id}
                className={`${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl overflow-hidden border hover:shadow-xl transition group`}
              >
                {/* Restaurant Header */}
                <div className={`${isDark ? 'bg-gradient-to-br from-teal-900/50 to-cyan-900/50' : 'bg-gradient-to-br from-teal-500 to-emerald-500'} p-6`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`text-2xl font-bold ${isDark ? 'text-white group-hover:text-teal-300' : 'text-white group-hover:text-slate-100'} transition`}>
                      {restaurant.name}
                    </h3>
                    <span className="text-2xl">
                      {getCountryFlag(restaurant.country)}
                    </span>
                  </div>
                  {restaurant.description && (
                    <p className={isDark ? 'text-teal-100 text-sm' : 'text-white text-sm'}>{restaurant.description}</p>
                  )}
                  <div className="mt-2">
                    <span className={`px-3 py-1 ${isDark ? 'bg-teal-500/50' : 'bg-teal-600/50'} rounded-full text-xs text-white`}>
                      {restaurant.country}
                    </span>
                  </div>
                </div>

                {/* Menu Items */}
                <div className={`p-6 ${isDark ? 'bg-slate-900/30' : 'bg-white'}`}>
                  <h4 className={`${isDark ? 'text-white' : 'text-slate-900'} font-semibold mb-4`}>📋 Menu Items</h4>
                  {restaurant.menuItems.length > 0 ? (
                    <div className="space-y-3">
                      {restaurant.menuItems.map((item: any) => (
                        <div
                          key={item.id}
                          className={`${isDark ? 'bg-slate-800/50 hover:bg-slate-700/50' : 'bg-slate-50 hover:bg-slate-100'} rounded-lg p-3 transition`}
                        >
                          <div className="flex items-start justify-between mb-1">
                            <h5 className={`${isDark ? 'text-white' : 'text-slate-900'} font-medium text-sm`}>{item.name}</h5>
                            <span className={`${isDark ? 'text-teal-300' : 'text-teal-600'} font-semibold text-sm`}>
                              ${item.price.toFixed(2)}
                            </span>
                          </div>
                          <p className={isDark ? 'text-slate-400 text-xs' : 'text-slate-600 text-xs'}>{item.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className={isDark ? 'text-slate-400 text-sm' : 'text-slate-600 text-sm'}>No menu items available</p>
                  )}
                </div>

                {/* Action Button */}
                <div className={`px-6 pb-6 ${isDark ? 'bg-slate-900/30' : 'bg-white'}`}>
                  <button className={`w-full py-3 ${isDark ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700' : 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600'} text-white font-semibold rounded-xl transition transform hover:scale-105`}>
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl p-8 border text-center`}>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>No restaurants available in your country yet.</p>
          </div>
        )}

        {/* Empty State */}
        {data?.restaurants?.length === 0 && (
          <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-white mb-2">No Restaurants Found</h3>
            <p className="text-purple-200">
              {user.role === 'ADMIN' 
                ? 'No restaurants have been added yet' 
                : `No restaurants available in ${user.country}`}
            </p>
          </div>
        )}

        {/* Access Info */}
        <div className="mt-8 bg-blue-500/20 border border-blue-500/50 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-2">ℹ️ Access Information</h3>
          <p className="text-blue-200 text-sm">
            {user.role === 'ADMIN' 
              ? 'As an Admin, you can see restaurants from ALL countries.'
              : `As a ${user.role}, you can only see restaurants from your country (${user.country}).`}
          </p>
        </div>
      </div>
    </div>
  );
}
