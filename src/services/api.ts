// API service layer for future backend integration
// Currently uses mock data, but structured for easy replacement with real APIs

import { 
  Property, 
  Agent, 
  LoginCredentials, 
  DashboardStats, 
  Lead, 
  PaymentIntent,
  ApiResponse,
  PaginatedResponse,
  SearchParams
} from '../types';

import { 
  mockProperties, 
  mockAgents, 
  mockDashboardStats, 
  mockLeads, 
  demoCredentials 
} from '../data/mockData';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const API_TIMEOUT = 10000;

// Utility function to simulate API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API response wrapper
const mockApiResponse = <T>(data: T, delay_ms = 500): Promise<ApiResponse<T>> => {
  return delay(delay_ms).then(() => ({
    success: true,
    data,
    message: 'Success'
  }));
};

// Authentication API
export const authApi = {
  // Login agent
  login: async (credentials: LoginCredentials): Promise<ApiResponse<{ agent: Agent; token: string }>> => {
    await delay(1000);
    
    if (credentials.email === demoCredentials.email && 
        credentials.password === demoCredentials.password) {
      
      const agent = mockAgents.find(a => a.email === 'rajesh@tasarealestate.com') || mockAgents[0];
      
      return {
        success: true,
        data: {
          agent,
          token: 'demo-jwt-token-123'
        }
      };
    } else {
      return {
        success: false,
        data: {} as any,
        error: 'Invalid email or password'
      };
    }
  },

  // Logout agent
  logout: async (): Promise<ApiResponse<null>> => {
    await delay(300);
    return {
      success: true,
      data: null,
      message: 'Logged out successfully'
    };
  },

  // Verify token
  verifyToken: async (token: string): Promise<ApiResponse<Agent>> => {
    await delay(500);
    
    if (token === 'demo-jwt-token-123') {
      return mockApiResponse(mockAgents[0]);
    }
    
    return {
      success: false,
      data: {} as any,
      error: 'Invalid token'
    };
  }
};

// Properties API
export const propertiesApi = {
  // Get all properties with search and filters
  getProperties: async (params?: SearchParams): Promise<ApiResponse<PaginatedResponse<Property>>> => {
    let properties = [...mockProperties];
    
    // Apply filters
    if (params?.type) {
      properties = properties.filter(p => p.type === params.type);
    }
    
    if (params?.location) {
      properties = properties.filter(p => 
        p.location.toLowerCase().includes(params.location!.toLowerCase())
      );
    }
    
    if (params?.minPrice) {
      properties = properties.filter(p => p.price >= params.minPrice!);
    }
    
    if (params?.maxPrice) {
      properties = properties.filter(p => p.price <= params.maxPrice!);
    }
    
    if (params?.query) {
      properties = properties.filter(p =>
        p.title.toLowerCase().includes(params.query!.toLowerCase()) ||
        p.description.toLowerCase().includes(params.query!.toLowerCase())
      );
    }
    
    // Apply sorting
    if (params?.sortBy) {
      properties.sort((a, b) => {
        const multiplier = params.sortOrder === 'desc' ? -1 : 1;
        
        switch (params.sortBy) {
          case 'price':
            return (a.price - b.price) * multiplier;
          case 'area':
            return (a.area - b.area) * multiplier;
          case 'createdAt':
            return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * multiplier;
          default:
            return 0;
        }
      });
    }
    
    // Apply pagination
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedProperties = properties.slice(startIndex, endIndex);
    
    return mockApiResponse({
      items: paginatedProperties,
      total: properties.length,
      page,
      totalPages: Math.ceil(properties.length / limit)
    });
  },

  // Get single property by ID
  getPropertyById: async (id: string): Promise<ApiResponse<Property>> => {
    const property = mockProperties.find(p => p.id === id);
    
    if (!property) {
      return {
        success: false,
        data: {} as any,
        error: 'Property not found'
      };
    }
    
    return mockApiResponse(property);
  },

  // Create property inquiry/lead
  createInquiry: async (propertyId: string, inquiryData: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }): Promise<ApiResponse<Lead>> => {
    const property = mockProperties.find(p => p.id === propertyId);
    
    if (!property) {
      return {
        success: false,
        data: {} as any,
        error: 'Property not found'
      };
    }
    
    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      propertyId,
      agentId: property.agentId,
      name: inquiryData.name,
      email: inquiryData.email,
      phone: inquiryData.phone,
      message: inquiryData.message,
      status: 'new',
      createdAt: new Date()
    };
    
    return mockApiResponse(newLead, 800);
  }
};

