
import React from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { 
  Plane, 
  Building2, 
  MapPin, 
  Users, 
  Clock, 
  ArrowRight, 
  ArrowDown, 
  ArrowUp 
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { 
    airlines, 
    airplanes, 
    airports, 
    people, 
    flights, 
    flightsInAir, 
    flightsOnGround,
    peopleInAir,
    peopleOnGround,
    simulationCycle
  } = useAirline();
  
  const stats = [
    { name: 'Airlines', value: airlines.length, icon: <Building2 className="h-6 w-6 text-airline-blue" />, color: 'bg-blue-50 border-blue-200' },
    { name: 'Airplanes', value: airplanes.length, icon: <Plane className="h-6 w-6 text-airline-blue" />, color: 'bg-indigo-50 border-indigo-200' },
    { name: 'Airports', value: airports.length, icon: <MapPin className="h-6 w-6 text-airline-blue" />, color: 'bg-purple-50 border-purple-200' },
    { name: 'People', value: people.length, icon: <Users className="h-6 w-6 text-airline-blue" />, color: 'bg-green-50 border-green-200' },
  ];
  
  const flightStatusCounts = {
    scheduled: flights.filter(f => f.status === 'Scheduled').length,
    boarding: flights.filter(f => f.status === 'Boarding').length,
    inFlight: flights.filter(f => f.status === 'In Flight').length,
    landed: flights.filter(f => f.status === 'Landed').length,
    completed: flights.filter(f => f.status === 'Completed').length,
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button 
          onClick={simulationCycle}
          className="bg-airline-blue text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-airline-darkBlue transition-colors"
        >
          <Clock className="h-5 w-5" />
          <span>Advance Simulation</span>
        </button>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className={`airline-stats-card ${stat.color} flex items-center space-x-4`}>
            <div className="bg-white p-3 rounded-full shadow-sm">
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.name}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Flight Status */}
      <div className="airline-card">
        <h2 className="text-xl font-semibold mb-4">Flight Status Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Scheduled</p>
              <div className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
                {flightStatusCounts.scheduled}
              </div>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Boarding</p>
              <div className="h-8 w-8 rounded-full bg-yellow-500 text-white flex items-center justify-center">
                {flightStatusCounts.boarding}
              </div>
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">In Flight</p>
              <div className="h-8 w-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                {flightStatusCounts.inFlight}
              </div>
            </div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Landed</p>
              <div className="h-8 w-8 rounded-full bg-purple-500 text-white flex items-center justify-center">
                {flightStatusCounts.landed}
              </div>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Completed</p>
              <div className="h-8 w-8 rounded-full bg-gray-500 text-white flex items-center justify-center">
                {flightStatusCounts.completed}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Flights in Air */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="airline-card">
          <div className="flex items-center space-x-2 mb-4">
            <ArrowUp className="h-5 w-5 text-airline-blue" />
            <h2 className="text-xl font-semibold">Flights in Air</h2>
          </div>
          {flightsInAir.length === 0 ? (
            <p className="text-gray-500 italic">No flights currently in the air</p>
          ) : (
            <div className="space-y-4">
              {flightsInAir.map((flight) => (
                <div key={flight.flight_id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <Plane className="h-5 w-5 text-airline-blue animate-plane-float" />
                      <span className="font-semibold">{flight.flight_id}</span>
                    </div>
                    <div className="flex items-center mt-2 text-sm text-gray-600">
                      <span>{flight.departure_airport_id}</span>
                      <ArrowRight className="mx-2 h-4 w-4" />
                      <span>{flight.arrival_airport_id}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Airline</p>
                    <p>{flight.airline_id}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Flights on Ground */}
        <div className="airline-card">
          <div className="flex items-center space-x-2 mb-4">
            <ArrowDown className="h-5 w-5 text-airline-blue" />
            <h2 className="text-xl font-semibold">Flights on Ground</h2>
          </div>
          {flightsOnGround.length === 0 ? (
            <p className="text-gray-500 italic">No flights currently on the ground</p>
          ) : (
            <div className="space-y-4 max-h-[300px] overflow-y-auto">
              {flightsOnGround.slice(0, 4).map((flight) => (
                <div key={flight.flight_id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <Plane className="h-5 w-5 text-airline-blue" />
                      <span className="font-semibold">{flight.flight_id}</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      <p>At {flight.airport_id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Next Activity</p>
                    <p>{new Date(flight.next_activity_time).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* People Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="airline-card">
          <h2 className="text-xl font-semibold mb-4">People in Air</h2>
          <div className="flex items-center justify-around bg-gray-50 p-4 rounded-lg">
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleInAir.filter(p => p.type === 'Pilot').length}</p>
              <p className="text-sm text-gray-600">Pilots</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleInAir.filter(p => p.type === 'Passenger').length}</p>
              <p className="text-sm text-gray-600">Passengers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleInAir.length}</p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>
        
        <div className="airline-card">
          <h2 className="text-xl font-semibold mb-4">People on Ground</h2>
          <div className="flex items-center justify-around bg-gray-50 p-4 rounded-lg">
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleOnGround.filter(p => p.type === 'Pilot').length}</p>
              <p className="text-sm text-gray-600">Pilots</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleOnGround.filter(p => p.type === 'Passenger').length}</p>
              <p className="text-sm text-gray-600">Passengers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-airline-blue">{peopleOnGround.length}</p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
