import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { BarChart, Calendar, Users, IndianRupee, Plus, Settings, TrendingUp, Eye } from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  
  // Mock data
  const dashboardStats = {
    totalEvents: 45,
    totalRegistrations: 1250,
    totalRevenue: 125000,
    activeEvents: 12
  };

  const revenueData = [
    { month: 'Jan', revenue: 12000, events: 8 },
    { month: 'Feb', revenue: 15000, events: 12 },
    { month: 'Mar', revenue: 18000, events: 15 },
    { month: 'Apr', revenue: 22000, events: 18 },
    { month: 'May', revenue: 25000, events: 20 },
    { month: 'Jun', revenue: 28000, events: 22 }
  ];

  const eventCategoryData = [
    { name: 'Technology', value: 35, color: '#10B981' },
    { name: 'Cultural', value: 25, color: '#06B6D4' },
    { name: 'Music', value: 20, color: '#8B5CF6' },
    { name: 'Business', value: 15, color: '#F59E0B' },
    { name: 'Others', value: 5, color: '#EF4444' }
  ];

  const recentEvents = [
    { id: 1, name: 'Tech Innovation Summit', registrations: 250, revenue: 50000, status: 'Active' },
    { id: 2, name: 'Cultural Festival', registrations: 180, revenue: 36000, status: 'Completed' },
    { id: 3, name: 'Music Concert', registrations: 300, revenue: 75000, status: 'Active' },
    { id: 4, name: 'Business Conference', registrations: 120, revenue: 30000, status: 'Draft' }
  ];

  const sidebarItems = [
    { path: '/admin', name: 'Dashboard', icon: BarChart },
    { path: '/admin/events', name: 'All Events', icon: Calendar },
    { path: '/admin/registrations', name: 'Registrations', icon: Users },
    { path: '/admin/payments', name: 'Payments', icon: IndianRupee },
    { path: '/admin/analytics', name: 'Analytics', icon: TrendingUp },
    { path: '/admin/profile', name: 'Profile', icon: Settings }
  ];

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 border-r border-gray-700">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-8">Admin Dashboard</h2>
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
          <Route path="/" element={<AdminOverview stats={dashboardStats} revenueData={revenueData} categoryData={eventCategoryData} recentEvents={recentEvents} />} />
          <Route path="/events" element={<AdminEvents />} />
          <Route path="/registrations" element={<AdminRegistrations />} />
          <Route path="/payments" element={<AdminPayments />} />
          <Route path="/analytics" element={<AdminAnalytics />} />
          <Route path="/profile" element={<AdminProfile />} />
        </Routes>
      </div>
    </div>
  );
};

// Admin Overview Component
const AdminOverview: React.FC<{ stats: any, revenueData: any[], categoryData: any[], recentEvents: any[] }> = ({ stats, revenueData, categoryData, recentEvents }) => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
        <Link
          to="/create-event"
          className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-lg flex items-center space-x-2 hover:from-emerald-600 hover:to-cyan-600 transition-all"
        >
          <Plus className="h-5 w-5" />
          <span>Create Event</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Events</p>
              <p className="text-3xl font-bold text-white">{stats.totalEvents}</p>
            </div>
            <div className="bg-emerald-500/20 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-emerald-400">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+12% from last month</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Registrations</p>
              <p className="text-3xl font-bold text-white">{stats.totalRegistrations}</p>
            </div>
            <div className="bg-cyan-500/20 p-3 rounded-lg">
              <Users className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-cyan-400">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+8% from last month</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold text-white">₹{stats.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-yellow-500/20 p-3 rounded-lg">
              <IndianRupee className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-yellow-400">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+15% from last month</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Events</p>
              <p className="text-3xl font-bold text-white">{stats.activeEvents}</p>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-purple-400" />
            </div>
          </div>
          <div className="flex items-center mt-4 text-purple-400">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+5% from last month</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue Chart */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Revenue Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Event Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Events Table */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Recent Events</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="pb-3 text-gray-400 font-medium">Event Name</th>
                <th className="pb-3 text-gray-400 font-medium">Registrations</th>
                <th className="pb-3 text-gray-400 font-medium">Revenue</th>
                <th className="pb-3 text-gray-400 font-medium">Status</th>
                <th className="pb-3 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentEvents.map((event) => (
                <tr key={event.id} className="border-b border-gray-700/50">
                  <td className="py-4 text-white font-medium">{event.name}</td>
                  <td className="py-4 text-gray-300">{event.registrations}</td>
                  <td className="py-4 text-gray-300">₹{event.revenue.toLocaleString()}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' :
                      event.status === 'Completed' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <button className="text-emerald-400 hover:text-emerald-300 transition-colors">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Placeholder components for other admin routes
const AdminEvents: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">All Events</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Events management interface coming soon...</p>
    </div>
  </div>
);

const AdminRegistrations: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Registrations</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Users className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Registration management interface coming soon...</p>
    </div>
  </div>
);

const AdminPayments: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Payments</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <IndianRupee className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Payment management interface coming soon...</p>
    </div>
  </div>
);

const AdminAnalytics: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Analytics</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <TrendingUp className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Advanced analytics interface coming soon...</p>
    </div>
  </div>
);

const AdminProfile: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold text-white mb-8">Profile Settings</h1>
    <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-center">
      <Settings className="h-16 w-16 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400">Profile settings interface coming soon...</p>
    </div>
  </div>
);

export default AdminDashboard;