// Dashboard API
export const dashboardApi = {
  // Get dashboard statistics
  getStats: async (agentId: string): Promise<ApiResponse<DashboardStats>> => {
    // In production, this would filter stats by agent
    return mockApiResponse(mockDashboardStats, 800);
  },

  // Get agent leads
  getLeads: async (agentId: string): Promise<ApiResponse<Lead[]>> => {
    const agentLeads = mockLeads.filter(lead => lead.agentId === agentId);
    return mockApiResponse(agentLeads, 600);
  },

  // Update lead status
  updateLead: async (leadId: string, updates: Partial<Lead>): Promise<ApiResponse<Lead>> => {
    const lead = mockLeads.find(l => l.id === leadId);
    
    if (!lead) {
      return {
        success: false,
        data: {} as any,
        error: 'Lead not found'
      };
    }
    
    const updatedLead = { ...lead, ...updates };
    return mockApiResponse(updatedLead, 400);
  }
};

// Payment API
export const paymentApi = {
  // Create payment intent
  createPaymentIntent: async (propertyId: string, amount: number): Promise<ApiResponse<PaymentIntent>> => {
    const property = mockProperties.find(p => p.id === propertyId);
    
    if (!property) {
      return {
        success: false,
        data: {} as any,
        error: 'Property not found'
      };
    }
    
    const paymentIntent: PaymentIntent = {
      id: `pi_${Date.now()}`,
      propertyId,
      amount,
      currency: 'INR',
      status: 'pending',
      clientSecret: `pi_${Date.now()}_secret_demo`
    };
    
    return mockApiResponse(paymentIntent, 1000);
  },

  // Confirm payment
  confirmPayment: async (paymentIntentId: string): Promise<ApiResponse<PaymentIntent>> => {
    await delay(2000); // Simulate payment processing
    
    const paymentIntent: PaymentIntent = {
      id: paymentIntentId,
      propertyId: 'demo',
      amount: 100000,
      currency: 'INR',
      status: 'succeeded'
    };
    
    return mockApiResponse(paymentIntent);
  }
};

// Analytics API (for future Google Analytics integration)
export const analyticsApi = {
  // Track page view
  trackPageView: (path: string, title?: string) => {
    // In production, this would integrate with Google Analytics
    console.log('Analytics: Page view', { path, title });
    
    // Example Google Analytics 4 integration:
    // gtag('config', 'GA_MEASUREMENT_ID', {
    //   page_path: path,
    //   page_title: title
    // });
  },

  // Track event
  trackEvent: (eventName: string, properties?: Record<string, any>) => {
    console.log('Analytics: Event', { eventName, properties });
    
    // Example Google Analytics 4 integration:
    // gtag('event', eventName, properties);
  },

  // Track property view
  trackPropertyView: (propertyId: string) => {
    analyticsApi.trackEvent('property_view', {
      property_id: propertyId,
      timestamp: new Date().toISOString()
    });
  },

  // Track inquiry submission
  trackInquirySubmission: (propertyId: string) => {
    analyticsApi.trackEvent('inquiry_submitted', {
      property_id: propertyId,
      timestamp: new Date().toISOString()
    });
  }
};

export default {
  auth: authApi,
  properties: propertiesApi,
  dashboard: dashboardApi,
  payment: paymentApi,
  analytics: analyticsApi
};
