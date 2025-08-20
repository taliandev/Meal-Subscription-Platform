'use client';

import React, { useState } from 'react';

const faqs = [
  { q: 'Giao hàng trong bao lâu?', a: 'Thông thường 15–30 phút tuỳ khu vực tại Đà Nẵng.' },
  { q: 'Có thể tạm dừng gói ăn?', a: 'Có. Bạn có thể tạm dừng và chọn lại lịch giao trong tài khoản.' },
  { q: 'Thanh toán bằng phương thức nào?', a: 'Hỗ trợ thẻ, ví điện tử và chuyển khoản.' },
  { q: 'Món ăn có thể tuỳ chỉnh không?', a: 'Bạn có thể ghi chú dị ứng/thành phần khi đặt.' },
  { q: 'Đối tác có được kiểm định?', a: 'Đối tác phải cung cấp giấy tờ VSATTP và qua quy trình duyệt.' },
  { q: 'Nếu không hài lòng?', a: 'Chúng tôi có chính sách hoàn tiền 100% cho trường hợp hợp lệ.' },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Câu hỏi thường gặp</h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200">
              <button
                className="w-full text-left px-4 py-3 font-medium text-gray-900 flex justify-between"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                {item.q}
                <span className="ml-3 text-gray-500">{open === idx ? '−' : '+'}</span>
              </button>
              {open === idx && (
                <div className="px-4 pb-4 text-gray-700 text-sm">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;


