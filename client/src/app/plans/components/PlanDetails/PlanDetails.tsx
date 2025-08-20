'use client';

import React from 'react';
import { Star, Clock, Truck, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { MealPlan } from '../../types';
import Image from 'next/image';

interface PlanDetailsProps {
  plan: MealPlan;
}

const PlanDetails: React.FC<PlanDetailsProps> = ({ plan }) => {
  const router = useRouter();

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
      <div className="flex flex-col-reverse">
        <div className="w-full aspect-w-1 aspect-h-1">
         <Image 
            src={plan.image_url} 
            alt={plan.name}
            width={800}
            height={600}
            className="object-cover rounded-lg shadow-lg"
            loading="lazy"
          />

        </div>
      </div>
      <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{plan.name}</h1>
        <div className="mt-3">
          <h2 className="sr-only">Thông tin sản phẩm</h2>
          <p className="text-3xl text-gray-900">{(plan.price ?? 0).toLocaleString('vi-VN')}đ</p>
        </div>
        <div className="mt-3 flex items-center">
          <div className="flex items-center">
            {[0, 1, 2, 3, 4].map((rating) => (
              <Star
                key={rating}
                className={`${
                  plan.rating > rating ? 'text-yellow-400' : 'text-gray-300'
                } h-5 w-5 flex-shrink-0 fill-current`}
              />
            ))}
          </div>
          <p className="ml-3 text-sm text-gray-500">{plan.reviews} đánh giá</p>
        </div>
        <div className="mt-6">
          <h3 className="sr-only">Mô tả</h3>
          <p className="text-base text-gray-700">{plan.description}</p>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <h3 className="text-sm font-medium text-gray-900">Chi tiết gói ăn</h3>
          <div className="mt-4 space-y-4">
            <div className="flex items-center">
              <Clock className="flex-shrink-0 h-5 w-5 text-gray-400" />
              <p className="ml-3 text-sm text-gray-600">Thời hạn: {plan.duration}</p>
            </div>
            <div className="flex items-center">
              <Truck className="flex-shrink-0 h-5 w-5 text-gray-400" />
              <p className="ml-3 text-sm text-gray-600">{plan.mealsPerDay} bữa ăn mỗi ngày</p>
            </div>
            <div className="flex items-center">
              <MapPin className="flex-shrink-0 h-5 w-5 text-gray-400" />
              <p className="ml-3 text-sm text-gray-600">Đối tác: {plan.partner_name}</p>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <button
            onClick={() => router.push('/subscription')}
            className="w-full bg-green-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Đăng ký gói ăn
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlanDetails;