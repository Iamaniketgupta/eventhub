import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, IndianRupee, Image, Clock, Type, FileText } from 'lucide-react';

const CreateEventPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    description: '',
    category: '',
    eventType: 'physical',
    
    // Date & Time
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    timezone: 'Asia/Kolkata',
    
    // Location
    venue: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Pricing
    ticketType: 'paid',
    price: '',
    totalTickets: '',
    
    // Media & Additional Info
    imageUrl: '',
    organizer: '',
    contactEmail: '',
    contactPhone: '',
    tags: ''
  });

  const categories = [
    'Technology', 'Cultural', 'Music', 'Business', 'Sports', 'Food',
    'Art', 'Education', 'Health', 'Travel', 'Fashion', 'Gaming'
  ];

  const states = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa',
    'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim',
    'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal'
  ];

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically save the event to your backend
    console.log('Event created:', formData);
    navigate('/admin');
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    'Basic Information',
    'Date & Time',
    'Location & Tickets',
    'Review & Publish'
  ];

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Create New Event</h1>
          <p className="text-gray-400">Fill in the details to create your event</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index + 1 <= currentStep
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}>
                  {index + 1}
                </div>
                <p className={`text-sm mt-2 ${
                  index + 1 <= currentStep ? 'text-white' : 'text-gray-500'
                }`}>
                  {step}
                </p>
                {index < steps.length - 1 && (
                  <div className={`w-full h-px mt-4 ${
                    index + 1 < currentStep ? 'bg-emerald-500' : 'bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6">Basic Information</h2>
                
                {/* Event Title */}
                <div>
                  <label className="flex items-center text-emerald-400 mb-2">
                    <Type className="h-4 w-4 mr-2" />
                    Event Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => updateFormData('title', e.target.value)}
                    placeholder="Enter event title"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </div>

                {/* Event Description */}
                <div>
                  <label className="flex items-center text-emerald-400 mb-2">
                    <FileText className="h-4 w-4 mr-2" />
                    Event Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => updateFormData('description', e.target.value)}
                    placeholder="Describe your event in detail"
                    required
                    rows={4}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </div>

                {/* Category and Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-emerald-400 mb-2">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => updateFormData('category', e.target.value)}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    >
                      <option value="">Select category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-emerald-400 mb-2">Event Type *</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => updateFormData('eventType', e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    >
                      <option value="physical">Physical Event</option>
                      <option value="virtual">Virtual Event</option>
                      <option value="hybrid">Hybrid Event</option>
                    </select>
                  </div>
                </div>

                {/* Event Image */}
                <div>
                  <label className="flex items-center text-emerald-400 mb-2">
                    <Image className="h-4 w-4 mr-2" />
                    Event Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => updateFormData('imageUrl', e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6">Date & Time</h2>

                {/* Start Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center text-emerald-400 mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      Start Date *
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => updateFormData('startDate', e.target.value)}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </div>

                  <div>
                    <label className="flex items-center text-emerald-400 mb-2">
                      <Clock className="h-4 w-4 mr-2" />
                      Start Time *
                    </label>
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => updateFormData('startTime', e.target.value)}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </div>
                </div>

                {/* End Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-emerald-400 mb-2">End Date</label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => updateFormData('endDate', e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </div>

                  <div>
                    <label className="block text-emerald-400 mb-2">End Time</label>
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => updateFormData('endTime', e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </div>
                </div>

                {/* Timezone */}
                <div>
                  <label className="block text-emerald-400 mb-2">Timezone</label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => updateFormData('timezone', e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="Asia/Mumbai">Asia/Mumbai (IST)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Location & Tickets */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6">Location & Tickets</h2>

                {/* Venue Details */}
                {formData.eventType !== 'virtual' && (
                  <>
                    <div>
                      <label className="flex items-center text-emerald-400 mb-2">
                        <MapPin className="h-4 w-4 mr-2" />
                        Venue Name *
                      </label>
                      <input
                        type="text"
                        value={formData.venue}
                        onChange={(e) => updateFormData('venue', e.target.value)}
                        placeholder="Enter venue name"
                        required
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                      />
                    </div>

                    <div>
                      <label className="block text-emerald-400 mb-2">Full Address</label>
                      <textarea
                        value={formData.address}
                        onChange={(e) => updateFormData('address', e.target.value)}
                        placeholder="Enter complete address"
                        rows={3}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-emerald-400 mb-2">City *</label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => updateFormData('city', e.target.value)}
                          placeholder="City"
                          required
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                        />
                      </div>

                      <div>
                        <label className="block text-emerald-400 mb-2">State *</label>
                        <select
                          value={formData.state}
                          onChange={(e) => updateFormData('state', e.target.value)}
                          required
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                        >
                          <option value="">Select state</option>
                          {states.map((state) => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-emerald-400 mb-2">PIN Code</label>
                        <input
                          type="text"
                          value={formData.pincode}
                          onChange={(e) => updateFormData('pincode', e.target.value)}
                          placeholder="PIN Code"
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Ticket Information */}
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Ticket Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-emerald-400 mb-2">Ticket Type</label>
                      <select
                        value={formData.ticketType}
                        onChange={(e) => updateFormData('ticketType', e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                      >
                        <option value="free">Free Event</option>
                        <option value="paid">Paid Event</option>
                      </select>
                    </div>

                    {formData.ticketType === 'paid' && (
                      <div>
                        <label className="flex items-center text-emerald-400 mb-2">
                          <IndianRupee className="h-4 w-4 mr-2" />
                          Ticket Price *
                        </label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => updateFormData('price', e.target.value)}
                          placeholder="Enter price in INR"
                          required
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <label className="flex items-center text-emerald-400 mb-2">
                      <Users className="h-4 w-4 mr-2" />
                      Total Tickets Available
                    </label>
                    <input
                      type="number"
                      value={formData.totalTickets}
                      onChange={(e) => updateFormData('totalTickets', e.target.value)}
                      placeholder="Enter total number of tickets"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Publish */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white mb-6">Review & Publish</h2>
                
                <div className="bg-gray-700 rounded-lg p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white">Event Summary</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Title:</p>
                      <p className="text-white">{formData.title || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Category:</p>
                      <p className="text-white">{formData.category || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Date:</p>
                      <p className="text-white">{formData.startDate || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Time:</p>
                      <p className="text-white">{formData.startTime || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Venue:</p>
                      <p className="text-white">{formData.venue || 'Virtual Event'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Price:</p>
                      <p className="text-white">
                        {formData.ticketType === 'free' ? 'Free' : `₹${formData.price || '0'}`}
                      </p>
                    </div>
                  </div>

                  {formData.description && (
                    <div>
                      <p className="text-gray-400 mb-2">Description:</p>
                      <p className="text-white text-sm">{formData.description}</p>
                    </div>
                  )}
                </div>

                {/* Contact Information */}
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Organizer Contact</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-emerald-400 mb-2">Organizer Name</label>
                      <input
                        type="text"
                        value={formData.organizer}
                        onChange={(e) => updateFormData('organizer', e.target.value)}
                        placeholder="Your organization name"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                      />
                    </div>

                    <div>
                      <label className="block text-emerald-400 mb-2">Contact Email</label>
                      <input
                        type="email"
                        value={formData.contactEmail}
                        onChange={(e) => updateFormData('contactEmail', e.target.value)}
                        placeholder="contact@example.com"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 transition-colors"
                >
                  Previous
                </button>
              ) : (
                <div></div>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-3 rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all font-medium"
                >
                  Create Event
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEventPage;