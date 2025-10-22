// State management store using Zustand
// This handles authentication, properties, and application state

import { create } from 'zustand';
import { Agent, Property, Lead, DashboardStats, LoginCredentials, AuthState } from '../types';
import { mockProperties, mockAgents, mockLeads, mockDashboardStats, demoCredentials } from '../data/mockData';

// Authentication Store
interface AuthStore extends AuthState {
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  isAuthenticated: false,
  agent: null,
  loading: false,
  
  setLoading: (loading: boolean) => set({ loading }),
  
  login: async (credentials: LoginCredentials): Promise<boolean> => {
    set({ loading: true });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    try {
      // Mock authentication - in production, this would be an API call
      if (credentials.email === demoCredentials.email && 
          credentials.password === demoCredentials.password) {
        
        const agent = mockAgents.find(a => a.email === 'rajesh@tasarealestate.com') || mockAgents[0];
        
        set({ 
          isAuthenticated: true, 
          agent,
          loading: false 
        });
        
        // Store auth state in localStorage for persistence
        localStorage.setItem('authToken', 'demo-token-123');
        localStorage.setItem('agentId', agent.id);
        
        return true;
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      set({ loading: false });
      return false;
    }
  },
  
  logout: () => {
    set({ 
      isAuthenticated: false, 
      agent: null 
    });
    localStorage.removeItem('authToken');
    localStorage.removeItem('agentId');
  }
}));

// Add initializeAuth as a separate function
export const initializeAuth = () => {
  const token = localStorage.getItem('authToken');
  const agentId = localStorage.getItem('agentId');
  
  if (token && agentId) {
    const agent = mockAgents.find(a => a.id === agentId);
    if (agent) {
      useAuthStore.setState({
        isAuthenticated: true,
        agent
      });
    }
  }
};

// Properties Store
interface PropertiesStore {
  properties: Property[];
  filteredProperties: Property[];
  loading: boolean;
  searchQuery: string;
  filters: {
    type: string;
    location: string;
    minPrice: number;
    maxPrice: number;
  };
  
  fetchProperties: () => Promise<void>;
  searchProperties: (query: string) => void;
  filterProperties: (filters: Partial<PropertiesStore['filters']>) => void;
  getPropertyById: (id: string) => Property | undefined;
  resetFilters: () => void;
}

export const usePropertiesStore = create<PropertiesStore>((set, get) => ({
  properties: [],
  filteredProperties: [],
  loading: false,
  searchQuery: '',
  filters: {
    type: '',
    location: '',
    minPrice: 0,
    maxPrice: 50000000
  },
  
  fetchProperties: async () => {
    set({ loading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set({ 
      properties: mockProperties,
      filteredProperties: mockProperties,
      loading: false 
    });
  },
  
  searchProperties: (query: string) => {
    const { properties, filters } = get();
    set({ searchQuery: query });
    
    let filtered = properties;
    
    if (query) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.location.toLowerCase().includes(query.toLowerCase()) ||
        property.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    // Apply existing filters
    filtered = applyFilters(filtered, filters);
    
    set({ filteredProperties: filtered });
  },
  
  filterProperties: (newFilters) => {
    const { properties, searchQuery } = get();
    const updatedFilters = { ...get().filters, ...newFilters };
    
    set({ filters: updatedFilters });
    
    let filtered = properties;
    
    // Apply search query first
    if (searchQuery) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply filters
    filtered = applyFilters(filtered, updatedFilters);
    
    set({ filteredProperties: filtered });
  },
  
  getPropertyById: (id: string) => {
    return get().properties.find(p => p.id === id);
  },
  
  resetFilters: () => {
    set({
      filters: {
        type: '',
        location: '',
        minPrice: 0,
        maxPrice: 50000000
      },
      searchQuery: '',
      filteredProperties: get().properties
    });
  }
}));

// Helper function to apply filters
const applyFilters = (properties: Property[], filters: PropertiesStore['filters']) => {
  return properties.filter(property => {
    if (filters.type && property.type !== filters.type) return false;
    if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (property.price < filters.minPrice || property.price > filters.maxPrice) return false;
    
    return true;
  });
};

// Dashboard Store
interface DashboardStore {
  stats: DashboardStats | null;
  leads: Lead[];
  loading: boolean;
  
  fetchDashboardData: (agentId: string) => Promise<void>;
  updateLeadStatus: (leadId: string, status: Lead['status']) => void;
}

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  stats: null,
  leads: [],
  loading: false,
  
  fetchDashboardData: async (agentId: string) => {
    set({ loading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Filter leads for the specific agent
    const agentLeads = mockLeads.filter(lead => lead.agentId === agentId);
    
    set({
      stats: mockDashboardStats,
      leads: agentLeads,
      loading: false
    });
  },
  
  updateLeadStatus: (leadId: string, status: Lead['status']) => {
    const { leads } = get();
    const updatedLeads = leads.map(lead =>
      lead.id === leadId ? { ...lead, status } : lead
    );
    
    set({ leads: updatedLeads });
  }
}));
