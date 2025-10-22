import { Link } from 'react-router-dom';
import { Search, MapPin, TrendingUp, Shield, Users, Award } from 'lucide-react';
import { useEffect } from 'react';
import { usePropertiesStore } from '../store';
import PropertyCard from '../components/properties/PropertyCard';

const HomePage = () => {
  const { properties, fetchProperties, loading } = usePropertiesStore();

  useEffect(() => {
    if (properties.length === 0) {
      fetchProperties();
    }
  }, [properties.length, fetchProperties]);

  // Get featured properties (first 3 available ones)
  const featuredProperties = properties
    .filter(p => p.status === 'available')
    .slice(0, 3);

  const features = [
    {
      icon: Shield,
      title: 'Verified Properties',
      description: 'All properties are legally verified with clear titles and proper documentation.'
    },
    {
      icon: Users,
      title: 'Expert Agents',
      description: 'Work with experienced real estate professionals who know the market inside out.'
    },
    {
      icon: TrendingUp,
      title: 'Investment Guidance',
      description: 'Get expert advice on property investments and market trends in Bangalore.'
    },
    {
      icon: Award,
      title: 'Trusted Service',
      description: 'Years of experience in Bangalore real estate with thousands of satisfied customers.'
    }
  ];

  const locations = [
    { name: 'Whitefield', count: 25 },
    { name: 'Electronic City', count: 18 },
    { name: 'Koramangala', count: 12 },
    { name: 'Hebbal', count: 15 },
    { name: 'Sarjapur Road', count: 22 },
    { name: 'Bannerghatta Road', count: 14 }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Find Your Perfect
              <span className="text-accent-500"> Property</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Discover premium plots, houses, and commercial spaces in Bangalore's most sought-after locations
            </p>
            
            {/* Quick Search */}
            <div className="max-w-2xl mx-auto">
              <Link
                to="/properties"
                className="inline-flex items-center space-x-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                <Search className="h-6 w-6" />
                <span>Explore All Properties</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Featured Properties
            </h2>
            <p className="text-xl text-gray-600">
              Handpicked premium properties in prime locations
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card p-6 animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/properties"
              className="btn-primary text-lg px-8 py-3"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Popular Locations
            </h2>
            <p className="text-xl text-gray-600">
              Explore properties in Bangalore's most desirable areas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {locations.map((location) => (
              <Link
                key={location.name}
                to={`/properties?location=${encodeURIComponent(location.name)}`}
                className="group p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-5 w-5 text-primary-600" />
                  <span className="font-semibold text-gray-900 group-hover:text-primary-700">
                    {location.name}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {location.count} Properties
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose TASA Real Estate?
            </h2>
            <p className="text-xl text-gray-300">
              We make property buying simple, secure, and profitable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Browse our extensive collection of verified properties or speak with our expert agents
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/properties"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Browse Properties
            </Link>
            <a
              href="tel:+918012345678"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-colors"
            >
              Call Our Experts
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
