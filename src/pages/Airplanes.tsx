
import React, { useState } from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { Plane, Plus, Edit, Trash2 } from 'lucide-react';
import { Airplane } from '../types/models';

const Airplanes: React.FC = () => {
  const { airplanes, airlines, addAirplane, updateAirplane, deleteAirplane } = useAirline();
  const [showForm, setShowForm] = useState(false);
  const [editingAirplane, setEditingAirplane] = useState<Airplane | null>(null);
  const [formData, setFormData] = useState<{
    tail_number: string;
    airline_id: string;
    speed: number;
    seating_capacity: number;
    model?: string;
    airplane_type: 'Airbus' | 'Boeing' | 'Other';
    neo_flag?: boolean;
    last_service_date?: string;
  }>({
    tail_number: '',
    airline_id: '',
    speed: 500,
    seating_capacity: 100,
    model: '',
    airplane_type: 'Other',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else if (name === 'speed' || name === 'seating_capacity') {
      setFormData({
        ...formData,
        [name]: Number(value),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare the airplane data based on type
    let airplaneData = { ...formData };
    
    if (airplaneData.airplane_type === 'Airbus') {
      // For Airbus, ensure neo_flag is set and remove last_service_date
      airplaneData.neo_flag = airplaneData.neo_flag || false;
      delete airplaneData.last_service_date;
    } else if (airplaneData.airplane_type === 'Boeing') {
      // For Boeing, ensure last_service_date is set and remove neo_flag
      if (!airplaneData.last_service_date) {
        airplaneData.last_service_date = new Date().toISOString().split('T')[0];
      }
      delete airplaneData.neo_flag;
    } else {
      // For Other, remove both
      delete airplaneData.neo_flag;
      delete airplaneData.last_service_date;
    }
    
    if (editingAirplane) {
      updateAirplane(airplaneData as Airplane);
      setEditingAirplane(null);
    } else {
      addAirplane(airplaneData as Airplane);
    }
    
    setFormData({
      tail_number: '',
      airline_id: '',
      speed: 500,
      seating_capacity: 100,
      model: '',
      airplane_type: 'Other',
    });
    setShowForm(false);
  };

  const handleEdit = (airplane: Airplane) => {
    setEditingAirplane(airplane);
    setFormData({
      ...airplane,
      last_service_date: airplane.last_service_date 
        ? typeof airplane.last_service_date === 'string' 
          ? airplane.last_service_date.split('T')[0] 
          : new Date(airplane.last_service_date).toISOString().split('T')[0]
        : undefined
    });
    setShowForm(true);
  };

  const handleDelete = (tailNumber: string, airlineId: string) => {
    if (window.confirm('Are you sure you want to delete this airplane?')) {
      deleteAirplane(tailNumber, airlineId);
    }
  };

  // Function to get airline name from airline_id
  const getAirlineName = (airlineId: string) => {
    const airline = airlines.find(a => a.airline_id === airlineId);
    return airline ? airline.name : airlineId;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Airplanes</h1>
        <button 
          onClick={() => {
            setEditingAirplane(null);
            setFormData({
              tail_number: '',
              airline_id: '',
              speed: 500,
              seating_capacity: 100,
              model: '',
              airplane_type: 'Other',
            });
            setShowForm(!showForm);
          }}
          className="bg-airline-blue text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-airline-darkBlue transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Airplane</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="airline-card">
          <h2 className="text-xl font-semibold mb-4">
            {editingAirplane ? 'Edit Airplane' : 'Add New Airplane'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tail_number" className="block text-sm font-medium text-gray-700 mb-1">
                  Tail Number
                </label>
                <input
                  type="text"
                  id="tail_number"
                  name="tail_number"
                  value={formData.tail_number}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="e.g., N123AA"
                  required
                  disabled={!!editingAirplane}
                />
                {!!editingAirplane && (
                  <p className="text-sm text-gray-500 mt-1">Tail number cannot be changed</p>
                )}
              </div>
              <div>
                <label htmlFor="airline_id" className="block text-sm font-medium text-gray-700 mb-1">
                  Airline
                </label>
                <select
                  id="airline_id"
                  name="airline_id"
                  value={formData.airline_id}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  required
                  disabled={!!editingAirplane}
                >
                  <option value="">Select Airline</option>
                  {airlines.map(airline => (
                    <option key={airline.airline_id} value={airline.airline_id}>
                      {airline.name} ({airline.airline_id})
                    </option>
                  ))}
                </select>
                {!!editingAirplane && (
                  <p className="text-sm text-gray-500 mt-1">Airline cannot be changed</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="speed" className="block text-sm font-medium text-gray-700 mb-1">
                  Speed (mph)
                </label>
                <input
                  type="number"
                  id="speed"
                  name="speed"
                  value={formData.speed}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="500"
                  min="300"
                  max="1000"
                  required
                />
              </div>
              <div>
                <label htmlFor="seating_capacity" className="block text-sm font-medium text-gray-700 mb-1">
                  Seating Capacity
                </label>
                <input
                  type="number"
                  id="seating_capacity"
                  name="seating_capacity"
                  value={formData.seating_capacity}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="100"
                  min="1"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="airplane_type" className="block text-sm font-medium text-gray-700 mb-1">
                  Airplane Type
                </label>
                <select
                  id="airplane_type"
                  name="airplane_type"
                  value={formData.airplane_type}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  required
                >
                  <option value="Airbus">Airbus</option>
                  <option value="Boeing">Boeing</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">
                  Model
                </label>
                <input
                  type="text"
                  id="model"
                  name="model"
                  value={formData.model || ''}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                  placeholder="e.g., A320, 737-800"
                />
              </div>
            </div>
            
            {/* Conditional fields based on airplane type */}
            {formData.airplane_type === 'Airbus' && (
              <div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="neo_flag"
                    name="neo_flag"
                    checked={formData.neo_flag || false}
                    onChange={handleInputChange}
                    className="mr-2 h-4 w-4 text-airline-blue focus:ring-airline-blue border-gray-300 rounded"
                  />
                  <label htmlFor="neo_flag" className="text-sm font-medium text-gray-700">
                    Neo Model
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Check this if this is a neo variant of the Airbus model
                </p>
              </div>
            )}
            
            {formData.airplane_type === 'Boeing' && (
              <div>
                <label htmlFor="last_service_date" className="block text-sm font-medium text-gray-700 mb-1">
                  Last Service Date
                </label>
                <input
                  type="date"
                  id="last_service_date"
                  name="last_service_date"
                  value={formData.last_service_date || ''}
                  onChange={handleInputChange}
                  className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Required for Boeing aircraft maintenance tracking
                </p>
              </div>
            )}
            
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
                {editingAirplane ? 'Update' : 'Add'} Airplane
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Airplanes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {airplanes.map((airplane) => (
          <div key={`${airplane.airline_id}-${airplane.tail_number}`} className="airline-card">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-airline-blue text-white flex items-center justify-center">
                  <Plane className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{airplane.tail_number}</h3>
                  <p className="text-sm text-gray-500">{getAirlineName(airplane.airline_id)}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleEdit(airplane)}
                  className="p-1 text-gray-500 hover:text-airline-blue"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDelete(airplane.tail_number, airplane.airline_id)}
                  className="p-1 text-gray-500 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Type</span>
                <span className="font-semibold">{airplane.airplane_type} {airplane.model || ''}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Speed</span>
                <span>{airplane.speed} mph</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Seating</span>
                <span>{airplane.seating_capacity} passengers</span>
              </div>
              {airplane.airplane_type === 'Airbus' && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Neo Model</span>
                  <span>{airplane.neo_flag ? 'Yes' : 'No'}</span>
                </div>
              )}
              {airplane.airplane_type === 'Boeing' && airplane.last_service_date && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Last Service</span>
                  <span>
                    {typeof airplane.last_service_date === 'string'
                      ? new Date(airplane.last_service_date).toLocaleDateString()
                      : airplane.last_service_date.toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Airplanes;
