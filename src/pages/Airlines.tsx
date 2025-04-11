
import React, { useState } from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { Building2, Plus, Edit, Trash2 } from 'lucide-react';
import { Airline } from '../types/models';

const Airlines: React.FC = () => {
  const { airlines, addAirline, updateAirline, deleteAirline } = useAirline();
  const [showForm, setShowForm] = useState(false);
  const [editingAirline, setEditingAirline] = useState<Airline | null>(null);
  const [formData, setFormData] = useState<{
    airline_id: string;
    name: string;
    total_revenue: number;
  }>({
    airline_id: '',
    name: '',
    total_revenue: 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'total_revenue' ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingAirline) {
      updateAirline(formData);
      setEditingAirline(null);
    } else {
      addAirline(formData);
    }
    
    setFormData({ airline_id: '', name: '', total_revenue: 0 });
    setShowForm(false);
  };

  const handleEdit = (airline: Airline) => {
    setEditingAirline(airline);
    setFormData(airline);
    setShowForm(true);
  };

  const handleDelete = (airlineId: string) => {
    if (window.confirm('Are you sure you want to delete this airline?')) {
      deleteAirline(airlineId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Airlines</h1>
        <button 
          onClick={() => {
            setEditingAirline(null);
            setFormData({ airline_id: '', name: '', total_revenue: 0 });
            setShowForm(!showForm);
          }}
          className="bg-airline-blue text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-airline-darkBlue transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Airline</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="airline-card">
          <h2 className="text-xl font-semibold mb-4">
            {editingAirline ? 'Edit Airline' : 'Add New Airline'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="airline_id" className="block text-sm font-medium text-gray-700 mb-1">
                Airline ID
              </label>
              <input
                type="text"
                id="airline_id"
                name="airline_id"
                value={formData.airline_id}
                onChange={handleInputChange}
                className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                placeholder="e.g., AA, DL, UA"
                required
                disabled={!!editingAirline}
              />
              {!!editingAirline && (
                <p className="text-sm text-gray-500 mt-1">Airline ID cannot be changed</p>
              )}
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                placeholder="Airline Name"
                required
              />
            </div>
            <div>
              <label htmlFor="total_revenue" className="block text-sm font-medium text-gray-700 mb-1">
                Total Revenue
              </label>
              <input
                type="number"
                id="total_revenue"
                name="total_revenue"
                value={formData.total_revenue}
                onChange={handleInputChange}
                className="airline-form-control w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-airline-blue"
                placeholder="0"
                min="0"
                required
              />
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
                {editingAirline ? 'Update' : 'Add'} Airline
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Airlines List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {airlines.map((airline) => (
          <div key={airline.airline_id} className="airline-card">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-airline-blue text-white flex items-center justify-center">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{airline.name}</h3>
                  <p className="text-sm text-gray-500">ID: {airline.airline_id}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleEdit(airline)}
                  className="p-1 text-gray-500 hover:text-airline-blue"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDelete(airline.airline_id)}
                  className="p-1 text-gray-500 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Total Revenue</span>
                <span className="font-semibold">${airline.total_revenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Airlines;
