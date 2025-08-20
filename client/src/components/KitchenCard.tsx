'use client';
import React, { useState } from 'react';
import { MapPin, Clock, Star, Heart } from 'lucide-react';
import Image from 'next/image';

interface Kitchen {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  totalReviews: number;
  address: string;
  deliveryTime: string;
}

const KitchenCard: React.FC<Kitchen> = (kitchen) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden w-full flex flex-col h-full">
      {/* Image */}
      <div className="relative">
        <Image 
          src={kitchen.image} 
          alt={kitchen.name}
          width={800}
          height={400}
          className="w-full h-60 object-cover"
          loading="lazy"
        />
        
        {/* Status & Favorite */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {isOpen ? 'Mở cửa' : 'Đóng cửa'}
          </span>
        </div>
        
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{kitchen.name}</h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{kitchen.description}</p>
        
        {/* Rating & Address */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-semibold">{kitchen.rating}</span>
            <span className="text-xs text-gray-500">({kitchen.totalReviews})</span>
          </div>
          
          <div className="flex items-center gap-1 text-gray-500">
            <MapPin className="w-3 h-3" />
            <span className="text-xs">{kitchen.address}</span>
          </div>
        </div>
        
        {/* Delivery Time */}
        <div className="flex items-center gap-1 text-gray-500 mb-4">
          <Clock className="w-3 h-3" />
          <span className="text-xs">Giao hàng {kitchen.deliveryTime}</span>
        </div>
        
        {/* Action Button */}
        <div className="mt-auto">
          <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-xl font-medium hover:bg-orange-600 transition-colors">
            Xem Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default KitchenCard;
