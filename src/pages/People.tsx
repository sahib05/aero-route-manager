
import React, { useState } from 'react';
import { useAirline } from '../contexts/AirlineContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Plane, MapPin, UserPlus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { toast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const People: React.FC = () => {
  const { people, peopleInAir, peopleOnGround, addPerson } = useAirline();
  const [open, setOpen] = useState(false);
  
  const pilots = people.filter(person => person.type === 'Pilot');
  const passengers = people.filter(person => person.type === 'Passenger');
  
  // Form setup
  const form = useForm({
    defaultValues: {
      person_id: '',
      first_name: '',
      last_name: '',
      type: 'Passenger',
      current_location: '', // Airport ID
      // Pilot-specific fields
      tax_id: '',
      experience: 0,
      // Passenger-specific fields
      funds: 0,
      frequent_flyer_miles: 0,
    },
  });

  const onSubmit = (data) => {
    try {
      // Create base person object
      const personData = {
        person_id: data.person_id,
        first_name: data.first_name,
        last_name: data.last_name || '',
        current_location: data.current_location,
        type: data.type as 'Pilot' | 'Passenger',
      };

      // Add type-specific properties
      if (data.type === 'Pilot') {
        Object.assign(personData, {
          tax_id: data.tax_id,
          experience: parseInt(data.experience) || 0,
          licenses: [], // Start with empty licenses
        });
      } else {
        Object.assign(personData, {
          funds: parseInt(data.funds) || 0,
          frequent_flyer_miles: parseInt(data.frequent_flyer_miles) || 0,
        });
      }

      addPerson(personData);
      form.reset();
      setOpen(false);
      toast({
        title: "Person added",
        description: `${data.first_name} ${data.last_name} has been added as a ${data.type}.`,
      });
    } catch (error) {
      toast({
        title: "Error adding person",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const personType = form.watch("type");
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">People Management</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Add Person
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Person</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="person_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Person ID</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter a unique ID" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="first_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="First name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="last_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Last name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Passenger">Passenger</SelectItem>
                          <SelectItem value="Pilot">Pilot</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="current_location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Location (Airport ID)</FormLabel>
                      <FormControl>
                        <Input placeholder="Airport ID" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {personType === 'Pilot' && (
                  <>
                    <FormField
                      control={form.control}
                      name="tax_id"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax ID (xxx-xx-xxxx)</FormLabel>
                          <FormControl>
                            <Input placeholder="xxx-xx-xxxx" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="experience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Experience (flight legs)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
                
                {personType === 'Passenger' && (
                  <>
                    <FormField
                      control={form.control}
                      name="funds"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Available Funds</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="frequent_flyer_miles"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Frequent Flyer Miles</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
                
                <Button type="submit" className="w-full">Add Person</Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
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
