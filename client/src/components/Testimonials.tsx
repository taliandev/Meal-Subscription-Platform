import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Lan Anh',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=center',
    rating: 5,
    comment: 'Giao nhanh, đồ ăn tươi và đúng khẩu vị. Rất phù hợp cho người bận rộn!'
  },
  {
    name: 'Minh Quân',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=center',
    rating: 5,
    comment: 'Gói Gym Bulk macro chuẩn, tập luyện thấy hiệu quả rõ rệt sau 2 tuần.'
  },
  {
    name: 'Thu Trang',
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&h=200&fit=crop&crop=center',
    rating: 4,
    comment: 'Nhiều lựa chọn healthy, packaging đẹp, dịch vụ CSKH nhiệt tình.'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Khách hàng nói gì</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-full" />
                <div className="ml-3">
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="flex items-center text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 text-sm">“{t.comment}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


