import React from 'react';
import { X, Calendar, MapPin, IndianRupee, Tag } from 'lucide-react';

interface FilterPanelProps {
  filters: {
    category: string;
    location: string;
    date: string;
    price: string;
  };
  onFiltersChange: (filters: any) => void;
  onClose: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFiltersChange, onClose }) => {
  const categories = [
    'All Categories',
    'Cultural',
    'Technology',
    'Music',
    'Business',
    'Sports',
    'Food',
    'Art',
    'Education',
    'Health'
  ];

  const states = [
    'All States',
    'Delhi',
    'Maharashtra',
    'Karnataka',
    'Tamil Nadu',
    'Gujarat',
    'Rajasthan',
    'West Bengal',
    'Uttar Pradesh',
    'Telangana'
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'free', label: 'Free' },
    { value: '0-500', label: '₹0 - ₹500' },
    { value: '500-1000', label: '₹500 - ₹1,000' },
    { value: '1000-2000', label: '₹1,000 - ₹2,000' },
    { value: '2000+', label: '₹2,000+' }
  ];

  const updateFilter = (key: string, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      category: '',
      location: '',
      date: '',
      price: 'all'
    });
  };

  return (
    <div className="bg-gray-800/95 backdrop-blur-sm border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Filter Events</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Category Filter */}
          <div>
            <label className="flex items-center text-emerald-400 mb-3">
              <Tag className="h-4 w-4 mr-2" />
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              {categories.map((category) => (
                <option key={category} value={category === 'All Categories' ? '' : category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label className="flex items-center text-emerald-400 mb-3">
              <MapPin className="h-4 w-4 mr-2" />
              State
            </label>
            <select
              value={filters.location}
              onChange={(e) => updateFilter('location', e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              {states.map((state) => (
                <option key={state} value={state === 'All States' ? '' : state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div>
            <label className="flex items-center text-emerald-400 mb-3">
              <Calendar className="h-4 w-4 mr-2" />
              Date
            </label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => updateFilter('date', e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          {/* Price Filter */}
          <div>
            <label className="flex items-center text-emerald-400 mb-3">
              <IndianRupee className="h-4 w-4 mr-2" />
              Price Range
            </label>
            <select
              value={filters.price}
              onChange={(e) => updateFilter('price', e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={clearFilters}
            className="text-gray-400 hover:text-white transition-colors"
          >
            Clear all filters
          </button>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-2 rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;