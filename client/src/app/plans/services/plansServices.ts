import { MealPlan } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const fetchPlans = async (): Promise<MealPlan[]> => {
  const res = await fetch(`${API_URL}/meal-plans`, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok || !json.success) return [];

  // Map từ schema DB về kiểu MealPlan frontend đang dùng
  const plans = (json.data?.plans || []).map((p: any, idx: number): MealPlan => ({
    id: p.id || idx + 1,
    name: p.name,
    description: p.description ?? '',
    price: Number(p.total_price ?? p.price_per_day ?? 0),
    duration: String(p.duration_days ?? '7'),
    mealsPerDay: Number(p.meals_per_day ?? 2),
    image_url: p.image_url || 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop&crop=center',
    rating: p.rating ?? 0,
    reviews: p.reviews ?? 0,
    partner_name: p.partner_name ??  'FreshMeal Partner',
    tags: p.tags || [],
  }));
  return plans;
};

export const fetchPlanById = async (id: string): Promise<MealPlan | null> => {
  const res = await fetch(`${API_URL}/meal-plans/${id}`, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok || !json.success || !json.data?.plan) return null;
  const p = json.data.plan;
  return {
    id: p.id,
    name: p.name,
    description: p.description ?? '',
    price: Number(p.total_price ?? p.price_per_day ?? 0),
    duration: String(p.duration_days ?? '7'),
    mealsPerDay: 2,
    image_url: p.image_url || 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop&crop=center',
    rating: p.rating ?? 0,
    reviews: p.reviews ?? 0,
    partner_name: p.partner_name ?? 'FreshMeal Partner',
    tags: p.tags || [],
  };
};