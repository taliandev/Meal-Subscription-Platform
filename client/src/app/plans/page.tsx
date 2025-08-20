'use client';

import React from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchPlans } from './services/plansServices';
import { Search, Filter } from 'lucide-react';
import PlansCard from '@/components/PlansCard';
import { MealPlan } from './types';




export default function MealPlansPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<MealPlan[]>([]);

  useEffect(() => {
    const getPlans = async () => {
      const data = await fetchPlans();
      setPlans(data);
    };
    getPlans();
  }, []);
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Gói ăn định kỳ
            </h2>
          </div>
          <div className="mt-5 flex lg:mt-0 lg:ml-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm gói ăn..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <button className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Lọc
            </button>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <PlansCard
              key={p.id}
              id={p.id}
              name={p.name}
              description={p.description}
              price={typeof p.price === 'number' ? p.price : parseInt(String(p.price)) || 0}
              durationDays={parseInt(String(p.duration)) || 7}
              mealsPerDay={p.mealsPerDay}
              image={p.image_url}
              popular={p.rating >= 4.8}
              onSelect={(id) => router.push(`/plans/${id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}