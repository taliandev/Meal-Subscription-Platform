import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Handshake, Leaf } from 'lucide-react';

const PartnerCTA: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-green-600 to-emerald-600 py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-3">Trở thành đối tác FreshMeal</h2>
            <p className="text-white/90 mb-6">Mở rộng tệp khách hàng, tối ưu vận hành, gia tăng doanh thu bền vững.</p>
            <ul className="space-y-2 mb-6 text-white/90">
              <li className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2"/> Hỗ trợ kiểm định VSATTP</li>
              <li className="flex items-center"><Handshake className="w-5 h-5 mr-2"/> Công cụ quản lý đơn & menu</li>
              <li className="flex items-center"><Leaf className="w-5 h-5 mr-2"/> Chiến dịch marketing đồng hành</li>
            </ul>
            <Link href="/authen/register" className="inline-block bg-white text-green-700 font-semibold px-5 py-3 rounded-lg hover:bg-green-50">
              Đăng ký trở thành đối tác
            </Link>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
            <p className="text-white/90">“Sau 3 tháng hợp tác, đơn tăng 35% và quy trình giao nhận mượt hơn nhiều.”</p>
            <p className="mt-3 font-semibold">– Bếp Healthy Đà Nẵng</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerCTA;


