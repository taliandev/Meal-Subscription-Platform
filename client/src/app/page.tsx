'use client'
import React, { useEffect } from 'react';
import HeroSection from '../components/HeroSection/HeroSection';
import {FeaturesSection} from '../components/FeaturesSection';
import {FlowOrder} from '../components/FlowOrder';
import BrandCarousel from '@/components/BrandCarousel';
import KitchenSection from '@/components/KitchenSection';
import PlansCard from '@/components/PlansCard';
import Testimonials from '@/components/Testimonials';
import PartnerCTA from '@/components/PartnerCTA';
import Link from 'next/link';
import { fetchPlans } from '../app/plans/services/plansServices';
import { useRouter } from 'next/navigation';



export default function HomePage() {
  const [plans, setPlans] = React.useState<PlanCardProps[]>([]);
  const router = useRouter();
    useEffect(() => {
      const getPlans = async () => {
        const data = await fetchPlans();
        setPlans(data);
      };
      getPlans();
    }, []);
 
  return (

    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      {/* Plans Teaser */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Gợi ý gói ăn</h2>
            <Link href="/plans" className="text-sm text-green-600 hover:text-green-500">
              Xem tất cả gói ăn
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </section>
      <FlowOrder/>
      <KitchenSection />
      <FeaturesSection />
      <Testimonials />
      <BrandCarousel />
      <PartnerCTA />
      
    </div>
  );
}