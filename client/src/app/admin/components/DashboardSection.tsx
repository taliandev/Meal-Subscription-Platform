import { Users, Building2, ShoppingCart, CreditCard } from 'lucide-react';
import { DashboardStats } from '../types/types';

interface DashboardSectionProps {
  stats: DashboardStats;
}

const DashboardSection: React.FC<DashboardSectionProps> = ({ stats }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Tổng quan Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-600">Tổng người dùng</p>
              <p className="text-2xl font-bold text-blue-900">{stats.totalUsers}</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <div className="flex items-center">
            <Building2 className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-600">Tổng đối tác</p>
              <p className="text-2xl font-bold text-green-900">{stats.totalPartners}</p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <div className="flex items-center">
            <ShoppingCart className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-yellow-600">Tổng đơn hàng</p>
              <p className="text-2xl font-bold text-yellow-900">{stats.totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg">
          <div className="flex items-center">
            <CreditCard className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-purple-600">Tổng doanh thu</p>
              <p className="text-2xl font-bold text-purple-900">
                {stats.totalRevenue.toLocaleString('vi-VN')} VNĐ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSection;