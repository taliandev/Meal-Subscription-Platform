import { Plus, Eye, Edit, CheckCircle, XCircle } from 'lucide-react';
import { Partner } from '../types/types';

interface PartnersSectionProps {
  partners: Partner[];
  approvePartner: (partnerId: string) => void;
  rejectPartner: (partnerId: string) => void;
  getStatusColor: (status: string) => string;
  formatDate: (dateString: string) => string;
}

const PartnersSection: React.FC<PartnersSectionProps> = ({
  partners,
  approvePartner,
  rejectPartner,
  getStatusColor,
  formatDate,
}) => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Quản lý đối tác</h2>
        <button
          onClick={() => {} /* Thêm logic cho modal nếu cần */}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm đối tác</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Đối tác</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thông tin doanh nghiệp</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Đánh giá</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hành động</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {partners.map((partner) => (
              <tr key={partner.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{partner.user.full_name}</div>
                    <div className="text-sm text-gray-500">{partner.user.email}</div>
                    <div className="text-sm text-gray-500">{partner.user.phone}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{partner.business_name}</div>
                    <div className="text-sm text-gray-500">Mã số thuế: {partner.tax_id}</div>
                    <div className="text-sm text-gray-500">Đơn hàng: {partner.total_orders}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(partner.status)}`}>
                    {partner.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm text-gray-900">{partner.rating_avg.toFixed(1)}</span>
                    <div className="ml-2 flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${star <= partner.rating_avg ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-indigo-600 hover:text-indigo-900">
                      <Edit className="h-4 w-4" />
                    </button>
                    {partner.status === 'pending' && (
                      <>
                        <button
                          onClick={() => approvePartner(partner.id)}
                          className="text-green-600 hover:text-green-900"
                          title="Phê duyệt"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => rejectPartner(partner.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Từ chối"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PartnersSection;