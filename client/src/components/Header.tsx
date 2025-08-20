

'use client';

import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X, UtensilsCrossed, LogOut, Settings, Shield } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '../app/authen/hooks/useAuth';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Gói ăn', href: '/plans' },
    { label: 'Thực đơn', href: '/menu' },
    { label: 'FAQS', href: '/FAQS' },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);

  const handleLogout = async () => {
    await logout();
    setIsUserMenuOpen(false);
  };

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.user-menu')) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white">
              <UtensilsCrossed size={24} />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-800">FreshMeal</span>
              <p className="text-xs text-gray-500 -mt-1">Đà Nẵng</p>
            </div>
          </Link>

          <nav className="hidden lg:flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-lg transition-all duration-200 hidden sm:block" title="Tìm kiếm">
              <Search size={20} />
            </button>
            <button className="relative p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-lg transition-all duration-200 hidden sm:block" title="Giỏ hàng">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            
            {isAuthenticated ? (
              // User menu when authenticated
              <div className="relative user-menu">
                <button
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-2 p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {user?.full_name?.charAt(0) || 'U'}
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{user?.full_name}</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{user?.full_name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    
                    {user?.role === 'admin' && (
                      <Link
                        href="/admin/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Admin Dashboard
                      </Link>
                    )}
                    
                    <Link
                      href="/account"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Tài khoản
                    </Link>
                    
                    <Link
                      href="/account/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Cài đặt
                    </Link>
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Login/Register buttons when not authenticated
              <div className="flex space-x-2">
                <Link href="/authen/login" className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-500 hover:to-green-700 transform hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm">
                  Đăng nhập
                </Link>
                <Link href="/authen/register" className="border-2 border-green-500 text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200 text-sm">
                  Đăng ký
                </Link>
              </div>
            )}
            
            <button onClick={toggleMobileMenu} className="lg:hidden p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-2 py-2 text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="px-2 py-2 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-900">{user?.full_name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                
                {user?.role === 'admin' && (
                  <Link
                    href="/admin/dashboard"
                    className="block px-2 py-2 text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}
                
                <Link
                  href="/account"
                  className="block px-2 py-2 text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Tài khoản
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/authen/login" className="bg-gradient-to-r from-green-400 to-green-600 text-white text-center px-4 py-3 rounded-lg font-semibold">
                  Đăng nhập
                </Link>
                <Link href="/authen/register" className="border-2 border-green-500 text-green-600 text-center px-4 py-3 rounded-lg font-semibold">
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;