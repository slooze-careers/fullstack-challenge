'use client';

import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';
import Link from 'next/link';
import toast from 'react-hot-toast';

const GET_ORDERS = gql`
  query GetOrders {
    myOrders {
      id
      status
      totalAmount
      createdAt
      restaurant {
        name
        country
      }
      orderItems {
        quantity
        menuItem {
          name
          price
        }
      }
    }
  }
`;

const CANCEL_ORDER = gql`
  mutation CancelOrder($orderId: String!) {
    cancelOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

export default function OrdersPage() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();
  const [showPlaceOrder, setShowPlaceOrder] = useState(false);
  const { data, loading, error, refetch } = useQuery(GET_ORDERS);
  const [cancelOrder] = useMutation(CANCEL_ORDER);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const handleCancelOrder = async (orderId: string) => {
    if (!['ADMIN', 'MANAGER'].includes(user?.role || '')) {
      toast.error('Only Admin and Manager can cancel orders');
      return;
    }

    try {
      await cancelOrder({ variables: { orderId } });
      toast.success('Order cancelled successfully');
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel order');
    }
  };

  if (!user) return null;

  const isDark = theme === 'dark';
  const userOrders = data?.myOrders?.filter((order: any) => order.restaurant.country === user.country || user.role === 'ADMIN') || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/50 text-yellow-100';
      case 'CONFIRMED': return 'bg-blue-500/50 text-blue-100';
      case 'DELIVERED': return 'bg-green-500/50 text-green-100';
      case 'CANCELLED': return 'bg-red-500/50 text-red-100';
      default: return 'bg-gray-500/50 text-gray-100';
    }
  };

  const getCountryFlag = (country: string) => {
    return country === 'INDIA' ? '🇮🇳' : '🇺🇸';
  };

  return (
    <div className={isDark ? 'min-h-screen bg-slate-950' : 'min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50'}>
      {/* Header */}
      <nav className={isDark ? 'bg-slate-900 border-b border-slate-800' : 'bg-white/60 backdrop-blur-lg border-b border-teal-200'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-teal-900'} hover:opacity-80 transition`}>
              🍕 Slooze
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className={isDark ? 'text-slate-300 hover:text-white transition' : 'text-teal-600 hover:text-emerald-600 transition'}>
                Dashboard
              </Link>
              <Link href="/restaurants" className={isDark ? 'text-slate-300 hover:text-white transition' : 'text-teal-600 hover:text-emerald-600 transition'}>
                Restaurants
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>📦 My Orders</h1>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
              {user.role === 'ADMIN' 
                ? 'Viewing orders from ALL countries (Admin access)' 
                : `Viewing orders from ${getCountryFlag(user.country)} ${user.country} only`}
            </p>
          </div>
          {(user.role === 'ADMIN' || user.role === 'MANAGER' || user.role === 'MEMBER') && (
            <button
              onClick={() => setShowPlaceOrder(true)}
              className={`px-6 py-3 rounded-xl font-semibold transition ${isDark ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white'}`}
            >
              ✅ Place New Order
            </button>
          )}
        </div>

        {/* Role Info - Only show for order management permissions */}
        {user.role === 'MEMBER' && (
          <div className={`mb-6 ${isDark ? 'bg-blue-900/30 border-blue-700' : 'bg-blue-100 border-blue-300'} border rounded-2xl p-4`}>
            <p className={isDark ? 'text-blue-200' : 'text-blue-800'}>
              📌 As a Member, you can place orders but cannot cancel them. Only Admin and Manager roles can cancel orders.
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            <p className="text-white mt-4">Loading orders...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className={isDark ? 'bg-red-900/30 border-red-700' : 'bg-red-100 border-red-300'} className="border rounded-2xl p-6">
            <p className={isDark ? 'text-red-200' : 'text-red-800'}>Error: {error.message}</p>
          </div>
        )}

        {/* Orders List */}
        {userOrders.length > 0 ? (
          <div className="space-y-4">
            {userOrders.map((order: any) => (
              <div
                key={order.id}
                className={isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} className="rounded-2xl border overflow-hidden"
              >
                <div className="p-6">
                  {/* Order Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-1`}>
                        {order.restaurant.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className={isDark ? 'text-slate-400 text-sm' : 'text-slate-600 text-sm'}>
                          {getCountryFlag(order.restaurant.country)} {order.restaurant.country}
                        </span>
                        <span className={isDark ? 'text-slate-500' : 'text-slate-400'} className="text-sm">
                          • {new Date(parseInt(order.createdAt)).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Order Items */}
                  <div className={`mb-4 space-y-2 p-3 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}>
                    {order.orderItems.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div>
                          <p className={`font-medium text-sm ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{item.menuItem.name}</p>
                          <p className={isDark ? 'text-slate-400 text-xs' : 'text-slate-600 text-xs'}>Quantity: {item.quantity}</p>
                        </div>
                        <p className="text-green-500 font-semibold">
                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className={`flex items-center justify-between pt-4 ${isDark ? 'border-t border-slate-700' : 'border-t border-slate-200'}`}>
                    <div className={isDark ? 'text-slate-200' : 'text-slate-900'}>
                      <span className={isDark ? 'text-slate-400 text-sm mr-2' : 'text-slate-600 text-sm mr-2'}>Total:</span>
                      <span className="text-2xl font-bold">${order.totalAmount.toFixed(2)}</span>
                    </div>
                    
                    {order.status !== 'CANCELLED' && order.status !== 'DELIVERED' && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        disabled={!['ADMIN', 'MANAGER'].includes(user.role)}
                        className={`px-6 py-2 rounded-lg font-semibold transition ${
                          ['ADMIN', 'MANAGER'].includes(user.role)
                            ? isDark ? 'bg-red-900/30 hover:bg-red-900/50 text-red-300' : 'bg-red-100 hover:bg-red-200 text-red-700'
                            : isDark ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className={`text-center py-12 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border rounded-2xl`}>
            <div className="text-6xl mb-4">📦</div>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>No Orders Yet</h3>
            <p className={isDark ? 'text-slate-400 mb-6' : 'text-slate-600 mb-6'}>
              {user.role === 'MEMBER' 
                ? 'You don\'t have permission to place orders. Contact an Admin or Manager.'
                : 'Start ordering delicious food from our restaurants!'}
            </p>
            <Link
              href="/restaurants"
              className={`inline-block px-6 py-3 ${isDark ? 'bg-indigo-900 hover:bg-indigo-800' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'} text-white font-semibold rounded-xl transition`}
            >
              Browse Restaurants
            </Link>
          </div>
        )}

        {/* Place Order Modal */}
        {showPlaceOrder && (
          <div className={`fixed inset-0 ${isDark ? 'bg-black/50' : 'bg-white/50'} flex items-center justify-center z-50 p-4`}>
            <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl shadow-2xl max-w-md w-full p-6 border ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>✅ Place Order</h2>
              <p className={isDark ? 'text-slate-400 mb-4' : 'text-slate-600 mb-4'}>
                This feature is coming soon! For now, you can:
              </p>
              <ul className={`space-y-2 ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-6`}>
                <li>✅ Browse restaurants and view menus</li>
                <li>✅ See restaurant details and menu items</li>
                <li>✅ Track your orders</li>
              </ul>
              <button
                onClick={() => setShowPlaceOrder(false)}
                className={`w-full py-3 rounded-xl font-semibold ${isDark ? 'bg-indigo-900 hover:bg-indigo-800' : 'bg-indigo-600 hover:bg-indigo-700'} text-white transition`}
              >
                Got it!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
