
import React from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Plane, MapPin } from 'lucide-react';

const People: React.FC = () => {
  const { people, peopleInAir, peopleOnGround } = useAirline();
  
  const pilots = people.filter(person => person.type === 'Pilot');
  const passengers = people.filter(person => person.type === 'Passenger');
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">People Management</h1>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total People</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-airline-blue" />
              <span className="text-2xl font-bold">{people.length}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pilots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Plane className="h-5 w-5 text-airline-blue" />
              <span className="text-2xl font-bold">{pilots.length}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Passengers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-airline-blue" />
              <span className="text-2xl font-bold">{passengers.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="all">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All People</TabsTrigger>
          <TabsTrigger value="inAir">In Air</TabsTrigger>
          <TabsTrigger value="onGround">On Ground</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {people.map(person => (
              <Card key={person.person_id}>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{person.first_name} {person.last_name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        person.type === 'Pilot' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {person.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">ID: {person.person_id}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>Location: {person.current_location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="inAir">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {peopleInAir.map(person => (
              <Card key={person.person_id}>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{person.first_name} {person.last_name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        person.type === 'Pilot' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {person.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">ID: {person.person_id}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <Plane className="h-4 w-4 mr-1" />
                      <span>Flight: {person.flight_id} ({person.departure_airport_id} → {person.arrival_airport_id})</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="onGround">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {peopleOnGround.map(person => (
              <Card key={person.person_id}>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{person.first_name} {person.last_name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        person.type === 'Pilot' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {person.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">ID: {person.person_id}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>Airport: {person.airport_id} ({person.city}, {person.state}, {person.country})</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default People;
