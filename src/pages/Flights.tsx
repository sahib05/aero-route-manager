
import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  Plane, 
  PlaneTakeoff, 
  PlaneLanding, 
  Calendar, 
  Clock, 
  MapPin,
  Users,
  CheckCircle,
  PlusCircle
} from 'lucide-react';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

// Define types for your flight data
interface Flight {
  flight_id: string;
  flight_number: string;
  airline_id: string;
  airline_name?: string;
  departure_time: string;
  next_time?: string;
  status: string;
  route_id?: string;
  airplane_tail_number?: string;
}

interface FlightInAir {
  flight_id: string;
  flight_number: string;
  airline_id: string;
  airline_name: string;
  origin_airport: string;
  origin_city: string;
  destination_airport: string;
  destination_city: string;
  expected_landing_time: string;
}

interface FlightOnGround {
  flight_id: string;
  flight_number: string;
  airline_id: string;
  airline_name: string;
  current_airport: string;
  current_city: string;
  next_destination?: string;
  next_destination_city?: string;
  departure_time?: string;
  expected_takeoff_time?: string;
}

interface PersonInAir {
  person_id: string;
  first_name: string;
  last_name?: string;
  role: 'PILOT' | 'PASSENGER';
  flight_id: string;
}

interface PersonOnGround {
  person_id: string;
  first_name: string;
  last_name?: string;
  role: 'PILOT' | 'PASSENGER';
  airport_id: string;
  city?: string;
}

interface Airline {
  airline_id: string;
  name: string;
}

interface Route {
  route_id: string;
  route_name: string;
}

interface Airplane {
  tail_number: string;
  airline_id: string;
}

// Form schema for adding a new flight
const addFlightSchema = z.object({
  flight_number: z.string().min(2, "Flight number must be at least 2 characters"),
  airline_id: z.string().min(1, "Please select an airline"),
  airplane_tail_number: z.string().min(1, "Please select an airplane"),
  route_id: z.string().min(1, "Please select a route"),
  departure_time: z.string().min(1, "Please select a departure time"),
  fare: z.string().min(1, "Please enter a fare").transform(value => Number(value)),
});

type AddFlightFormValues = z.infer<typeof addFlightSchema>;

