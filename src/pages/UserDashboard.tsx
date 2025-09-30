import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Calendar, Heart, User, Settings, Ticket, TrendingUp } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const location = useLocation();

  const sidebarItems = [
    { path: '/dashboard', name: 'Dashboard', icon: TrendingUp },
    { path: '/dashboard/events', name: 'My Events', icon: Calendar },
    { path: '/dashboard/tickets', name: 'My Tickets', icon: Ticket },
    { path: '/dashboard/saved', name: 'Saved Events', icon: Heart },
    { path: '/dashboard/profile', name: 'Profile', icon: Settings }
  ];

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 border-r border-gray-700">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-8">My Dashboard</h2>
          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<UserOverview />} />
          <Route path="/events" element={<UserEvents />} />
          <Route path="/tickets" element={<UserTickets />} />
          <Route path="/saved" element={<SavedEvents />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </div>
    </div>
  );
};

const UserOverview: React.FC = () => {
  const userStats = {
    eventsAttended: 12,
    upcomingEvents: 3,
    savedEvents: 8,
    totalSpent: 15000
  };

  const upcomingEvents = [
    { id: 1, name: 'Tech Innovation Summit', date: '2024-11-15', location: 'Bangalore' },
    { id: 2, name: 'Classical Music Concert', date: '2024-11-20', location: 'Mumbai' },
    { id: 3, name: 'Startup Networking Meet', date: '2024-11-18', location: 'Pune' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Welcome Back!</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Events Attended</p>
              <p className="text-3xl font-bold text-white">{userStats.eventsAttended}</p>
            </div>
            <div className="bg-emerald-500/20 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Upcoming Events</p>
              <p className="text-3xl font-bold text-white">{userStats.upcomingEvents}</p>
            </div>
            <div className="bg-cyan-500/20 p-3 rounded-lg">
              <Ticket className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Saved Events</p>
              <p className="text-3xl font-bold text-white">{userStats.savedEvents}</p>
            </div>
            <div className="bg-pink-500/20 p-3 rounded-lg">
              <Heart className="h-6 w-6 text-pink-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Spent</p>
              <p className="text-3xl font-bold text-white">₹{userStats.totalSpent.toLocaleString()}</p>
            </div>
            <div className="bg-yellow-500/20 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Upcoming Events</h3>
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-white">{event.name}</h4>
                <p className="text-gray-400 text-sm">{event.date} • {event.location}</p>
              </div>
              <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all">
                View Ticket
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Placeholder components for other user dashboard routes
const UserEvents: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">My Events</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Your registered events will appear here...</p>
    </div>
  </div>
);

const UserTickets: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">My Tickets</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Ticket className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Your event tickets will appear here...</p>
    </div>
  </div>
);

const SavedEvents: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Saved Events</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Heart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Your saved events will appear here...</p>
    </div>
  </div>
);

const UserProfile: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Profile Settings</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <User className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Profile management interface coming soon...</p>
    </div>
  </div>
);

export default UserDashboard;