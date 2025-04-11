import { Airline, Airplane, Airport, Flight, Person, Pilot, Passenger, Route, RouteLeg, FlightInAir, FlightOnGround, PersonInAir, PersonOnGround, RouteSummary, AlternativeAirport } from '../types/models';

// Mock Airlines
export const mockAirlines: Airline[] = [
  { airline_id: 'AA', name: 'American Airlines', total_revenue: 10000000 },
  { airline_id: 'DL', name: 'Delta Air Lines', total_revenue: 12000000 },
  { airline_id: 'UA', name: 'United Airlines', total_revenue: 9500000 },
  { airline_id: 'SW', name: 'Southwest Airlines', total_revenue: 8000000 },
  { airline_id: 'JB', name: 'JetBlue Airways', total_revenue: 5000000 },
];

// Mock Airplanes
export const mockAirplanes: Airplane[] = [
  { tail_number: 'N123AA', airline_id: 'AA', speed: 550, seating_capacity: 180, model: '737-800', airplane_type: 'Boeing', last_service_date: '2023-03-15' },
  { tail_number: 'N456AA', airline_id: 'AA', speed: 560, seating_capacity: 200, model: '757-200', airplane_type: 'Boeing', last_service_date: '2023-04-20' },
  { tail_number: 'N789DL', airline_id: 'DL', speed: 530, seating_capacity: 160, model: 'A320', airplane_type: 'Airbus', neo_flag: false },
  { tail_number: 'N321DL', airline_id: 'DL', speed: 540, seating_capacity: 220, model: 'A321neo', airplane_type: 'Airbus', neo_flag: true },
  { tail_number: 'N654UA', airline_id: 'UA', speed: 570, seating_capacity: 300, model: '777-200', airplane_type: 'Boeing', last_service_date: '2023-05-10' },
  { tail_number: 'N987SW', airline_id: 'SW', speed: 520, seating_capacity: 175, model: '737-700', airplane_type: 'Boeing', last_service_date: '2023-02-28' },
  { tail_number: 'N135JB', airline_id: 'JB', speed: 545, seating_capacity: 162, model: 'A320', airplane_type: 'Airbus', neo_flag: false },
];

