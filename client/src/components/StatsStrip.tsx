import React from 'react';
import { Users, Building2, ShoppingCart, Star } from 'lucide-react';

const items = [
  { icon: Users, label: 'Khách hàng', value: '5,000+' },
  { icon: Building2, label: 'Bếp đối tác', value: '200+' },
  { icon: ShoppingCart, label: 'Đơn hàng', value: '120,000+' },
  { icon: Star, label: 'Đánh giá TB', value: '4.8/5' },
];

const StatsStrip: React.FC = () => {
  return (
    <section className="bg-white py-8 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center bg-gray-50 rounded-xl px-4 py-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center mr-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">{item.value}</div>
                  <div className="text-xs text-gray-600">{item.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;


