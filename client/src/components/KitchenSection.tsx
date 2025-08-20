import React from 'react';
import KitchenCard from './KitchenCard';

const kitchens = [
  {
    id: 'k1',
    name: 'Healthy Kitchen Da Nang',
    description: 'Chuyên cung cấp thực đơn eat clean, organic với nguyên liệu tươi sạch',
    image: 'https://th.bing.com/th/id/OIP.MTxlLa-gHY-iPMKkCi7PHQHaG7?w=175&h=180&c=7&r=0&o=7',
    rating: 4.8,
    totalReviews: 247,
    address: 'Hải Châu, Đà Nẵng',
    deliveryTime: '25-30 phút'
  },
  {
    id: 'k2',
    name: 'Bếp Gia Đình',
    description: 'Các món ăn truyền thống Việt Nam, ngon và ấm cúng',
    image: 'https://th.bing.com/th/id/OIP.8rJ2cF6lxFjN7xB4uO0lgQHaE8?pid=ImgDet&rs=1',
    rating: 4.5,
    totalReviews: 120,
    address: 'Thanh Khê, Đà Nẵng',
    deliveryTime: '30-40 phút'
  },
  {
    id: 'k3',
    name: 'Pizza Italia',
    description: 'Pizza truyền thống Ý, hương vị đích thực từ Napoli',
    image: 'https://th.bing.com/th/id/OIP.7d8x4c2bE1HjW9r5m8uQ6gHaE8?pid=ImgDet&rs=1',
    rating: 4.7,
    totalReviews: 300,
    address: 'Liên Chiểu, Đà Nẵng',
    deliveryTime: '20-25 phút'
  },
  {
    id: 'k4',
    name: 'Sushi Nhật Bản',
    description: 'Sushi tươi ngon, hải sản nhập khẩu trực tiếp từ Nhật Bản',
    image: 'https://th.bing.com/th/id/OIP.3GzXUqWn0e0sYbN6vYJX9gHaE8?pid=ImgDet&rs=1',
    rating: 4.9,
    totalReviews: 180,
    address: 'Ngũ Hành Sơn, Đà Nẵng',
    deliveryTime: '30-35 phút'
  },
  {
    id: 'k5',
    name: 'Bánh Mì Việt Nam',
    description: 'Bánh mì truyền thống với nhiều loại nhân phong phú',
    image: 'https://th.bing.com/th/id/OIP.1d8x4c2bE1HjW9r5m8uQ6gHaE8?pid=ImgDet&rs=1',
    rating: 4.6,
    totalReviews: 150,
    address: 'Sơn Trà, Đà Nẵng',
    deliveryTime: '15-20 phút'
  }

];

const KitchenSection = () => {
  return (
    <div>
    <h2 className="text-3xl text-center mt-6 font-bold mb-4">Các bếp tiêu biểu </h2>
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {kitchens.map((kitchen) => (
        <KitchenCard key={kitchen.id} {...kitchen} />
      ))}
    </div>
    </div>
  );
};

export default KitchenSection;