// Mock Airports
export const mockAirports: Airport[] = [
  { airport_id: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', state: 'NY', country: 'USA', location_id: 'NE1' },
  { airport_id: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', state: 'CA', country: 'USA', location_id: 'SW1' },
  { airport_id: 'ORD', name: 'O\'Hare International Airport', city: 'Chicago', state: 'IL', country: 'USA', location_id: 'MW1' },
  { airport_id: 'DFW', name: 'Dallas/Fort Worth International Airport', city: 'Dallas', state: 'TX', country: 'USA', location_id: 'S1' },
  { airport_id: 'ATL', name: 'Hartsfield-Jackson Atlanta International Airport', city: 'Atlanta', state: 'GA', country: 'USA', location_id: 'SE1' },
  { airport_id: 'SFO', name: 'San Francisco International Airport', city: 'San Francisco', state: 'CA', country: 'USA', location_id: 'NW1' },
  { airport_id: 'MIA', name: 'Miami International Airport', city: 'Miami', state: 'FL', country: 'USA', location_id: 'SE2' },
  { airport_id: 'DEN', name: 'Denver International Airport', city: 'Denver', state: 'CO', country: 'USA', location_id: 'W1' },
  { airport_id: 'LHR', name: 'London Heathrow Airport', city: 'London', state: 'England', country: 'UK', location_id: 'EU1' },
  { airport_id: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', state: 'Île-de-France', country: 'FRA', location_id: 'EU2' },
];

// Mock Pilots
export const mockPilots: Pilot[] = [
  { person_id: 'P001', first_name: 'John', last_name: 'Smith', current_location: 'JFK', type: 'Pilot', tax_id: '123-45-6789', experience: 5000, licenses: ['Boeing 737', 'Boeing 757'] },
  { person_id: 'P002', first_name: 'Sarah', last_name: 'Johnson', current_location: 'LAX', type: 'Pilot', tax_id: '234-56-7890', experience: 3500, licenses: ['Airbus A320', 'Airbus A321'] },
  { person_id: 'P003', first_name: 'Michael', last_name: 'Williams', current_location: 'ORD', type: 'Pilot', tax_id: '345-67-8901', experience: 4200, licenses: ['Boeing 737', 'Boeing 777'] },
  { person_id: 'P004', first_name: 'Emily', last_name: 'Brown', current_location: 'DFW', type: 'Pilot', tax_id: '456-78-9012', experience: 2800, licenses: ['Airbus A320'] },
  { person_id: 'P005', first_name: 'David', last_name: 'Jones', current_location: 'N123AA', type: 'Pilot', tax_id: '567-89-0123', experience: 6000, licenses: ['Boeing 737', 'Boeing 757', 'Boeing 777'] },
];

// Mock Passengers
export const mockPassengers: Passenger[] = [
  { person_id: 'PA001', first_name: 'Robert', last_name: 'Davis', current_location: 'JFK', type: 'Passenger', funds: 1000, frequent_flyer_miles: 50000 },
  { person_id: 'PA002', first_name: 'Jennifer', last_name: 'Miller', current_location: 'LAX', type: 'Passenger', funds: 1500, frequent_flyer_miles: 75000 },
  { person_id: 'PA003', first_name: 'James', last_name: 'Wilson', current_location: 'N123AA', type: 'Passenger', funds: 800, frequent_flyer_miles: 30000 },
  { person_id: 'PA004', first_name: 'Patricia', last_name: 'Moore', current_location: 'ORD', type: 'Passenger', funds: 1200, frequent_flyer_miles: 45000 },
  { person_id: 'PA005', first_name: 'Richard', last_name: 'Taylor', current_location: 'N789DL', type: 'Passenger', funds: 2000, frequent_flyer_miles: 100000 },
  { person_id: 'PA006', first_name: 'Linda', last_name: 'Anderson', current_location: 'DFW', type: 'Passenger', funds: 1800, frequent_flyer_miles: 85000 },
  { person_id: 'PA007', first_name: 'Thomas', last_name: 'Jackson', current_location: 'ATL', type: 'Passenger', funds: 950, frequent_flyer_miles: 25000 },
  { person_id: 'PA008', first_name: 'Barbara', last_name: 'White', current_location: 'SFO', type: 'Passenger', funds: 1300, frequent_flyer_miles: 60000 },
  { person_id: 'PA009', first_name: 'Charles', last_name: 'Harris', current_location: 'N321DL', type: 'Passenger', funds: 1100, frequent_flyer_miles: 40000 },
  { person_id: 'PA010', first_name: 'Elizabeth', last_name: 'Martin', current_location: 'MIA', type: 'Passenger', funds: 1700, frequent_flyer_miles: 70000 },
];

// Combine pilots and passengers for a unified person list
export const mockPeople: Person[] = [...mockPilots, ...mockPassengers];

// Mock Routes with Legs
export const mockRoutes: Route[] = [
  {
    route_id: 'R001',
    legs: [
      { departure_airport_id: 'JFK', arrival_airport_id: 'ORD', distance: 740, leg_order: 1 },
      { departure_airport_id: 'ORD', arrival_airport_id: 'LAX', distance: 1740, leg_order: 2 }
    ]
  },
  {
    route_id: 'R002',
    legs: [
      { departure_airport_id: 'LAX', arrival_airport_id: 'DFW', distance: 1235, leg_order: 1 },
      { departure_airport_id: 'DFW', arrival_airport_id: 'MIA', distance: 1120, leg_order: 2 }
    ]
  },
  {
    route_id: 'R003',
    legs: [
      { departure_airport_id: 'ORD', arrival_airport_id: 'JFK', distance: 740, leg_order: 1 }
    ]
  },
  {
    route_id: 'R004',
    legs: [
      { departure_airport_id: 'SFO', arrival_airport_id: 'DEN', distance: 967, leg_order: 1 },
      { departure_airport_id: 'DEN', arrival_airport_id: 'ORD', distance: 888, leg_order: 2 }
    ]
  },
  {
    route_id: 'R005',
    legs: [
      { departure_airport_id: 'JFK', arrival_airport_id: 'LHR', distance: 3451, leg_order: 1 }
    ]
  }
];

// Mock Flights
export const mockFlights: Flight[] = [
  {
    flight_id: 'F001',
    route_id: 'R001',
    airplane_tail_number: 'N123AA',
    airline_id: 'AA',
    progress_state: 1,
    next_activity_time: '2023-06-15T08:30:00Z',
    cost: 350,
    status: 'Boarding'
  },
  {
    flight_id: 'F002',
    route_id: 'R002',
    airplane_tail_number: 'N789DL',
    airline_id: 'DL',
    progress_state: 1,
    next_activity_time: '2023-06-15T09:45:00Z',
    cost: 425,
    status: 'Scheduled'
  },
  {
    flight_id: 'F003',
    route_id: 'R003',
    airplane_tail_number: 'N654UA',
    airline_id: 'UA',
    progress_state: 1,
    next_activity_time: '2023-06-15T10:15:00Z',
    cost: 280,
    status: 'In Flight'
  },
  {
    flight_id: 'F004',
    route_id: 'R004',
    airplane_tail_number: 'N987SW',
    airline_id: 'SW',
    progress_state: 2,
    next_activity_time: '2023-06-15T11:30:00Z',
    cost: 310,
    status: 'Landed'
  },
  {
    flight_id: 'F005',
    route_id: 'R005',
    airplane_tail_number: 'N321DL',
    airline_id: 'DL',
    progress_state: 1,
    next_activity_time: '2023-06-15T12:45:00Z',
    cost: 950,
    status: 'Scheduled'
  }
];

// Mock data for views
export const mockFlightsInAir: FlightInAir[] = [
  {
    flight_id: 'F003',
    route_id: 'R003',
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK',
    progress_state: 1,
    next_activity_time: '2023-06-15T12:30:00Z',
    airplane_tail_number: 'N654UA',
    airline_id: 'UA'
  }
];

export const mockFlightsOnGround: FlightOnGround[] = [
  {
    flight_id: 'F001',
    route_id: 'R001',
    airport_id: 'JFK',
    next_activity_time: '2023-06-15T08:30:00Z',
    airplane_tail_number: 'N123AA',
    airline_id: 'AA'
  },
  {
    flight_id: 'F002',
    route_id: 'R002',
    airport_id: 'LAX',
    next_activity_time: '2023-06-15T09:45:00Z',
    airplane_tail_number: 'N789DL',
    airline_id: 'DL'
  },
  {
    flight_id: 'F004',
    route_id: 'R004',
    airport_id: 'ORD',
    next_activity_time: '2023-06-15T14:30:00Z',
    airplane_tail_number: 'N987SW',
    airline_id: 'SW'
  },
  {
    flight_id: 'F005',
    route_id: 'R005',
    airport_id: 'JFK',
    next_activity_time: '2023-06-15T12:45:00Z',
    airplane_tail_number: 'N321DL',
    airline_id: 'DL'
  }
];

export const mockPeopleInAir: PersonInAir[] = [
  {
    person_id: 'P005',
    first_name: 'David',
    last_name: 'Jones',
    type: 'Pilot' as const,
    flight_id: 'F003',
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK'
  },
  {
    person_id: 'PA003',
    first_name: 'James',
    last_name: 'Wilson',
    type: 'Passenger' as const,
    flight_id: 'F003',
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK'
  },
  {
    person_id: 'PA005',
    first_name: 'Richard',
    last_name: 'Taylor',
    type: 'Passenger' as const,
    flight_id: 'F003',
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK'
  },
  {
    person_id: 'PA009',
    first_name: 'Charles',
    last_name: 'Harris',
    type: 'Passenger' as const,
    flight_id: 'F003',
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK'
  }
];

export const mockPeopleOnGround: PersonOnGround[] = [
  {
    person_id: 'P001',
    first_name: 'John',
    last_name: 'Smith',
    type: 'Pilot' as const,
    airport_id: 'JFK',
    city: 'New York',
    state: 'NY',
    country: 'USA'
  },
  {
    person_id: 'P002',
    first_name: 'Sarah',
    last_name: 'Johnson',
    type: 'Pilot' as const,
    airport_id: 'LAX',
    city: 'Los Angeles',
    state: 'CA',
    country: 'USA'
  },
  {
    person_id: 'P003',
    first_name: 'Michael',
    last_name: 'Williams',
    type: 'Pilot' as const,
    airport_id: 'ORD',
    city: 'Chicago',
    state: 'IL',
    country: 'USA'
  },
  // Add more as needed
];

export const mockRouteSummaries: RouteSummary[] = [
  {
    route_id: 'R001',
    leg_count: 2,
    total_distance: 2480,
    flight_count: 1,
    departure_airport_id: 'JFK',
    arrival_airport_id: 'LAX'
  },
  {
    route_id: 'R002',
    leg_count: 2,
    total_distance: 2355,
    flight_count: 1,
    departure_airport_id: 'LAX',
    arrival_airport_id: 'MIA'
  },
  {
    route_id: 'R003',
    leg_count: 1,
    total_distance: 740,
    flight_count: 1,
    departure_airport_id: 'ORD',
    arrival_airport_id: 'JFK'
  },
  {
    route_id: 'R004',
    leg_count: 2,
    total_distance: 1855,
    flight_count: 1,
    departure_airport_id: 'SFO',
    arrival_airport_id: 'ORD'
  },
  {
    route_id: 'R005',
    leg_count: 1,
    total_distance: 3451,
    flight_count: 1,
    departure_airport_id: 'JFK',
    arrival_airport_id: 'LHR'
  }
];

export const mockAlternativeAirports: AlternativeAirport[] = [
  {
    airport_id: 'EWR',
    name: 'Newark Liberty International Airport',
    city: 'Newark',
    state: 'NJ',
    country: 'USA',
    distance_from_original: 21
  },
  {
    airport_id: 'LGA',
    name: 'LaGuardia Airport',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    distance_from_original: 10
  },
  {
    airport_id: 'BUR',
    name: 'Hollywood Burbank Airport',
    city: 'Burbank',
    state: 'CA',
    country: 'USA',
    distance_from_original: 18
  },
  {
    airport_id: 'MDW',
    name: 'Chicago Midway International Airport',
    city: 'Chicago',
    state: 'IL',
    country: 'USA',
    distance_from_original: 16
  }
];
