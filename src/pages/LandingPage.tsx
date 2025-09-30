import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Filter, Star, Heart, Share2 } from 'lucide-react';
import EventCard from '../components/EventCard';
import FilterPanel from '../components/FilterPanel';

const LandingPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: '',
    location: '',
    date: '',
    price: 'all'
  });

  // Mock events data
  const events = [
    {
      id: '1',
      title: 'Diwali Cultural Festival',
      description: 'Celebrate the festival of lights with traditional performances, food, and fireworks.',
      image: 'https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-11-12',
      time: '18:00',
      location: 'Delhi, India',
      price: 500,
      category: 'Cultural',
      organizer: 'Delhi Cultural Society',
      attendees: 250,
      rating: 4.8,
      isLiked: false
    },
    {
      id: '2',
      title: 'Tech Innovation Summit',
      description: 'Join industry leaders discussing the future of technology and innovation in India.',
      image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-11-15',
      time: '09:00',
      location: 'Bangalore, India',
      price: 2000,
      category: 'Technology',
      organizer: 'Tech India',
      attendees: 500,
      rating: 4.9,
      isLiked: true
    },
    {
      id: '3',
      title: 'Classical Music Concert',
      description: 'An evening of soulful classical music by renowned Indian artists.',
      image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-11-20',
      time: '19:30',
      location: 'Mumbai, India',
      price: 1500,
      category: 'Music',
      organizer: 'Mumbai Music Academy',
      attendees: 300,
      rating: 4.7,
      isLiked: false
    },
    {
      id: '4',
      title: 'Startup Networking Meet',
      description: 'Connect with entrepreneurs and investors in this exclusive networking event.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-11-18',
      time: '17:00',
      location: 'Pune, India',
      price: 800,
      category: 'Business',
      organizer: 'Startup India',
      attendees: 150,
      rating: 4.6,
      isLiked: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-emerald-900/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-300 bg-clip-text text-transparent">
              Discover Events
            </span>
            <br />
            <span className="text-white">Near You</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Find and join amazing local events, connect with your community, and create unforgettable experiences
          </p>

          {/* Search Bar */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search for events, concerts, workshops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="City, State"
                  className="w-full pl-12 pr-4 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-xl flex items-center justify-center space-x-2 hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Panel */}
      {showFilters && (
        <FilterPanel
          filters={selectedFilters}
          onFiltersChange={setSelectedFilters}
          onClose={() => setShowFilters(false)}
        />
      )}

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                1000+
              </div>
              <p className="text-gray-400 text-lg">Events</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <p className="text-gray-400 text-lg">Cities</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <p className="text-gray-400 text-lg">Users</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                4.8★
              </div>
              <p className="text-gray-400 text-lg">Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Recommended Events
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover handpicked events tailored to your interests and location
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium">
              View All Events
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Browse by Category
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: 'Cultural', icon: '🎭', count: 150 },
              { name: 'Technology', icon: '💻', count: 89 },
              { name: 'Music', icon: '🎵', count: 124 },
              { name: 'Business', icon: '💼', count: 67 },
              { name: 'Sports', icon: '⚽', count: 95 },
              { name: 'Food', icon: '🍽️', count: 78 }
            ].map((category) => (
              <div
                key={category.name}
                className="bg-gray-800 hover:bg-gray-700 rounded-xl p-6 text-center cursor-pointer transition-all hover:scale-105 border border-gray-700 hover:border-emerald-500/50"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-white font-semibold mb-1">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.count} events</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;