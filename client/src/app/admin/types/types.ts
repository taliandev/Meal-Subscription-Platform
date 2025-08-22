export interface User {
    id: string;
    full_name: string;
    email: string;
    phone: string;
    role: string;
    status: string;
    created_at: string;
  }
  
  export interface Partner {
    id: string;
    business_name: string;
    tax_id: string;
    status: string;
    rating_avg: number;
    total_orders: number;
    user: {
      full_name: string;
      email: string;
      phone: string;
    };
    created_at: string;
  }
  
  export interface Address {
    id: string;
    type: string;
    contact_name: string;
    contact_phone: string;
    address_line: string;
    city: string;
    district: string;
    is_default: boolean;
    created_at: string;
  }
  
  export interface DashboardStats {
    totalUsers: number;
    totalPartners: number;
    totalOrders: number;
    totalRevenue: number;
  }