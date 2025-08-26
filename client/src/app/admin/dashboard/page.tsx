'use client';

import { useState, useEffect, useCallback } from 'react';
import { LogOut } from 'lucide-react';
import AdminLogin from '../../../components/AdminLogin/AdminLogin';
import DashboardHeader from '../components/DashboardHeader';
import NavTabs from '../components/NavTabs';
import DashboardSection from '../components/DashboardSection';
import UsersSection from '../components/UsersSection';
import PartnersSection from '../components/PartnersSection';
import AddressesSection from '../components/AddressesSection';
import MealsSection from '../components/MealsSection';
import OrdersSection from '../components/OrdersSection';
import PaymentsSection from '../components/PaymentsSection';
import ErrorDisplay from '../components/ErrorDisplay';

interface User {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  created_at: string;
}

interface Partner {
  id: string;
  business_name: string;
  tax_id: string;
  status: string;
  rating_avg: number;
  total_orders: number;
  user: {
    full_name: string;
    email: string;
    phone: string;
  };
  created_at: string;
}

interface Address {
  id: string;
  type: string;
  contact_name: string;
  contact_phone: string;
  address_line: string;
  city: string;
  district: string;
  is_default: boolean;
  created_at: string;
}

interface DashboardStats {
  totalUsers: number;
  totalPartners: number;
  totalOrders: number;
  totalRevenue: number;
}

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState<User[]>([]);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalPartners: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Check authentication and validate token
  useEffect(() => {
    const validateToken = async () => {
      const token = localStorage.getItem('adminToken');
      if (token) {
        try {
          const response = await fetch(`${API_BASE_URL}/auth/validate`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem('adminToken');
            setIsAuthenticated(false);
          }
        } catch (err) {
          setError('Không thể xác thực token. Vui lòng đăng nhập lại.');
          setIsAuthenticated(false);
        }
      }
    };
    validateToken();
  }, []);

  // Fetch data functions
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/users`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể tải danh sách người dùng');
      const data = await response.json();
      setUsers(data.data?.users || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi tải người dùng');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPartners = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/partners`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể tải danh sách đối tác');
      const data = await response.json();
      setPartners(data.data?.partners || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi tải đối tác');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAddresses = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/addresses`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể tải danh sách địa chỉ');
      const data = await response.json();
      setAddresses(data.data?.addresses || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi tải địa chỉ');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể tải thống kê');
      const data = await response.json();
      setStats(data.data || { totalUsers: 0, totalPartners: 0, totalOrders: 0, totalRevenue: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi tải thống kê');
    } finally {
      setLoading(false);
    }
  }, []);

  // Action functions
  const approvePartner = async (partnerId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/partners/${partnerId}/approve`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể phê duyệt đối tác');
      fetchPartners();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi phê duyệt đối tác');
    }
  };

  const rejectPartner = async (partnerId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/partners/${partnerId}/reject`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể từ chối đối tác');
      fetchPartners();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi từ chối đối tác');
    }
  };

  const deleteUser = async (userId: string) => {
    if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      });
      if (!response.ok) throw new Error('Không thể xóa người dùng');
      fetchUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi xóa người dùng');
    }
  };

  const handleLoginSuccess = (token: string) => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (token) {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      }
    } catch (error) {
      console.error('Lỗi khi đăng xuất:', error);
    } finally {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
      setActiveTab('dashboard');
      setUsers([]);
      setPartners([]);
      setAddresses([]);
      setStats({
        totalUsers: 0,
        totalPartners: 0,
        totalOrders: 0,
        totalRevenue: 0,
      });
    }
  };

  // Load data when tab changes
  useEffect(() => {
    if (!isAuthenticated) return;
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'partners') {
      fetchPartners();
    } else if (activeTab === 'addresses') {
      fetchAddresses();
    } else if (activeTab === 'dashboard') {
      fetchStats();
    }
  }, [activeTab, isAuthenticated, fetchUsers, fetchPartners, fetchAddresses, fetchStats]);

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader onLogout={handleLogout} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <ErrorDisplay error={error} setError={setError} />
        <div className="bg-white rounded-lg shadow">
          {activeTab === 'dashboard' && <DashboardSection stats={stats} />}
          {activeTab === 'users' && (
            <UsersSection
              users={users}
              showAddUserModal={showAddUserModal}
              setShowAddUserModal={setShowAddUserModal}
              fetchUsers={fetchUsers}
              deleteUser={deleteUser}
              getRoleColor={getRoleColor}
              getStatusColor={getStatusColor}
              formatDate={formatDate}
            />
          )}
          {activeTab === 'partners' && (
            <PartnersSection
              partners={partners}
              approvePartner={approvePartner}
              rejectPartner={rejectPartner}
              getStatusColor={getStatusColor}
              formatDate={formatDate}
            />
          )}
          {activeTab === 'addresses' && (
            <AddressesSection
              addresses={addresses}
              getStatusColor={getStatusColor}
              formatDate={formatDate}
            />
          )}
          {activeTab === 'meals' && <MealsSection />}
          {activeTab === 'orders' && <OrdersSection />}
          {activeTab === 'payments' && <PaymentsSection />}
        </div>
      </div>
    </div>
  );
};

// Utility functions
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
    case 'approved':
      return 'text-green-600 bg-green-100';
    case 'pending':
      return 'text-yellow-600 bg-yellow-100';
    case 'inactive':
    case 'suspended':
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

const getRoleColor = (role: string) => {
  switch (role) {
    case 'admin':
      return 'text-purple-600 bg-purple-100';
    case 'partner':
      return 'text-blue-600 bg-blue-100';
    case 'customer':
      return 'text-green-600 bg-green-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

export default AdminDashboard;