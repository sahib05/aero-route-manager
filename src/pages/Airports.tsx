
import React, { useState } from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { MapPin, Plus, Edit, Trash2 } from 'lucide-react';
import { Airport } from '../types/models';

const Airports: React.FC = () => {
  const { airports, addAirport, updateAirport, deleteAirport } = useAirline();
  const [showForm, setShowForm] = useState(false);
  const [editingAirport, setEditingAirport] = useState<Airport | null>(null);
  const [formData, setFormData] = useState<{
    airport_id: string;
    name: string;
    city: string;
    state: string;
    country: string;
    location_id: string;
  }>({
    airport_id: '',
    name: '',
    city: '',
    state: '',
    country: '',
    location_id: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingAirport) {
      updateAirport(formData);
      setEditingAirport(null);
    } else {
      addAirport(formData);
    }
    
    setFormData({
      airport_id: '',
      name: '',
      city: '',
      state: '',
      country: '',
      location_id: '',
    });
    setShowForm(false);
  };

  const handleEdit = (airport: Airport) => {
    setEditingAirport(airport);
    setFormData(airport);
    setShowForm(true);
  };

  const handleDelete = (airportId: string) => {
    if (window.confirm('Are you sure you want to delete this airport?')) {
      deleteAirport(airportId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Airports</h1>
        <button 
          onClick={() => {
            setEditingAirport(null);
            setFormData({
              airport_id: '',
              name: '',
              city: '',
              state: '',
              country: '',
              location_id: '',
            });
            setShowForm(!showForm);
          }}
          className="bg-airline-blue text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-airline-darkBlue transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Airport</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="airline-card">
          <h2 className="text-xl font-semibold mb-4">
            {editingAirport ? 'Edit Airport' : 'Add New Airport'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label htmlFor="airport_id" className="block text-sm font-medium text-gray-700 mb-1">
                  Airport ID
                </label>
                <input
                  type="text"
                  id="airport_id"
                  name="airport_id"
                  value={formData.airport_id}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="e.g., JFK, LAX"
                  maxLength={3}
                  required
                  disabled={!!editingAirport}
                />
                {!!editingAirport && (
                  <p className="text-sm text-gray-500 mt-1">Airport ID cannot be changed</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Airport Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="Full Airport Name"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="City"
                  required
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                  State/Province
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="State/Province"
                  required
                />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="Country Code (e.g., USA)"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="location_id" className="block text-sm font-medium text-gray-700 mb-1">
                Location ID
              </label>
              <input
                type="text"
                id="location_id"
                name="location_id"
                value={formData.location_id}
                onChange={handleInputChange}
                className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                placeholder="Internal Location ID"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Internal reference used for geographical clustering
              </p>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-airline-blue text-white px-4 py-2 rounded-md hover:bg-airline-darkBlue"
              >
                {editingAirport ? 'Update' : 'Add'} Airport
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Airports List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {airports.map((airport) => (
          <div key={airport.airport_id} className="airline-card">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-airline-blue text-white flex items-center justify-center">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{airport.airport_id}</h3>
                  <p className="text-sm text-gray-500 truncate max-w-[200px]">{airport.name}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleEdit(airport)}
                  className="p-1 text-gray-500 hover:text-airline-blue"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDelete(airport.airport_id)}
                  className="p-1 text-gray-500 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Location</span>
                <span>{airport.city}, {airport.state}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Country</span>
                <span>{airport.country}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Region</span>
                <span>{airport.location_id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Airports;
