'use client';

import React from 'react';
import { Star, Heart } from 'lucide-react';
import Link from 'next/link';
import { MealPlan } from '../../types';

interface MealCardProps {
  plan: MealPlan;
}

const MealCard: React.FC<MealCardProps> = ({ plan }) => {
  return (
    <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow">
      <img className="h-48 w-full object-cover" src={plan.image} alt={plan.name} />
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
          <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer" />
        </div>
        <p className="mt-2 text-sm text-gray-500">{plan.description}</p>
        <div className="mt-4 flex items-center">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="ml-1 text-sm text-gray-600">{plan.rating} ({plan.reviews} đánh giá)</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">{plan.price.toLocaleString()}đ</span>
            <span className="text-sm text-gray-500">/{plan.duration}</span>
          </div>
          <div className="text-sm text-gray-500">{plan.mealsPerDay} bữa/ngày</div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {plan.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/plans/${plan.id}`}
          className="mt-6 w-full bg-green-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default MealCard;