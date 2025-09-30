import React, { useState } from 'react';
import { Calendar, MapPin, Users, Star, Heart, Share2, IndianRupee } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  price: number;
  category: string;
  organizer: string;
  attendees: number;
  rating: number;
  isLiked: boolean;
}

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const [isLiked, setIsLiked] = useState(event.isLiked);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 group hover:scale-105 border border-gray-700 hover:border-emerald-500/30">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 flex space-x-2">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              isLiked
                ? 'bg-red-500/80 text-white'
                : 'bg-black/30 text-white hover:bg-red-500/80'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 rounded-full bg-black/30 text-white backdrop-blur-md hover:bg-black/50 transition-all">
            <Share2 className="h-4 w-4" />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
            {event.title}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-400 ml-2">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium">{event.rating}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-3">
          {/* Date & Time */}
          <div className="flex items-center text-gray-300">
            <Calendar className="h-4 w-4 text-emerald-400 mr-3" />
            <span className="text-sm">
              {formatDate(event.date)} • {event.time}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center text-gray-300">
            <MapPin className="h-4 w-4 text-emerald-400 mr-3" />
            <span className="text-sm">{event.location}</span>
          </div>

          {/* Attendees */}
          <div className="flex items-center text-gray-300">
            <Users className="h-4 w-4 text-emerald-400 mr-3" />
            <span className="text-sm">{event.attendees} attending</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700">
          <div className="flex items-center text-emerald-400">
            <IndianRupee className="h-4 w-4" />
            <span className="font-bold text-lg">{event.price}</span>
          </div>
          <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-2 rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium">
            Book Now
          </button>
        </div>

        {/* Organizer */}
        <p className="text-xs text-gray-500 mt-3">
          by {event.organizer}
        </p>
      </div>
    </div>
  );
};

export default EventCard;