// Mock data for development and demonstration purposes
// In production, this would be replaced with actual API calls

import { Property, Agent, Sale, Lead, DashboardStats } from '../types';

// Sample properties data
export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Premium Residential Plot in Whitefield',
    description: 'Prime residential plot in the heart of Whitefield, Bangalore. Perfect for building your dream home with excellent connectivity and amenities nearby.',
    price: 8500000,
    location: 'Whitefield, Bangalore',
    area: 2400,
    type: 'plot',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800'
    ],
    features: ['DTCP Approved', 'Gated Community', 'Water Connection', 'Electricity', 'Park Facing'],
    status: 'available',
    agentId: 'agent1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Luxury Villa in Electronic City',
    description: '3BHK independent villa with modern amenities and spacious interiors. Located in a premium gated community with 24/7 security.',
    price: 12500000,
    location: 'Electronic City, Bangalore',
    area: 1800,
    type: 'house',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ],
    features: ['3 Bedrooms', '3 Bathrooms', 'Modular Kitchen', 'Parking', 'Swimming Pool Access'],
    status: 'available',
    agentId: 'agent1',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '3',
    title: 'Commercial Plot in Hebbal',
    description: 'Prime commercial plot suitable for office buildings, retail spaces, or mixed-use development. Excellent location with high visibility.',
    price: 15000000,
    location: 'Hebbal, Bangalore',
    area: 3000,
    type: 'commercial',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'
    ],
    features: ['Main Road Facing', 'Commercial Zone', 'Metro Connectivity', 'Wide Roads', 'Corner Plot'],
    status: 'available',
    agentId: 'agent2',
    createdAt: new Date('2024-01-28'),
    updatedAt: new Date('2024-01-28')
  },
  {
    id: '4',
    title: 'Affordable Plot in Sarjapur Road',
    description: 'Budget-friendly residential plot in the developing area of Sarjapur Road. Great investment opportunity with future growth potential.',
    price: 4500000,
    location: 'Sarjapur Road, Bangalore',
    area: 1200,
    type: 'plot',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800'
    ],
    features: ['Clear Title', 'Loan Available', 'Developing Area', 'Good Connectivity', 'Investment Potential'],
    status: 'reserved',
    agentId: 'agent2',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: '5',
    title: 'Luxury Apartment in Koramangala',
    description: 'Modern 2BHK apartment in prime Koramangala location with all amenities and excellent connectivity to IT corridors.',
    price: 9500000,
    location: 'Koramangala, Bangalore',
    area: 1100,
    type: 'apartment',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
    ],
    features: ['2 Bedrooms', '2 Bathrooms', 'Balcony', 'Gym Access', 'Central Location'],
    status: 'sold',
    agentId: 'agent1',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-02-15')
  }
];

// Sample agents data
export const mockAgents: Agent[] = [
  {
    id: 'agent1',
    name: 'Rajesh Kumar',
    email: 'rajesh@tasarealestate.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    isActive: true,
    joinedAt: new Date('2023-06-15')
  },
  {
    id: 'agent2',
    name: 'Priya Sharma',
    email: 'priya@tasarealestate.com',
    phone: '+91 87654 32109',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b047?w=150',
    isActive: true,
    joinedAt: new Date('2023-08-20')
  }
];

// Sample sales data
export const mockSales: Sale[] = [
  {
    id: 'sale1',
    propertyId: '5',
    agentId: 'agent1',
    buyerName: 'Amit Patel',
    buyerEmail: 'amit@email.com',
    salePrice: 9500000,
    commission: 190000,
    saleDate: new Date('2024-02-15'),
    status: 'completed'
  }
];

// Sample leads data
export const mockLeads: Lead[] = [
  {
    id: 'lead1',
    propertyId: '1',
    agentId: 'agent1',
    name: 'Suresh Reddy',
    email: 'suresh@email.com',
    phone: '+91 98765 12345',
    message: 'Interested in the Whitefield plot. Can we schedule a site visit?',
    status: 'new',
    createdAt: new Date('2024-02-20')
  },
  {
    id: 'lead2',
    propertyId: '2',
    agentId: 'agent1',
    name: 'Meera Singh',
    email: 'meera@email.com',
    phone: '+91 87654 21098',
    message: 'Looking for a villa in Electronic City. Is this still available?',
    status: 'contacted',
    createdAt: new Date('2024-02-18')
  },
  {
    id: 'lead3',
    propertyId: '3',
    agentId: 'agent2',
    name: 'Corporate Ventures Ltd',
    email: 'info@corporateventures.com',
    phone: '+91 99887 76655',
    message: 'Interested in commercial plot for office development.',
    status: 'qualified',
    createdAt: new Date('2024-02-16')
  }
];

// Dashboard statistics
export const mockDashboardStats: DashboardStats = {
  totalSales: 1,
  totalRevenue: 9500000,
  activeLeads: 3,
  propertiesSold: 1,
  monthlyData: [
    { month: 'Jan', sales: 0, revenue: 0 },
    { month: 'Feb', sales: 1, revenue: 9500000 },
    { month: 'Mar', sales: 0, revenue: 0 },
    { month: 'Apr', sales: 0, revenue: 0 },
    { month: 'May', sales: 0, revenue: 0 },
    { month: 'Jun', sales: 0, revenue: 0 }
  ]
};

// Demo credentials for agent login
export const demoCredentials = {
  email: 'demo@tasarealestate.com',
  password: 'demo123'
};
