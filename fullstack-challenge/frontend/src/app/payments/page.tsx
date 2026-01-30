'use client';

import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { gql, useQuery } from '@apollo/client';
import Link from 'next/link';
import { useTheme } from '../../contexts/ThemeContext';

const GET_PAYMENT_METHODS = gql`
  query GetPaymentMethods {
    myPaymentMethods {
      id
      cardNumber
      cardHolder
      expiryDate
      isDefault
      createdAt
    }
  }
`;

export default function PaymentsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { theme } = useTheme();
  const { data, loading } = useQuery(GET_PAYMENT_METHODS);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
    if (user?.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (!user || user.role !== 'ADMIN') {
    return null;
  }

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'min-h-screen bg-slate-950' : 'min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}>
      {/* Header */}
      <nav className={isDark ? 'bg-slate-900 border-b border-slate-800' : 'bg-white border-b border-slate-200'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} hover:opacity-80 transition`}>
              🍕 Slooze
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className={isDark ? 'text-slate-300 hover:text-white transition' : 'text-slate-600 hover:text-slate-900 transition'}>
                Dashboard
              </Link>
              <Link href="/restaurants" className={isDark ? 'text-slate-300 hover:text-white transition' : 'text-slate-600 hover:text-slate-900 transition'}>
                Restaurants
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>
            💳 Payment Methods
          </h1>
          <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
            Manage payment methods (Admin only)
          </p>
        </div>

        {/* Admin Warning */}
        <div className={`mb-6 ${isDark ? 'bg-purple-900/30 border-purple-700' : 'bg-purple-100 border-purple-300'} border rounded-2xl p-4`}>
          <p className={isDark ? 'text-purple-200' : 'text-purple-800'}>
            ✨ Payment management is an admin-only feature
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className={isDark ? 'text-slate-300 mt-4' : 'text-slate-700 mt-4'}>Loading payment methods...</p>
          </div>
        )}

        {/* Payment Methods Grid */}
        {data?.myPaymentMethods && data.myPaymentMethods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.myPaymentMethods.map((method: any) => (
              <div
                key={method.id}
                className={`${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl border overflow-hidden hover:shadow-lg transition`}
              >
                <div className={isDark ? 'bg-gradient-to-r from-indigo-900 to-purple-900 p-6' : 'bg-gradient-to-r from-indigo-600 to-purple-600 p-6'}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white text-lg font-semibold">💳 {method.cardHolder}</h3>
                    {method.isDefault && (
                      <span className="px-3 py-1 bg-green-500 rounded-full text-xs text-white font-semibold">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-indigo-100 text-sm">
                    •••• {method.cardNumber.slice(-4)}
                  </p>
                </div>
                <div className="p-6">
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-1`}>Expiry Date</p>
                      <p className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                        {method.expiryDate}
                      </p>
                    </div>
                    <div>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-1`}>Added</p>
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {new Date(parseInt(method.createdAt)).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button className={`w-full py-2 px-4 rounded-lg font-semibold transition ${isDark ? 'bg-red-900/30 hover:bg-red-900/50 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'}`}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className={`text-center py-12 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border rounded-2xl`}>
            <div className="text-6xl mb-4">💳</div>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>No Payment Methods</h3>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
              No payment methods have been added yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
