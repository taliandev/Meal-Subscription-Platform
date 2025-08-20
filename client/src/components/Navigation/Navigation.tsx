'use client';

import React from 'react';
import { Bell, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavigationProps {
  cart: any[];  
}

const Navigation: React.FC<NavigationProps> = ({ cart }) => {
  const pathname = usePathname();

  const pages = [
    { path: '/', label: 'Trang chủ' },
    { path: '/plans', label: 'Gói ăn' },
    { path: '/dishes', label: 'Món ăn' },
    { path: '/subscription', label: 'Đăng ký' },
  ];

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-green-600">MealBox</h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {pages.map((page) => (
                <Link
                  key={page.path}
                  href={page.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    pathname === page.path
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {page.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="h-6 w-6 text-gray-400" />
            <div className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-400" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </div>
            <User className="h-6 w-6 text-gray-400" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;