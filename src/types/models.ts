
// Type definitions for our airline management system

export interface Airline {
  airline_id: string;
  name: string;
  total_revenue: number;
}

export interface Airplane {
  tail_number: string;
  airline_id: string;
  speed: number;
  seating_capacity: number;
  model?: string;
  airplane_type: 'Airbus' | 'Boeing' | 'Other';
  neo_flag?: boolean;
  last_service_date?: Date | string;
}

export interface Airport {
  airport_id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  location_id: string;
}

export interface Person {
  person_id: string;
  first_name: string;
  last_name?: string;
  current_location: string; // Either airport_id or airplane tail_number
  type: 'Pilot' | 'Passenger';
}

export interface Pilot extends Person {
  type: 'Pilot';
  tax_id: string;
  experience: number;
  licenses: string[];
}

export interface Passenger extends Person {
  type: 'Passenger';
  funds: number;
  frequent_flyer_miles: number;
}

export interface Flight {
  flight_id: string;
  route_id: string;
  airplane_tail_number: string;
  airline_id: string;
  progress_state: number;
  next_activity_time: Date | string;
  cost: number;
  status: 'Scheduled' | 'Boarding' | 'In Flight' | 'Landed' | 'Completed';
}

export interface Route {
  route_id: string;
  legs: RouteLeg[];
}

export interface RouteLeg {
  departure_airport_id: string;
  arrival_airport_id: string;
  distance: number;
  leg_order: number;
}

// View interfaces for the reporting functions
export interface FlightInAir {
  flight_id: string;
  route_id: string;
  departure_airport_id: string;
  arrival_airport_id: string;
  progress_state: number;
  next_activity_time: Date | string;
  airplane_tail_number: string;
  airline_id: string;
}

export interface FlightOnGround {
  flight_id: string;
  route_id: string;
  airport_id: string;
  next_activity_time: Date | string;
  airplane_tail_number: string;
  airline_id: string;
}

export interface PersonInAir {
  person_id: string;
  first_name: string;
  last_name?: string;
  type: 'Pilot' | 'Passenger';
  flight_id: string;
  departure_airport_id: string;
  arrival_airport_id: string;
}

export interface PersonOnGround {
  person_id: string;
  first_name: string;
  last_name?: string;
  type: 'Pilot' | 'Passenger';
  airport_id: string;
  city: string;
  state: string;
  country: string;
}

export interface RouteSummary {
  route_id: string;
  leg_count: number;
  total_distance: number;
  flight_count: number;
  departure_airport_id: string;
  arrival_airport_id: string;
}

export interface AlternativeAirport {
  airport_id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  distance_from_original: number;
}