const Flights: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [openAddDialog, setOpenAddDialog] = useState(false);

  // Fetch all flights
  const { data: flights, isLoading: flightsLoading, error: flightsError } = useQuery({
    queryKey: ['flights'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flights')
        .select('*')
        .order('departure_time', { ascending: false });
      
      if (error) throw error;
      return data as Flight[];
    },
  });

  // Fetch all airlines
  const { data: airlines, isLoading: airlinesLoading } = useQuery({
    queryKey: ['airlines'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('airlines')
        .select('*');
      
      if (error) throw error;
      return data as Airline[];
    },
  });

  // Fetch all routes
  const { data: routes, isLoading: routesLoading } = useQuery({
    queryKey: ['routes'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flight_routes')
        .select('*');
      
      if (error) throw error;
      return data as Route[];
    },
  });

  // Fetch all airplanes
  const { data: airplanes, isLoading: airplanesLoading } = useQuery({
    queryKey: ['airplanes'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('airplanes')
        .select('*');
      
      if (error) throw error;
      return data as Airplane[];
    },
  });

  // Fetch flights in air
  const { data: flightsInAir, isLoading: inAirLoading, error: inAirError } = useQuery({
    queryKey: ['flightsInAir'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flights_in_air')
        .select('*');
      
      if (error) throw error;
      return data as FlightInAir[];
    },
  });

  // Fetch flights on ground
  const { data: flightsOnGround, isLoading: onGroundLoading, error: onGroundError } = useQuery({
    queryKey: ['flightsOnGround'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flights_on_ground')
        .select('*');
      
      if (error) throw error;
      return data as FlightOnGround[];
    },
  });

  // Fetch people in air
  const { data: peopleInAir, isLoading: peopleInAirLoading } = useQuery({
    queryKey: ['peopleInAir'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('people_in_air')
        .select('*');
      
      if (error) throw error;
      return data as PersonInAir[];
    },
  });

  // Fetch people on ground
  const { data: peopleOnGround, isLoading: peopleOnGroundLoading } = useQuery({
    queryKey: ['peopleOnGround'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('people_on_ground')
        .select('*');
      
      if (error) throw error;
      return data as PersonOnGround[];
    },
  });

  // Add Flight mutation
  const addFlightMutation = useMutation({
    mutationFn: async (flightData: AddFlightFormValues) => {
      const { error } = await supabase
        .from('flights')
        .insert({
          flight_number: flightData.flight_number,
          airline_id: flightData.airline_id,
          airplane_airline_id: flightData.airline_id,
          airplane_tail_number: flightData.airplane_tail_number,
          route_id: flightData.route_id,
          departure_time: flightData.departure_time,
          fare: flightData.fare,
          status: 'on_ground',
          progress_state: 0
        });
        
      if (error) throw error;
    },
    onSuccess: () => {
      // Invalidate and refetch all relevant queries
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      queryClient.invalidateQueries({ queryKey: ['flightsOnGround'] });
      
      toast({
        title: "Flight added successfully",
        description: "The new flight has been created.",
        variant: "default",
      });

      setOpenAddDialog(false);
    },
    onError: (error) => {
      toast({
        title: "Error adding flight",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Land flight mutation
  const landFlightMutation = useMutation({
    mutationFn: async (flightId: string) => {
      // First get the flight details
      const { data: flightData, error: flightError } = await supabase
        .from('flights')
        .select('*')
        .eq('flight_id', flightId)
        .single();
        
      if (flightError) throw flightError;
      
      // Update the flight status to 'on_ground'
      const { error: updateError } = await supabase
        .from('flights')
        .update({ status: 'on_ground' })
        .eq('flight_id', flightId);
        
      if (updateError) throw updateError;
      
      return flightData;
    },
    onSuccess: () => {
      // Invalidate and refetch all relevant queries
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      queryClient.invalidateQueries({ queryKey: ['flightsInAir'] });
      queryClient.invalidateQueries({ queryKey: ['flightsOnGround'] });
      queryClient.invalidateQueries({ queryKey: ['peopleInAir'] });
      queryClient.invalidateQueries({ queryKey: ['peopleOnGround'] });
      
      toast({
        title: "Flight landed successfully",
        description: "The flight status has been updated to 'Landed'.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error landing flight",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Setup form for adding a new flight
  const form = useForm<AddFlightFormValues>({
    resolver: zodResolver(addFlightSchema),
    defaultValues: {
      flight_number: "",
      airline_id: "",
      airplane_tail_number: "",
      route_id: "",
      departure_time: "",
      fare: "",
    },
  });

  // Handle add flight form submission
  const onSubmit = (values: AddFlightFormValues) => {
    addFlightMutation.mutate(values);
  };

  // Calculate pagination
  const totalPages = flights ? Math.ceil(flights.length / itemsPerPage) : 0;
  const paginatedFlights = flights?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Format date function
  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'N/A';
    try {
      return format(new Date(dateString), 'MMM d, yyyy h:mm a');
    } catch (e) {
      return 'Invalid date';
    }
  };

  // Get status badge class
  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case 'SCHEDULED':
      case 'ON_GROUND':
        return "bg-blue-100 text-blue-800 px-2 py-1 rounded-full";
      case 'BOARDING':
        return "bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full";
      case 'IN_FLIGHT':
        return "bg-green-100 text-green-800 px-2 py-1 rounded-full";
      case 'LANDED':
        return "bg-purple-100 text-purple-800 px-2 py-1 rounded-full";
      case 'COMPLETED':
        return "bg-gray-100 text-gray-800 px-2 py-1 rounded-full";
      default:
        return "bg-gray-100 text-gray-800 px-2 py-1 rounded-full";
    }
  };

  // Handle land flight
  const handleLandFlight = (flightId: string) => {
    landFlightMutation.mutate(flightId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Flights Management</h1>
        <Dialog open={openAddDialog} onOpenChange={setOpenAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Flight
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Flight</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new flight. All fields are required.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="flight_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Flight Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., AA123" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="airline_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Airline</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an airline" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {airlines?.map((airline) => (
                            <SelectItem key={airline.airline_id} value={airline.airline_id}>
                              {airline.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="airplane_tail_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Airplane</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an airplane" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {airplanes?.map((airplane) => (
                            <SelectItem key={airplane.tail_number} value={airplane.tail_number}>
                              {airplane.tail_number}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="route_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Route</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a route" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {routes?.map((route) => (
                            <SelectItem key={route.route_id} value={route.route_id}>
                              {route.route_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="departure_time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Departure Time</FormLabel>
                      <FormControl>
                        <Input type="datetime-local" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fare"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fare</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 299.99" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" disabled={addFlightMutation.isPending}>
                    {addFlightMutation.isPending ? "Creating..." : "Create Flight"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Flights</TabsTrigger>
          <TabsTrigger value="in-air">
            <PlaneTakeoff className="h-4 w-4 mr-2" />
            In Air ({flightsInAir?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="on-ground">
            <PlaneLanding className="h-4 w-4 mr-2" />
            On Ground ({flightsOnGround?.length || 0})
          </TabsTrigger>
        </TabsList>

        {/* All Flights Tab */}
        <TabsContent value="all">
          {flightsLoading ? (
            <div className="text-center py-10">Loading flights...</div>
          ) : flightsError ? (
            <div className="text-center py-10 text-red-500">
              Error loading flights. Please try again.
            </div>
          ) : (
            <>
              <Table>
                <TableCaption>A list of all flights.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Flight</TableHead>
                    <TableHead>Airline</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Departure Time</TableHead>
                    <TableHead>Next Activity</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedFlights?.length ? (
                    paginatedFlights.map((flight) => (
                      <TableRow key={flight.flight_id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            <Plane className="h-4 w-4 text-blue-600" />
                            <span>{flight.flight_number}</span>
                          </div>
                        </TableCell>
                        <TableCell>{flight.airline_id}</TableCell>
                        <TableCell>
                          <span className={getStatusBadge(flight.status)}>
                            {flight.status.replace('_', ' ')}
                          </span>
                        </TableCell>
                        <TableCell>{formatDate(flight.departure_time)}</TableCell>
                        <TableCell>{formatDate(flight.next_time)}</TableCell>
                        <TableCell>
                          {flight.status.toUpperCase() === 'IN_FLIGHT' && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleLandFlight(flight.flight_id)}
                              disabled={landFlightMutation.isPending}
                            >
                              <PlaneLanding className="h-4 w-4 mr-1" />
                              Land Flight
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No flights found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <Pagination className="mt-4">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) setCurrentPage(currentPage - 1);
                        }}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage(page);
                          }}
                          isActive={page === currentPage}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                        }}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </>
          )}
        </TabsContent>

        {/* In Air Tab */}
        <TabsContent value="in-air">
          <div className="space-y-6">
            {inAirLoading ? (
              <div className="text-center py-10">Loading flights in air...</div>
            ) : inAirError ? (
              <div className="text-center py-10 text-red-500">
                Error loading flights in air. Please try again.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {flightsInAir?.length ? (
                  flightsInAir.map((flight) => (
                    <div key={flight.flight_id} className="border border-gray-200 rounded-lg p-4 flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-2">
                          <PlaneTakeoff className="h-5 w-5 text-blue-600 animate-pulse" />
                          <span className="font-semibold">{flight.flight_number}</span>
                        </div>
                        <div className="text-sm text-gray-500">{flight.airline_name}</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500">From</span>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                            <span className="font-medium">{flight.origin_airport}</span>
                          </div>
                          <span className="text-xs text-gray-500">{flight.origin_city}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500">To</span>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                            <span className="font-medium">{flight.destination_airport}</span>
                          </div>
                          <span className="text-xs text-gray-500">{flight.destination_city}</span>
                        </div>
                      </div>

                      <div className="mb-3 pt-2 border-t border-gray-100">
                        <div className="flex items-center text-sm">
                          <Clock className="h-3 w-3 text-gray-400 mr-1" />
                          <span>Expected Landing: {formatDate(flight.expected_landing_time)}</span>
                        </div>
                      </div>

                      <div className="mt-auto flex justify-between items-center pt-2 border-t border-gray-100">
                        <div className="flex items-center text-sm">
                          <Users className="h-3 w-3 text-gray-400 mr-1" />
                          <span>People on board: {peopleInAir?.filter(p => p.flight_id === flight.flight_id).length || 0}</span>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleLandFlight(flight.flight_id)}
                          disabled={landFlightMutation.isPending}
                        >
                          <PlaneLanding className="h-4 w-4 mr-1" />
                          Land Flight
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-10">
                    No flights currently in the air
                  </div>
                )}
              </div>
            )}

            {/* People in Air Section */}
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">People Currently In Air</h3>
              {peopleInAirLoading ? (
                <div className="text-center py-6">Loading people in air...</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Flight</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {peopleInAir?.length ? (
                      peopleInAir.map((person) => (
                        <TableRow key={person.person_id}>
                          <TableCell>
                            {person.first_name} {person.last_name}
                          </TableCell>
                          <TableCell>
                            <span className={person.role === 'PILOT' ? 'text-blue-600 font-medium' : ''}>
                              {person.role}
                            </span>
                          </TableCell>
                          <TableCell>
                            {flightsInAir?.find(f => f.flight_id === person.flight_id)?.flight_number || 'Unknown'}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center">
                          No people currently in the air
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </div>
        </TabsContent>

        {/* On Ground Tab */}
        <TabsContent value="on-ground">
          <div className="space-y-6">
            {onGroundLoading ? (
              <div className="text-center py-10">Loading flights on ground...</div>
            ) : onGroundError ? (
              <div className="text-center py-10 text-red-500">
                Error loading flights on ground. Please try again.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {flightsOnGround?.length ? (
                  flightsOnGround.map((flight) => (
                    <div key={flight.flight_id} className="border border-gray-200 rounded-lg p-4 flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-2">
                          <PlaneLanding className="h-5 w-5 text-blue-600" />
                          <span className="font-semibold">{flight.flight_number}</span>
                        </div>
                        <div className="text-sm text-gray-500">{flight.airline_name}</div>
                      </div>

                      <div className="mb-3">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500">Current Location</span>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                            <span className="font-medium">{flight.current_airport}</span>
                          </div>
                          <span className="text-xs text-gray-500">{flight.current_city}</span>
                        </div>
                      </div>

                      {flight.next_destination && (
                        <div className="mb-3">
                          <div className="flex flex-col">
                            <span className="text-xs text-gray-500">Next Destination</span>
                            <div className="flex items-center">
                              <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                              <span className="font-medium">{flight.next_destination}</span>
                            </div>
                            <span className="text-xs text-gray-500">{flight.next_destination_city}</span>
                          </div>
                        </div>
                      )}

                      <div className="mt-auto pt-2 border-t border-gray-100">
                        {flight.expected_takeoff_time && (
                          <div className="flex items-center text-sm">
                            <Calendar className="h-3 w-3 text-gray-400 mr-1" />
                            <span>Expected Takeoff: {formatDate(flight.expected_takeoff_time)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-10">
                    No flights currently on the ground
                  </div>
                )}
              </div>
            )}

            {/* People on Ground Section */}
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">People Currently On Ground</h3>
              {peopleOnGroundLoading ? (
                <div className="text-center py-6">Loading people on ground...</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>City</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {peopleOnGround?.length ? (
                      peopleOnGround.map((person) => (
                        <TableRow key={person.person_id}>
                          <TableCell>
                            {person.first_name} {person.last_name}
                          </TableCell>
                          <TableCell>
                            <span className={person.role === 'PILOT' ? 'text-blue-600 font-medium' : ''}>
                              {person.role}
                            </span>
                          </TableCell>
                          <TableCell>{person.airport_id}</TableCell>
                          <TableCell>{person.city || 'Unknown'}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">
                          No people currently on the ground
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Flights;

