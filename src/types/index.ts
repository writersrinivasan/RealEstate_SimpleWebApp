// Type definitions for the TASA Real Estate application

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  area: number; // in square feet
  type: 'plot' | 'house' | 'apartment' | 'commercial';
  images: string[];
  features: string[];
  status: 'available' | 'sold' | 'reserved';
  agentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  isActive: boolean;
  joinedAt: Date;
}

export interface Sale {
  id: string;
  propertyId: string;
  agentId: string;
  buyerName: string;
  buyerEmail: string;
  salePrice: number;
  commission: number;
  saleDate: Date;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface Lead {
  id: string;
  propertyId: string;
  agentId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  createdAt: Date;
}

export interface DashboardStats {
  totalSales: number;
  totalRevenue: number;
  activeLeads: number;
  propertiesSold: number;
  monthlyData: MonthlyData[];
}

export interface MonthlyData {
  month: string;
  sales: number;
  revenue: number;
}

export interface PaymentIntent {
  id: string;
  propertyId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  clientSecret?: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  agent: Agent | null;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}

// Filter and search types
export interface PropertyFilters {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  location?: string;
  minArea?: number;
  maxArea?: number;
  status?: string;
}

export interface SearchParams extends PropertyFilters {
  query?: string;
  sortBy?: 'price' | 'area' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
