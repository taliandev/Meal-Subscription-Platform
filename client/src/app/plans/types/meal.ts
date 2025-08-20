export interface MealPlan {
    id: number;
    name: string;
    description: string;
    price: number;
    duration: string;
    mealsPerDay: number;
    image_url: string;
    rating: number;
    reviews: number;
    partner_name: string;
    tags: string[];
  }