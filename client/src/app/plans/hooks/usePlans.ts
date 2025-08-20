import { useState } from 'react';
import { MealPlan } from '../types';

export const usePlans = () => {
  const [plans, setPlans] = useState<MealPlan[]>([]);

  const fetchPlans = () => {
    const fetchPlans = async (): Promise<MealPlan[]> => {
      const plans: MealPlan[] = await fetchPlans();
      return plans;
    };


    
    setPlans(plans);
  };

  return { plans, fetchPlans };
};