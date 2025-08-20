export const formatPrice = (price: number) => `${price.toLocaleString()}đ`;

export const getPlanRatingColor = (rating: number) => {
  if (rating >= 4.5) return 'text-yellow-400';
  if (rating >= 4.0) return 'text-yellow-500';
  return 'text-gray-400';
};