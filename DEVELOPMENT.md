# 🏗️ Development Setup Instructions

## Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

3. **Start Development Server**
```bash
npm run dev
```

4. **Open in Browser**
Navigate to `http://localhost:3000`

## Demo Access

### Agent Login
- **Email**: `demo@tasarealestate.com`
- **Password**: `demo123`

### Test Features
1. Browse properties on homepage
2. Use search and filters on properties page
3. View detailed property information
4. Submit inquiries (forms work but don't send emails)
5. Login as agent to see dashboard with analytics
6. Test payment flow (demo mode, no actual charges)

## Available Scripts

```bash
# Development
npm run dev          # Start dev server with HMR
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Type Checking
npx tsc --noEmit     # Check TypeScript types
```

## Development Workflow

### 1. Code Structure
- Follow component-based architecture
- Use TypeScript for type safety
- Implement responsive design first
- Write reusable components in `/components`
- Keep pages simple and focused in `/pages`

### 2. State Management
- Use Zustand for global state
- Keep local state in components when appropriate
- Update stores for data fetching and caching

### 3. Styling Guidelines
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Use custom CSS classes for complex styles in `/src/index.css`
- Maintain consistent color scheme and spacing

### 4. API Integration
Current implementation uses mock data in `/src/services/api.ts`. To integrate real backend:

```typescript
// Replace mock implementations with actual API calls
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const propertiesApi = {
  getProperties: async (params?: SearchParams) => {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });
    return response.json();
  }
};
```

## Backend Integration Checklist

### Phase 1: Core API
- [ ] Set up Express.js server
- [ ] Implement authentication endpoints
- [ ] Create property CRUD operations
- [ ] Add inquiry/lead management
- [ ] Set up database (MongoDB)

### Phase 2: Advanced Features
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications (SendGrid/Mailgun)
- [ ] Image upload and storage (AWS S3/Cloudinary)
- [ ] Search optimization (Elasticsearch)

### Phase 3: Analytics & Monitoring
- [ ] Google Analytics integration
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)
- [ ] User behavior analytics

## Production Deployment

### 1. Build Configuration
```bash
npm run build
```

### 2. Environment Variables
Set these in your production environment:
```env
VITE_API_URL=https://api.yourdomain.com
VITE_STRIPE_PUBLIC_KEY=pk_live_...
VITE_GA_TRACKING_ID=G-...
```

### 3. Deployment Options

**Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Netlify**
```bash
# Build and deploy
npm run build
# Upload dist/ folder to Netlify
```

**Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Testing Strategy

### Unit Tests (Future Implementation)
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

Example test structure:
```typescript
// src/components/__tests__/PropertyCard.test.tsx
import { render, screen } from '@testing-library/react';
import PropertyCard from '../properties/PropertyCard';

describe('PropertyCard', () => {
  test('displays property information correctly', () => {
    // Test implementation
  });
});
```

### E2E Tests (Future Implementation)
```bash
npm install --save-dev playwright
```

## Performance Optimization

### Current Optimizations
- Vite for fast builds and HMR
- Code splitting with React Router
- Optimized images with proper alt tags
- Lazy loading for images

### Future Optimizations
- Implement React.lazy for route-based code splitting
- Add service worker for caching
- Optimize bundle size with webpack-bundle-analyzer
- Implement virtual scrolling for large property lists

## Troubleshooting

### Common Issues

**1. TypeScript Errors**
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm install
```

**2. Build Errors**
```bash
# Clear all caches and reinstall
rm -rf node_modules dist
npm install
npm run build
```

**3. Styling Issues**
- Ensure Tailwind CSS is properly configured
- Check for conflicting CSS classes
- Verify responsive breakpoints

### Development Tips
- Use React Developer Tools browser extension
- Install Tailwind CSS IntelliSense VS Code extension
- Enable TypeScript strict mode for better type checking
- Use Chrome DevTools for performance profiling

## Contributing Guidelines

1. **Branch Naming**
   - `feature/property-search`
   - `bugfix/login-validation`
   - `hotfix/payment-error`

2. **Commit Messages**
   ```
   feat: add property search functionality
   fix: resolve login validation issue
   docs: update README with setup instructions
   style: improve responsive design for mobile
   ```

3. **Pull Request Process**
   - Create feature branch from main
   - Write descriptive PR description
   - Ensure all tests pass
   - Request code review
   - Merge after approval

## Support & Resources

- **React Docs**: https://react.dev/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vite Guide**: https://vitejs.dev/guide/
- **Zustand Docs**: https://zustand-demo.pmnd.rs/

For technical questions, create an issue in the repository or contact the development team.
