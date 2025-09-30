import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Users, IndianRupee, Share2, Heart, Clock, Star } from 'lucide-react';

const EventDetailsPage: React.FC = () => {
  const { id } = useParams();

  // Mock event data - in a real app, you'd fetch this based on the ID
  const event = {
    id: '1',
    title: 'Diwali Cultural Festival',
    description: 'Celebrate the festival of lights with traditional performances, food, and fireworks. Join us for an evening filled with cultural activities, delicious Indian cuisine, and spectacular fireworks display. This event brings together the community to celebrate one of India\'s most beloved festivals with dance performances, music, art exhibitions, and authentic Indian food stalls.',
    image: 'https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=1200',
    date: '2024-11-12',
    startTime: '18:00',
    endTime: '23:00',
    location: 'Pragati Maidan, New Delhi',
    fullAddress: 'Pragati Maidan, Mathura Road, New Delhi - 110001',
    price: 500,
    category: 'Cultural',
    organizer: 'Delhi Cultural Society',
    organizerImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    attendees: 250,
    totalCapacity: 500,
    rating: 4.8,
    reviews: 45,
    tags: ['Cultural', 'Festival', 'Traditional', 'Family-friendly'],
    highlights: [
      'Traditional dance performances',
      'Live music by renowned artists',
      'Authentic Indian food stalls',
      'Art and craft exhibitions',
      'Fireworks display',
      'Cultural competitions'
    ],
    schedule: [
      { time: '18:00', activity: 'Welcome & Registration' },
      { time: '18:30', activity: 'Traditional Dance Performance' },
      { time: '19:30', activity: 'Cultural Exhibition Opens' },
      { time: '20:00', activity: 'Live Music Concert' },
      { time: '21:00', activity: 'Food Festival Begins' },
      { time: '22:00', activity: 'Community Activities' },
      { time: '22:45', activity: 'Grand Fireworks Display' }
    ]
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-96 lg:h-[500px] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        
        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex space-x-3">
          <button className="bg-black/30 backdrop-blur-md text-white p-3 rounded-full hover:bg-black/50 transition-all">
            <Heart className="h-5 w-5" />
          </button>
          <button className="bg-black/30 backdrop-blur-md text-white p-3 rounded-full hover:bg-black/50 transition-all">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Title and Basic Info */}
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium">
              {event.category}
            </span>
            <div className="flex items-center text-yellow-400">
              <Star className="h-4 w-4 fill-current mr-1" />
              <span className="text-sm font-medium">{event.rating}</span>
              <span className="text-gray-300 text-sm ml-1">({event.reviews} reviews)</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            {event.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-200">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-emerald-400 mr-2" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-emerald-400 mr-2" />
              <span>{event.startTime} - {event.endTime}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-emerald-400 mr-2" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Description */}
            <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">About This Event</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                {event.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Event Highlights */}
            <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Event Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center">
                    <div className="bg-emerald-500/20 p-1 rounded-full mr-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span className="text-gray-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Event Schedule */}
            <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Event Schedule</h2>
              <div className="space-y-4">
                {event.schedule.map((item, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-700 rounded-lg">
                    <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-3 py-1 rounded-lg font-medium mr-4 min-w-fit">
                      {item.time}
                    </div>
                    <span className="text-gray-300">{item.activity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Location */}
            <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Location</h2>
              <div className="flex items-start space-x-4 mb-6">
                <MapPin className="h-6 w-6 text-emerald-400 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-white mb-1">{event.location}</h3>
                  <p className="text-gray-400">{event.fullAddress}</p>
                </div>
              </div>
              
              {/* Mock Map */}
              <div className="bg-gray-700 rounded-lg h-48 flex items-center justify-center">
                <p className="text-gray-400">Interactive map will be displayed here</p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 sticky top-24">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <IndianRupee className="h-6 w-6 text-emerald-400" />
                  <span className="text-3xl font-bold text-white">₹{event.price}</span>
                </div>
                <p className="text-gray-400">per person</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-gray-300">
                  <span>Available Tickets:</span>
                  <span className="text-white font-medium">
                    {event.totalCapacity - event.attendees} / {event.totalCapacity}
                  </span>
                </div>
                
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-2 rounded-full"
                    style={{ width: `${(event.attendees / event.totalCapacity) * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center text-gray-300">
                  <Users className="h-4 w-4 text-emerald-400 mr-2" />
                  <span>{event.attendees} people attending</span>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-4 rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium text-lg">
                Book Tickets
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                Free cancellation up to 24 hours before the event
              </p>
            </div>

            {/* Organizer Card */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Organized by</h3>
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={event.organizerImage}
                  alt={event.organizer}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-white">{event.organizer}</h4>
                  <div className="flex items-center text-yellow-400 text-sm">
                    <Star className="h-3 w-3 fill-current mr-1" />
                    <span>4.9 (120 events)</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button className="flex-1 bg-gray-700 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
                  View Profile
                </button>
                <button className="flex-1 border border-emerald-500 text-emerald-400 py-2 rounded-lg hover:bg-emerald-500/10 transition-colors">
                  Contact
                </button>
              </div>
            </div>

            {/* Share Card */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Share Event</h3>
              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Facebook
                </button>
                <button className="flex-1 bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-500 transition-colors">
                  Twitter
                </button>
                <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;