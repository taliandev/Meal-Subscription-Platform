'use client'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';

// Định nghĩa interface cho dữ liệu người dùng
interface User {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: 'customer' | 'partner' | 'admin' | 'shipper';
  status: 'active' | 'inactive' | 'banned';
  created_at: string;
}

// Định nghĩa interface cho địa chỉ
interface Address {
  address_line: string;
  city: string;
  district: string;
  postal_code: string;
  country: string;
}

// Định nghĩa interface cho kế hoạch bữa ăn
interface MealPlan {
  id: string;
  name: string;
  description: string;
  duration_days: number;
  status: 'active' | 'inactive';
  created_at: string;
  variant: {
    name: string;
    price: number;
  };
}

// Định nghĩa interface cho response từ API
interface ApiResponse {
  success: boolean;
  data?: {
    user: User;
    address: Address;
    meal_plans: MealPlan[];
  };
  message?: string;
}

const AccountPage: React.FC = () => {
  const [userData, setUserData] = useState<{ user: User | null; address: Address | null; meal_plans: MealPlan[] }>({
    user: null,
    address: null,
    meal_plans: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Hàm lấy thông tin người dùng từ API
  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/authen/login');
        return;
      }

      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result: ApiResponse = await response.json();

      if (response.ok && result.success) {
        const data = result.data || {} as any;
        setUserData(prev => ({
          user: data.user ?? null,
          address: data.address ?? null,
          meal_plans: Array.isArray(data.meal_plans) ? data.meal_plans : [],
        }));
      } else {
        setError(result.message || 'Không thể lấy thông tin người dùng');
        if (response.status === 401) {
          router.push('/authen/login');
        }
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi lấy thông tin');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [router]);

  // Xử lý đăng xuất
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    router.push('/authen/login');
  };

  // Xử lý xóa kế hoạch (hành động mẫu)
  const handleDeletePlan = (planId: string) => {
    console.log(`Đã xóa kế hoạch với ID: ${planId}`);
    // Thêm logic API để xóa kế hoạch nếu cần
    setUserData((prev) => ({
      ...prev,
      meal_plans: prev.meal_plans.filter((plan) => plan.id !== planId),
    }));
  };

  return (
    <>
      <Head>
        <title>Thông tin tài khoản - MealEasy</title>
        <meta name="description" content="Xem thông tin tài khoản và kế hoạch bữa ăn của bạn" />
      </Head>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Client Data</h1>
            <button
              onClick={handleLogout}
              className="ml-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Đăng xuất
            </button>
          </div>

          {loading && (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {!loading && !error && userData.user && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Client Data */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center space-x-4">
                  <img
                    src="https://via.placeholder.com/100" // Thay bằng URL ảnh người dùng thực tế
                    alt="User Avatar"
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="text-xl font-semibold">{userData.user.full_name}</h2>
                    <p className="text-gray-600">{userData.user.email}</p>
                    <p className="text-gray-600">{userData.user.phone || 'Chưa cung cấp'}</p>
                  </div>
                </div>
              </div>

              {/* Account Details */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  Account Details <span className="ml-2 text-blue-500">✎</span>
                </h3>
                <div className="space-y-2">
                  <p><span className="font-medium">First Name:</span> {userData.user.full_name.split(' ')[0]}</p>
                  <p><span className="font-medium">Last Name:</span> {userData.user.full_name.split(' ').slice(1).join(' ')}</p>
                  <p><span className="font-medium">Date of Birth:</span> {new Date(userData.user.created_at).toLocaleDateString()}</p>
                  <p><span className="font-medium">Gender:</span> {userData.user.role === 'customer' ? 'N/A' : 'N/A'}</p> {/* Có thể tùy chỉnh thêm */}
                </div>
              </div>

              {/* Company Information */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  Company Information <span className="ml-2 text-blue-500">✎</span>
                </h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Company Name:</span> MealEasy Partner</p>
                  <p><span className="font-medium">Company Website:</span> www.mealeasy.com</p>
                  <p><span className="font-medium">Company Description:</span> Meal Planning Service</p>
                  <p><span className="font-medium">Serial Code:</span> MEAL-1234</p>
                </div>
              </div>

              {/* Company Address */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  Company Address <span className="ml-2 text-blue-500">✎</span>
                </h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Country:</span> {userData.address?.country || 'Vietnam'}</p>
                  <p><span className="font-medium">State:</span> {userData.address?.district || 'Hanoi'}</p>
                  <p><span className="font-medium">City:</span> {userData.address?.city || 'Ha Dong'}</p>
                  <p><span className="font-medium">Zip Code:</span> {userData.address?.postal_code || '10000'}</p>
                  <p><span className="font-medium">Street Address:</span> {userData.address?.address_line || '123 Meal Street'}</p>
                </div>
              </div>

              {/* Meal Plans Table */}
              <div className="bg-white p-6 rounded-lg shadow-md col-span-2">
                <h3 className="text-lg font-semibold mb-4">Meal Plans</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Meal Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sub Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {userData.meal_plans.map((plan) => (
                        <tr key={plan.id}>
                          <td className="px-6 py-4 whitespace-nowrap">{plan.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{plan.variant.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{new Date(plan.created_at).toLocaleDateString()}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button className="text-blue-500 mr-2">✎</button>
                            <button
                              onClick={() => handleDeletePlan(plan.id)}
                              className="text-red-500"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AccountPage;