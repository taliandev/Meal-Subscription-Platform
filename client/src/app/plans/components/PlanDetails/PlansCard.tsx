"use client";
import Image from 'next/image';
import React from 'react';

export interface PlanCardProps {
  id: string | number;
  name: string;
  description: string;
  price: number; // VND
  durationDays: number;
  mealsPerDay: number;
  image: string;
  popular?: boolean;
  onSelect?: (id: string | number) => void;
}

const PlansCard: React.FC<PlanCardProps> = ({
  id,
  name,
  description,
  price,
  durationDays,
  mealsPerDay,
  image,
  popular = false,
  onSelect
}) => {
  const formatPrice = (vnd: number) => vnd.toLocaleString('vi-VN') + '₫';

  return (
    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden w-full flex flex-col h-full border border-gray-100">
      {popular && (
        <span className="absolute top-3 left-3 z-10 px-2 py-1 text-xs font-semibold rounded-full bg-yellow-400 text-gray-900">
          Phổ biến
        </span>
      )}

      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{description}</p>

        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
          <div className="bg-gray-50 rounded-md px-3 py-2">
            <span className="font-semibold text-gray-800">{durationDays}</span> ngày
          </div>
          <div className="bg-gray-50 rounded-md px-3 py-2">
            <span className="font-semibold text-gray-800">{mealsPerDay}</span> bữa/ngày
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="text-xl font-bold text-green-600">{formatPrice(price)}</div>
          <button
            onClick={() => onSelect?.(id)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold"
          >
            Chọn gói
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlansCard;