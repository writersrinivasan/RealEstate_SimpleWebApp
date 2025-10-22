# Contributing to TASA Real Estate

We welcome contributions to the TASA Real Estate platform! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

1. **Fork the Repository**
   ```bash
   # Fork the repo on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/RealEstate_SimpleWebApp.git
   cd RealEstate_SimpleWebApp
   ```

2. **Set Up Development Environment**
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React functional component patterns
- Use Tailwind CSS for styling
- Write descriptive component and function names
- Add JSDoc comments for complex functions

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(properties): add property search functionality
fix(auth): resolve login validation issue
docs(readme): update installation instructions
style(components): improve responsive design for mobile
```

### File Organization
```
src/
├── components/
│   ├── atoms/          # Basic UI elements
│   ├── molecules/      # Component combinations
│   ├── organisms/      # Complex components
│   └── templates/      # Page layouts
├── pages/              # Route-level components
├── hooks/              # Custom React hooks
├── utils/              # Pure utility functions
├── services/           # API calls and external services
├── types/              # TypeScript type definitions
└── store/              # State management
```

## 🧪 Testing

### Before Submitting
1. **Lint your code**
   ```bash
   npm run lint
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Test in different browsers**
   - Chrome/Chromium
   - Firefox
   - Safari (if on macOS)

4. **Test responsive design**
   - Mobile (< 768px)
   - Tablet (768px - 1024px)
   - Desktop (> 1024px)

### Manual Testing Checklist
- [ ] Homepage loads correctly
- [ ] Property search and filters work
- [ ] Property detail pages display properly
- [ ] Agent login works with demo credentials
- [ ] Dashboard displays analytics correctly
- [ ] Forms submit successfully
- [ ] Mobile responsive design works
- [ ] Navigation works on all screen sizes

## 🎯 Areas for Contribution

### High Priority
- [ ] Unit tests for components
- [ ] E2E tests with Playwright
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Performance optimizations
- [ ] SEO enhancements

### Medium Priority
- [ ] Additional property filters
- [ ] Advanced search features
- [ ] Image optimization
- [ ] Progressive Web App features
- [ ] Dark mode support

### Backend Integration
- [ ] Node.js/Express API endpoints
- [ ] MongoDB integration
- [ ] Authentication middleware
- [ ] Payment gateway integration
- [ ] Email notification system

### Documentation
- [ ] Component documentation
- [ ] API documentation
- [ ] Deployment guides
- [ ] Tutorial videos
- [ ] Architecture diagrams

## 🔧 Component Development

### Creating New Components
1. **Use TypeScript interfaces for props**
   ```typescript
   interface PropertyCardProps {
     property: Property;
     onInquiry?: (propertyId: string) => void;
   }

   const PropertyCard: React.FC<PropertyCardProps> = ({ property, onInquiry }) => {
     // Component implementation
   };
   ```

2. **Follow naming conventions**
   - Components: `PascalCase` (e.g., `PropertyCard`)
   - Files: `PascalCase.tsx` (e.g., `PropertyCard.tsx`)
   - Props interfaces: `ComponentNameProps`

3. **Use custom hooks for complex logic**
   ```typescript
   // hooks/usePropertySearch.ts
   export const usePropertySearch = () => {
     const [filters, setFilters] = useState<SearchFilters>({});
     // Hook logic
     return { filters, setFilters, searchResults };
   };
   ```

### State Management
- Use Zustand for global state
- Keep local state minimal
- Prefer derived state over stored state

## 🚦 Pull Request Process

1. **Ensure your PR has a clear title and description**
2. **Link any related issues**
3. **Add screenshots for UI changes**
4. **Update documentation if needed**
5. **Ensure all checks pass**

### PR Template
```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Manual testing completed
- [ ] Responsive design tested
- [ ] Cross-browser testing completed

## Screenshots
[Add screenshots for UI changes]

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment details**
   - OS and version
   - Browser and version
   - Node.js version
   - npm version

2. **Steps to reproduce**
   - Clear, numbered steps
   - Expected vs actual behavior
   - Screenshots/videos if applicable

3. **Additional context**
   - Console errors
   - Network tab information
   - Any error messages

## 💡 Feature Requests

For feature requests, please provide:

1. **Problem statement** - What problem does this solve?
2. **Proposed solution** - How should it work?
3. **Alternatives considered** - Other approaches you've thought of
4. **Additional context** - Screenshots, mockups, or examples

## 📞 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Email**: contact@tasarealestate.com

## 🏆 Recognition

Contributors will be:
- Listed in the project README
- Mentioned in release notes
- Invited to the contributors' Discord channel

Thank you for contributing to TASA Real Estate! 🎉
