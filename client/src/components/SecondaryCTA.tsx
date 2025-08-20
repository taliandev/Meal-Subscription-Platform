import React from 'react';
import Link from 'next/link';

const SecondaryCTA: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Sẵn sàng bắt đầu?</h3>
        <p className="text-gray-600 mb-6">Chọn gói phù hợp và để FreshMeal lo phần còn lại.</p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/plans" className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">Xem gói ăn</Link>
          <Link href="#faq" className="px-5 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold">Tìm hiểu thêm</Link>
        </div>
      </div>
    </section>
  );
};

export default SecondaryCTA;


