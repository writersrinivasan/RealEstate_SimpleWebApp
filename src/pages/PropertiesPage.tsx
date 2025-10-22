import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { usePropertiesStore } from '../store';
import PropertyCard from '../components/properties/PropertyCard';

const PropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('query') || '');
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    location: searchParams.get('location') || '',
    minPrice: Number(searchParams.get('minPrice')) || 0,
    maxPrice: Number(searchParams.get('maxPrice')) || 50000000
  });

  const {
    filteredProperties,
    loading,
    searchProperties,
    filterProperties,
    resetFilters
  } = usePropertiesStore();

  // Property types for filter
  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'plot', label: 'Plots' },
    { value: 'house', label: 'Houses' },
    { value: 'apartment', label: 'Apartments' },
    { value: 'commercial', label: 'Commercial' }
  ];

  // Popular locations for filter
  const locations = [
    'Whitefield', 'Electronic City', 'Koramangala', 'Hebbal', 
    'Sarjapur Road', 'Bannerghatta Road', 'HSR Layout', 'Indiranagar'
  ];

  // Price ranges
  const priceRanges = [
    { label: 'Any Price', min: 0, max: 50000000 },
    { label: 'Under ₹50L', min: 0, max: 5000000 },
    { label: '₹50L - ₹1Cr', min: 5000000, max: 10000000 },
    { label: '₹1Cr - ₹2Cr', min: 10000000, max: 20000000 },
    { label: '₹2Cr+', min: 20000000, max: 50000000 }
  ];

  // Apply search and filters on component mount
  useEffect(() => {
    const type = searchParams.get('type');
    const location = searchParams.get('location');
    const query = searchParams.get('query');

    if (query) {
      searchProperties(query);
    }

    if (type || location) {
      filterProperties({
        type: type || '',
        location: location || '',
        minPrice: 0,
        maxPrice: 50000000
      });
    }
  }, [searchParams, searchProperties, filterProperties]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchProperties(searchQuery);
    
    // Update URL params
    const newParams = new URLSearchParams(searchParams);
    if (searchQuery) {
      newParams.set('query', searchQuery);
    } else {
      newParams.delete('query');
    }
    setSearchParams(newParams);
  };

  const handleFilterChange = (filterType: string, value: string | number) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    filterProperties(newFilters);

    // Update URL params
    const newParams = new URLSearchParams(searchParams);
    Object.entries(newFilters).forEach(([key, val]) => {
      if (val && val !== 0) {
        newParams.set(key, String(val));
      } else {
        newParams.delete(key);
      }
    });
    setSearchParams(newParams);
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    const newFilters = { ...filters, minPrice: min, maxPrice: max };
    setFilters(newFilters);
    filterProperties(newFilters);

    // Update URL params
    const newParams = new URLSearchParams(searchParams);
    newParams.set('minPrice', String(min));
    newParams.set('maxPrice', String(max));
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setFilters({
      type: '',
      location: '',
      minPrice: 0,
      maxPrice: 50000000
    });
    setSearchQuery('');
    resetFilters();
    setSearchParams({});
  };

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)}Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    } else {
      return `₹${price.toLocaleString()}`;
    }
  };

  const activeFiltersCount = Object.values(filters).filter(v => 
    v && v !== '' && v !== 0 && v !== 50000000
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
              <p className="mt-2 text-gray-600">
                Discover your perfect property from our curated collection
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 lg:flex-none lg:w-96">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search properties, locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 text-white px-4 py-1.5 rounded-md hover:bg-primary-700 transition-colors text-sm font-medium"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full flex items-center justify-between p-3 bg-white border border-gray-300 rounded-lg"
              >
                <span className="flex items-center font-medium">
                  <SlidersHorizontal className="h-5 w-5 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </span>
                <Filter className="h-5 w-5" />
              </button>
            </div>

            {/* Filters Panel */}
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Property Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Property Type
                    </label>
                    <div className="space-y-2">
                      {propertyTypes.map((type) => (
                        <label key={type.value} className="flex items-center">
                          <input
                            type="radio"
                            name="propertyType"
                            value={type.value}
                            checked={filters.type === type.value}
                            onChange={(e) => handleFilterChange('type', e.target.value)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                          />
                          <span className="ml-3 text-sm text-gray-700">{type.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Location
                    </label>
                    <select
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">All Locations</option>
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Price Range
                    </label>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <label key={range.label} className="flex items-center">
                          <input
                            type="radio"
                            name="priceRange"
                            checked={filters.minPrice === range.min && filters.maxPrice === range.max}
                            onChange={() => handlePriceRangeChange(range.min, range.max)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                          />
                          <span className="ml-3 text-sm text-gray-700">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-lg font-medium text-gray-900">
                  {loading ? 'Loading...' : `${filteredProperties.length} Properties Found`}
                </h2>
                
                {/* Active Filters */}
                {activeFiltersCount > 0 && (
                  <div className="flex items-center space-x-2">
                    {filters.type && (
                      <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                        {propertyTypes.find(t => t.value === filters.type)?.label}
                        <button
                          onClick={() => handleFilterChange('type', '')}
                          className="ml-1 text-primary-600 hover:text-primary-800"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {filters.location && (
                      <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                        {filters.location}
                        <button
                          onClick={() => handleFilterChange('location', '')}
                          className="ml-1 text-primary-600 hover:text-primary-800"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {(filters.minPrice > 0 || filters.maxPrice < 50000000) && (
                      <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                        {formatPrice(filters.minPrice)} - {formatPrice(filters.maxPrice)}
                        <button
                          onClick={() => handlePriceRangeChange(0, 50000000)}
                          className="ml-1 text-primary-600 hover:text-primary-800"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Properties Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="card p-6 animate-pulse">
                    <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No properties found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    We couldn't find any properties matching your criteria. 
                    Try adjusting your filters or search terms.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPage;
