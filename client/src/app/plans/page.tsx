'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchPlans } from './services/plansServices';
import { Search } from 'lucide-react';
import PlansCard from '@/components/PlansCard';
import { MealPlan } from './types';
import Image from 'next/image';

export default function MealPlansPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [plans, setPlans] = useState<MealPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'priceHighToLow' | 'priceLowToHigh' | 'none'>('none');
  const [nutritionFilter, setNutritionFilter] = useState<string | null>(null);
  const [durationFilter, setDurationFilter] = useState<string[]>([]);
  const [partnerFilter, setPartnerFilter] = useState<string | null>(null);

  useEffect(() => {
    const getPlans = async () => {
      try {
        setIsLoading(true);
        const data = await fetchPlans();
        const validatedPlans = data.map((plan) => ({
          ...plan,
          tags: Array.isArray(plan.tags) ? plan.tags : [], // Đảm bảo tags là mảng
        }));
        setPlans(validatedPlans);
      } catch (err) {
        setError('Không thể tải danh sách gói ăn. Vui lòng thử lại sau.');
        console.error('Error fetching plans:', err); // Debug lỗi
      } finally {
        setIsLoading(false);
      }
    };
    getPlans();
  }, []);

  // Lấy các giá trị unique từ dữ liệu
  const uniqueTags = [...new Set(plans.flatMap((plan) => plan.tags))];
  const uniqueDurations = [...new Set(plans.map((plan) => plan.duration))].sort();
  const uniquePartners = [...new Set(plans.map((plan) => plan.partner_name))].sort();

  // Lọc và sắp xếp plans
  const filteredPlans = plans
    .filter((plan) => plan.name.toLowerCase().includes(search.toLowerCase()))
    .filter((plan) => !nutritionFilter || plan.tags.includes(nutritionFilter))
    .filter((plan) => durationFilter.length === 0 || durationFilter.includes(plan.duration))
    .filter((plan) => !partnerFilter || plan.partner_name === partnerFilter)
    .sort((a, b) => {
      if (sortBy === 'priceHighToLow') return b.price - a.price;
      if (sortBy === 'priceLowToHigh') return a.price - b.price;
      return 0;
    });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.push(`/plans?search=${e.target.value}`, { scroll: false });
  };

  // Reset tất cả bộ lọc
  const resetFilters = () => {
    setSortBy('none');
    setNutritionFilter(null);
    setDurationFilter([]);
    setPartnerFilter(null);
    setSearch('');
    router.push('/plans', { scroll: false });
  };

  // Xử lý checkbox cho durationFilter
  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDurationFilter((prev) =>
      e.target.checked ? [...prev, value] : prev.filter((d) => d !== value)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-start lg:space-x-8">
          {/* Sidebar */}
          <div className="lg:w-1/4 w-full mb-6 lg:mb-0">
            <div className="bg-white border border-gray-200 p-4 rounded-lg shadow transition-all duration-300 hover:shadow-md">
              <h3 className="text-lg font-semibold mb-4">Lọc và Sắp xếp</h3>
              {/* Sắp xếp */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Sắp xếp theo</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'priceHighToLow' | 'priceLowToHigh' | 'none')}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-200 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                >
                  <option value="none">Mặc định</option>
                  <option value="priceHighToLow">Giá cao đến thấp</option>
                  <option value="priceLowToHigh">Giá thấp đến cao</option>
                </select>
              </div>
              {/* Bộ lọc chế độ dinh dưỡng */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Chế độ dinh dưỡng</label>
                <select
                  value={nutritionFilter || ''} // Đảm bảo giá trị scalar
                  onChange={(e) => setNutritionFilter(e.target.value || null)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-200 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                >
                  <option value="">Tất cả</option>
                  {uniqueTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
              {/* Bộ lọc thời lượng */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Thời lượng</label>
                <div className="mt-2 space-y-2">
                  {uniqueDurations.map((duration) => (
                    <div key={duration} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`duration-${duration}`}
                        value={duration}
                        checked={durationFilter.includes(duration)}
                        onChange={handleDurationChange}
                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label htmlFor={`duration-${duration}`} className="ml-2 text-sm text-gray-700">
                        {duration} ngày
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              {/* Bộ lọc đối tác */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Đối tác</label>
                <select
                  value={partnerFilter || ''} // Đảm bảo giá trị scalar
                  onChange={(e) => setPartnerFilter(e.target.value || null)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-200 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                >
                  <option value="">Tất cả</option>
                  {uniquePartners.map((partner) => (
                    <option key={partner} value={partner}>
                      {partner}
                    </option>
                  ))}
                </select>
              </div>
              {/* Nút reset */}
              <button
                onClick={resetFilters}
                className="mt-4 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition-colors"
              >
                Xóa bộ lọc
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4 w-full">
            <div className="lg:flex lg:items-center lg:justify-between mb-6">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                  Gói ăn định kỳ
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {filteredPlans.length} kết quả được tìm thấy
                </p>
              </div>
              <div className="mt-5 flex lg:mt-0 lg:ml-4">
                <div className="relative w-full lg:w-auto">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={handleSearch}
                    placeholder="Tìm kiếm gói ăn..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent w-full"
                  />
                  {search && filteredPlans.length > 0 && (
                    <div className="absolute top-12 left-0 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-y-auto z-10">
                      {filteredPlans.map((plan) => (
                        <Link
                          key={plan.id}
                          href={`/plans/${plan.id}`}
                          onClick={() => setSearch('')}
                          className="flex items-center p-2 hover:bg-gray-100"
                        >
                          <Image
                            src={plan.image_url || 'https://via.placeholder.com/50'}
                            alt={plan.name}
                            className="w-10 h-10 object-cover rounded-md mr-2"
                            width={40}
                            height={40}
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-800">{plan.name}</p>
                            <p className="text-xs text-gray-500">
                              {plan.price.toLocaleString()} VNĐ
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                  {search && filteredPlans.length === 0 && (
                    <div className="absolute top-12 left-0 w-full bg-white border border-gray-200 rounded-md shadow-lg p-2 z-10">
                      <p className="text-sm text-gray-500">Không tìm thấy gói ăn nào.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {isLoading && <p className="mt-8 text-center">Đang tải...</p>}
            {error && <p className="mt-8 text-center text-red-500">{error}</p>}
            {!isLoading && !error && filteredPlans.length === 0 && (
              <p className="mt-8 text-center">Không tìm thấy gói ăn nào.</p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPlans.map((p) => (
                <PlansCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  description={p.description}
                  price={p.price}
                  durationDays={parseInt(p.duration) || 7}
                  mealsPerDay={p.mealsPerDay}
                  image={p.image_url}
                  popular={p.rating >= 4.8}
                  onSelect={(id) => router.push(`/plans/${id}`)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}