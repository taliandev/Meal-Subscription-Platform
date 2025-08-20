// 'use client';

// import React from 'react';
// import { UtensilsCrossed, ChefHat, Users, Clock } from 'lucide-react';
// import Link from 'next/link';

// const HeroSection = () => (
//   <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 py-20">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid lg:grid-cols-2 gap-12 items-center">
//         <div className="text-center lg:text-left">
//           <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
//             Nền tảng cung cấp những bữa ăn 
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600"> tươi ngon</span> tại Đà Nẵng .
//           </h1>
//           <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//             Kết nối bạn với hàng trăm bếp địa phương, mang đến những bữa ăn tươi ngon, đa dạng và tiện lợi nhất.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 mb-8">
//             <Link href="/plans" className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-green-500 hover:to-green-700 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex items-center justify-center">
//               <UtensilsCrossed className="mr-2" size={20} />
//               Đặt món ngay
//             </Link>
//             <Link href="/partner-signup" className="border-2 border-green-500 text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-all duration-300 flex items-center justify-center">
//               <ChefHat className="mr-2" size={20} />
//               Hợp tác với chúng tôi
//             </Link>
//           </div>
//           <div className="flex justify-center lg:justify-start space-x-8 text-sm text-gray-600">
//             <div className="flex items-center">
//               <Users className="text-green-600 mr-2" size={16} />
//               <span>5,000+ khách hàng</span>
//             </div>
//             <div className="flex items-center">
//               <ChefHat className="text-green-600 mr-2" size={16} />
//               <span>200+ bếp đối tác</span>
//             </div>
//             <div className="flex items-center">
//               <Clock className="text-green-600 mr-2" size={16} />
//               <span>Giao trong 30 phút</span>
//             </div>
//           </div>
//         </div>
//         <div className="relative">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="bg-green-100 rounded-lg p-4 text-center">
//                 <div className="text-3xl mb-2">🍜</div>
//                 <p className="text-sm font-semibold cursor-pointer">Bún Bò Huế</p>
//                 <p className="text-xs text-gray-600">Bếp Nhà Linh</p>
//               </div>
//               <div className="bg-emerald-100 rounded-lg p-4 text-center">
//                 <div className="text-3xl mb-2">🥗</div>
//                 <p className="text-sm font-semibold">Salad Healthy</p>
//                 <p className="text-xs text-gray-600">Fit Kitchen</p>
//               </div>
//               <div className="bg-lime-100 rounded-lg p-4 text-center">
//                 <div className="text-3xl mb-2">🍲</div>
//                 <p className="text-sm font-semibold">Cơm Tấm</p>
//                 <p className="text-xs text-gray-600">Món Ngon ĐN</p>
//               </div>
//               <div className="bg-teal-100 rounded-lg p-4 text-center">
//                 <div className="text-3xl mb-2">🌮</div>
//                 <p className="text-sm font-semibold">Bánh Mì</p>
//                 <p className="text-xs text-gray-600">Daily Fresh</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// export default HeroSection;

'use client';

import React from 'react';
import Image from 'next/image';
import { UtensilsCrossed, ChefHat, Users, Clock, Star, MapPin } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
  const kitchens = [
    {
      name: "Bún Bò Huế",
      subtitle: "Bếp Nhà Linh",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=120&fit=crop&crop=center",
      rating: 4.8,
      deliveryTime: "15-25 phút",
      backgroundColor: "bg-green-100"
    },
    {
      name: "Salad Healthy", 
      subtitle: "Fit Kitchen",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=120&fit=crop&crop=center",
      rating: 4.6,
      deliveryTime: "10-20 phút",
      backgroundColor: "bg-emerald-100"
    },
    {
      name: "Cơm Tấm",
      subtitle: "Món Ngon ĐN", 
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=120&fit=crop&crop=center",
      rating: 4.7,
      deliveryTime: "20-30 phút",
      backgroundColor: "bg-lime-100"
    },
    {
      name: "Bánh Mì",
      subtitle: "Daily Fresh",
      image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=200&h=120&fit=crop&crop=center", 
      rating: 4.9,
      deliveryTime: "5-15 phút",
      backgroundColor: "bg-teal-100"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Nền tảng cung cấp những bữa ăn 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600"> tươi ngon</span> tại Đà Nẵng .
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Kết nối bạn với hàng trăm bếp địa phương, mang đến những bữa ăn tươi ngon, đa dạng và tiện lợi nhất.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/plans" className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-green-500 hover:to-green-700 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                <UtensilsCrossed className="mr-2" size={20} />
                Đặt món ngay
              </Link>
              <Link href="/partner-signup" className="border-2 border-green-500 text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-all duration-300 flex items-center justify-center">
                <ChefHat className="mr-2" size={20} />
                Hợp tác với chúng tôi
              </Link>
            </div>
            <div className="flex justify-center lg:justify-start space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <Users className="text-green-600 mr-2" size={16} />
                <span>5,000+ khách hàng</span>
              </div>
              <div className="flex items-center">
                <ChefHat className="text-green-600 mr-2" size={16} />
                <span>200+ bếp đối tác</span>
              </div>
              <div className="flex items-center">
                <Clock className="text-green-600 mr-2" size={16} />
                <span>Giao trong 30 phút</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="grid grid-cols-2 gap-4">
                {kitchens.map((kitchen, index) => (
                  <div key={index} className={`${kitchen.backgroundColor} rounded-lg  cursor-pointer hover:scale-105 transition-all duration-300 group`}>
                  {/* Image */}
<div className="relative overflow-hidden rounded-lg mb-3 group">
  <Image 
    src={kitchen.image} 
    alt={kitchen.name}
    width={200}
    height={96}
    className="w-full h-24 object-cover transition-transform duration-300 group-hover:scale-110"
    loading="lazy"
  />

  {/* Overlay gradient khi hover */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

  {/* Rating badge */}
  <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full shadow">
    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
    <span className="text-xs font-medium text-gray-700">{kitchen.rating}</span>
  </div>
</div>

                    
                    {/* Content */}
                    <div className="text-center">
                      <p className="text-sm font-semibold text-gray-800 mb-1">{kitchen.name}</p>
                      <p className="text-xs text-gray-600 mb-2">{kitchen.subtitle}</p>
                      
                     
                   
                    </div>
                  </div>
                ))}
              </div>
              
              {/* View More */}
              <div className="mt-4 text-center">
                <button className="text-green-600 hover:text-green-700 font-medium text-sm transition-colors duration-200">
                  Xem thêm bếp đối tác →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;