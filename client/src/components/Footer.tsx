
import { 
     CheckCircle, Phone, Mail, 
    Facebook, Instagram, Twitter, Youtube, Shield, Leaf, MapPin as Location,
   
  } from 'lucide-react';

export const Footer = () => (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <span className="text-lg font-semibold text-white">FreshMeal</span>
            </div>
            <p className="mt-4 text-sm text-gray-400">Ăn ngon – Sống khoẻ – Tiết kiệm thời gian.</p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="hover:text-white"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#plans" className="hover:text-white">Gói ăn</a></li>
              <li><a href="#menu" className="hover:text-white">Thực đơn</a></li>
              <li><a href="#faq" className="hover:text-white">Câu hỏi thường gặp</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> 1900 123 456</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> support@freshmeal.vn</li>
              <li className="flex items-center gap-2"><Location className="h-4 w-4" /> 123 Nguyễn Trãi, Q.1, TP.HCM</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Cam kết</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-400" /> Hoàn tiền 100% nếu không hài lòng</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-400" /> Thanh toán bảo mật</li>
              <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-green-400" /> Bao bì thân thiện môi trường</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-sm flex flex-col md:flex-row sm:items-center justify-between">
          <span>© {new Date().getFullYear()} FreshMeal. All rights reserved.</span>
          <div className="flex gap-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-white">Điều khoản</a>
            <a href="#" className="hover:text-white">Bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  );