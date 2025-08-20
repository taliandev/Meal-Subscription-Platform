import React from 'react';
import { Calendar, Star, CreditCard } from 'lucide-react';
const FeaturesSection: React.FC = () => (
  <div className="py-12 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:text-center">
        <h2 className="text-base text-green-600 font-semibold tracking-wide uppercase">Tính năng</h2>
        <p className="mt-2 text-3xl leading-8 font-bold tracking-tight text-gray-900 sm:text-4xl">
          Tại sao chọn FreshMeal?
        </p>
      </div>
      <div className="mt-10">
        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <Calendar className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg leading-6 font-medium text-gray-900">Lịch giao linh hoạt</h3>
            <p className="mt-2 text-base text-gray-500">
              Tùy chọn thời gian giao hàng phù hợp với lịch trình của bạn
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <Star className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg leading-6 font-medium text-gray-900">Chất lượng cao</h3>
            <p className="mt-2 text-base text-gray-500">
              Nguyên liệu tươi ngon từ các đối tác uy tín
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <CreditCard className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg leading-6 font-medium text-gray-900">Thanh toán an toàn</h3>
            <p className="mt-2 text-base text-gray-500">
              Hệ thống thanh toán bảo mật và tiện lợi
            </p>
          </div>

       
        </div>
      </div>
    </div>
  </div>
);

export default FeaturesSection;