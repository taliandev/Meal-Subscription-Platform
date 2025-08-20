import React from 'react';
import { notFound } from 'next/navigation';
import  PlanDetails  from '../components/PlanDetails/PlanDetails';
import { MealPlan } from '../types';
import { fetchPlanById, fetchPlans } from '../services/plansServices';




interface PlanDetailPageProps {
  params: { planId: string };
}

export default async function PlanDetailPage({ params }: PlanDetailPageProps) {
  const plan = await fetchPlanById(params.planId);
  if (!plan) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PlanDetails plan={plan} />
      </div>
    </div>
  );
}
export async function generateStaticParams() {
  const plans = await fetchPlans();
  return plans.map((plan) => ({
    planId: plan.id.toString(),
  }));
}