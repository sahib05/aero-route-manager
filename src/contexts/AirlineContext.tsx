import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  mockAirlines, 
  mockAirplanes, 
  mockAirports, 
  mockPeople, 
  mockFlights, 
  mockRoutes,
  mockFlightsInAir,
  mockFlightsOnGround,
  mockPeopleInAir,
  mockPeopleOnGround,
  mockRouteSummaries,
  mockAlternativeAirports
} from '../data/mockData';
import { 
  Airline, 
  Airplane, 
  Airport, 
  Person, 
  Flight, 
  Route, 
  FlightInAir, 
  FlightOnGround, 
  PersonInAir, 
  PersonOnGround, 
  RouteSummary, 
  AlternativeAirport 
} from '../types/models';

interface AirlineContextType {
  airlines: Airline[];
  airplanes: Airplane[];
  airports: Airport[];
  people: Person[];
  flights: Flight[];
  routes: Route[];
  
  flightsInAir: FlightInAir[];
  flightsOnGround: FlightOnGround[];
  peopleInAir: PersonInAir[];
  peopleOnGround: PersonOnGround[];
  routeSummaries: RouteSummary[];
  alternativeAirports: AlternativeAirport[];
  
  addAirline: (airline: Airline) => void;
  updateAirline: (airline: Airline) => void;
  deleteAirline: (airlineId: string) => void;
  
  addAirplane: (airplane: Airplane) => void;
  updateAirplane: (airplane: Airplane) => void;
  deleteAirplane: (tailNumber: string, airlineId: string) => void;
  
  addAirport: (airport: Airport) => void;
  updateAirport: (airport: Airport) => void;
  deleteAirport: (airportId: string) => void;
  
  addPerson: (person: Person) => void;
  updatePerson: (person: Person) => void;
  deletePerson: (personId: string) => void;
  
  addFlight: (flight: Flight) => void;
  updateFlight: (flight: Flight) => void;
  deleteFlight: (flightId: string) => void;
  
  addRoute: (route: Route) => void;
  updateRoute: (route: Route) => void;
  deleteRoute: (routeId: string) => void;
  
  grantPilotLicense: (pilotId: string, license: string) => void;
  revokePilotLicense: (pilotId: string, license: string) => void;
  
  assignPilot: (flightId: string, pilotId: string) => void;
  boardPassenger: (flightId: string, passengerId: string) => void;
  disembarkPassenger: (flightId: string, passengerId: string) => void;
  
  flightTakeoff: (flightId: string) => void;
  flightLanding: (flightId: string) => void;
  
  recycleCrew: (flightId: string) => void;
  retireFlight: (flightId: string) => void;
  
  simulationCycle: () => void;
}

const AirlineContext = createContext<AirlineContextType | undefined>(undefined);

interface AirlineProviderProps {
  children: ReactNode;
}

export const AirlineProvider: React.FC<AirlineProviderProps> = ({ children }) => {
  const [airlines, setAirlines] = useState<Airline[]>(mockAirlines);
  const [airplanes, setAirplanes] = useState<Airplane[]>(mockAirplanes);
  const [airports, setAirports] = useState<Airport[]>(mockAirports);
  const [people, setPeople] = useState<Person[]>(mockPeople);
  const [flights, setFlights] = useState<Flight[]>(mockFlights);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  
  const [flightsInAir, setFlightsInAir] = useState<FlightInAir[]>(mockFlightsInAir);
  const [flightsOnGround, setFlightsOnGround] = useState<FlightOnGround[]>(mockFlightsOnGround);
  const [peopleInAir, setPeopleInAir] = useState<PersonInAir[]>(mockPeopleInAir);
  const [peopleOnGround, setPeopleOnGround] = useState<PersonOnGround[]>(mockPeopleOnGround);
  const [routeSummaries, setRouteSummaries] = useState<RouteSummary[]>(mockRouteSummaries);
  const [alternativeAirports, setAlternativeAirports] = useState<AlternativeAirport[]>(mockAlternativeAirports);
  
  const addAirline = (airline: Airline) => {
    setAirlines([...airlines, airline]);
  };
  
  const updateAirline = (updatedAirline: Airline) => {
    setAirlines(airlines.map(airline => 
      airline.airline_id === updatedAirline.airline_id ? updatedAirline : airline
    ));
  };
  
  const deleteAirline = (airlineId: string) => {
    setAirlines(airlines.filter(airline => airline.airline_id !== airlineId));
  };
  
  const addAirplane = (airplane: Airplane) => {
    setAirplanes([...airplanes, airplane]);
  };
  
  const updateAirplane = (updatedAirplane: Airplane) => {
    setAirplanes(airplanes.map(airplane => 
      airplane.tail_number === updatedAirplane.tail_number && 
      airplane.airline_id === updatedAirplane.airline_id ? 
      updatedAirplane : airplane
    ));
  };
  
  const deleteAirplane = (tailNumber: string, airlineId: string) => {
    setAirplanes(airplanes.filter(
      airplane => !(airplane.tail_number === tailNumber && airplane.airline_id === airlineId)
    ));
  };
  
  const addAirport = (airport: Airport) => {
    setAirports([...airports, airport]);
  };
  
  const updateAirport = (updatedAirport: Airport) => {
    setAirports(airports.map(airport => 
      airport.airport_id === updatedAirport.airport_id ? updatedAirport : airport
    ));
  };
  
  const deleteAirport = (airportId: string) => {
    setAirports(airports.filter(airport => airport.airport_id !== airportId));
  };
  
  const addPerson = (person: Person) => {
    setPeople([...people, person]);
  };
  
  const updatePerson = (updatedPerson: Person) => {
    setPeople(people.map(person => 
      person.person_id === updatedPerson.person_id ? updatedPerson : person
    ));
  };
  
  const deletePerson = (personId: string) => {
    setPeople(people.filter(person => person.person_id !== personId));
  };
  
  const addFlight = (flight: Flight) => {
    setFlights([...flights, flight]);
  };
  
  const updateFlight = (updatedFlight: Flight) => {
    setFlights(flights.map(flight => 
      flight.flight_id === updatedFlight.flight_id ? updatedFlight : flight
    ));
  };
  
  const deleteFlight = (flightId: string) => {
    setFlights(flights.filter(flight => flight.flight_id !== flightId));
  };
  
  const addRoute = (route: Route) => {
    setRoutes([...routes, route]);
  };
  
  const updateRoute = (updatedRoute: Route) => {
    setRoutes(routes.map(route => 
      route.route_id === updatedRoute.route_id ? updatedRoute : route
    ));
  };
  
  const deleteRoute = (routeId: string) => {
    setRoutes(routes.filter(route => route.route_id !== routeId));
  };
  
  const grantPilotLicense = (pilotId: string, license: string) => {
    setPeople(people.map(person => {
      if (person.person_id === pilotId && person.type === 'Pilot') {
        const pilot = person as unknown as { licenses: string[] };
        return {
          ...person,
          licenses: [...pilot.licenses, license]
        };
      }
      return person;
    }));
  };
  
  const revokePilotLicense = (pilotId: string, license: string) => {
    setPeople(people.map(person => {
      if (person.person_id === pilotId && person.type === 'Pilot') {
        const pilot = person as unknown as { licenses: string[] };
        return {
          ...person,
          licenses: pilot.licenses.filter(l => l !== license)
        };
      }
      return person;
    }));
  };
  
  const assignPilot = (flightId: string, pilotId: string) => {
    const pilot = people.find(p => p.person_id === pilotId && p.type === 'Pilot');
    if (!pilot) return;
    
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    updatePerson({
      ...pilot,
      current_location: flight.airplane_tail_number
    });
    
    refreshViewData();
  };
  
  const boardPassenger = (flightId: string, passengerId: string) => {
    const passenger = people.find(p => p.person_id === passengerId && p.type === 'Passenger');
    if (!passenger) return;
    
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    updatePerson({
      ...passenger,
      current_location: flight.airplane_tail_number
    });
    
    refreshViewData();
  };
  
  const disembarkPassenger = (flightId: string, passengerId: string) => {
    const passenger = people.find(p => p.person_id === passengerId && p.type === 'Passenger');
    if (!passenger) return;
    
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    const route = routes.find(r => r.route_id === flight.route_id);
    if (!route) return;
    
    const leg = route.legs.find(l => l.leg_order === flight.progress_state);
    if (!leg) return;
    
    updatePerson({
      ...passenger,
      current_location: leg.arrival_airport_id
    });
    
    refreshViewData();
  };
  
  const flightTakeoff = (flightId: string) => {
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    updateFlight({
      ...flight,
      status: 'In Flight',
      next_activity_time: new Date(Date.now() + 3600000).toISOString()
    });
    
    refreshViewData();
  };
  
  const flightLanding = (flightId: string) => {
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    const route = routes.find(r => r.route_id === flight.route_id);
    if (!route) return;
    
    const isLastLeg = route.legs.length === flight.progress_state;
    
    updateFlight({
      ...flight,
      status: isLastLeg ? 'Completed' : 'Landed',
      progress_state: isLastLeg ? flight.progress_state : flight.progress_state + 1,
      next_activity_time: new Date(Date.now() + 1800000).toISOString()
    });
    
    const leg = route.legs.find(l => l.leg_order === flight.progress_state);
    if (!leg) return;
    
    const updatedPeople = people.map(person => {
      if (person.current_location === flight.airplane_tail_number) {
        return {
          ...person,
          current_location: leg.arrival_airport_id,
        };
      }
      return person;
    });
    
    setPeople(updatedPeople);
    
    refreshViewData();
  };
  
  const recycleCrew = (flightId: string) => {
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    const route = routes.find(r => r.route_id === flight.route_id);
    if (!route) return;
    
    const leg = route.legs.find(l => l.leg_order === flight.progress_state);
    if (!leg) return;
    
    const updatedPeople = people.map(person => {
      if (person.type === 'Pilot' && person.current_location === flight.airplane_tail_number) {
        return {
          ...person,
          current_location: leg.arrival_airport_id,
        };
      }
      return person;
    });
    
    setPeople(updatedPeople);
    
    refreshViewData();
  };
  
  const retireFlight = (flightId: string) => {
    const flight = flights.find(f => f.flight_id === flightId);
    if (!flight) return;
    
    updateFlight({
      ...flight,
      status: 'Completed',
    });
    
    refreshViewData();
  };
  
  const simulationCycle = () => {
    const sortedFlights = [...flights].sort((a, b) => {
      const dateA = new Date(a.next_activity_time).getTime();
      const dateB = new Date(b.next_activity_time).getTime();
      return dateA - dateB;
    });
    
    const nextFlight = sortedFlights.find(f => 
      f.status !== 'Completed' && new Date(f.next_activity_time).getTime() <= Date.now()
    );
    
    if (!nextFlight) {
      console.log('No flights ready for next activity');
      return;
    }
    
    if (nextFlight.status === 'Boarding' || nextFlight.status === 'Scheduled') {
      flightTakeoff(nextFlight.flight_id);
    } else if (nextFlight.status === 'In Flight') {
      flightLanding(nextFlight.flight_id);
    } else if (nextFlight.status === 'Landed') {
      const route = routes.find(r => r.route_id === nextFlight.route_id);
      if (route && nextFlight.progress_state < route.legs.length) {
        updateFlight({
          ...nextFlight,
          status: 'Boarding',
          next_activity_time: new Date(Date.now() + 1800000).toISOString()
        });
      } else {
        retireFlight(nextFlight.flight_id);
      }
    }
    
    refreshViewData();
  };
  
  const refreshViewData = () => {
    const inAirFlights = flights.filter(f => f.status === 'In Flight');
    const peopleInAirData = people
      .filter(person => {
        const flight = inAirFlights.find(f => f.airplane_tail_number === person.current_location);
        return flight !== undefined;
      })
      .map(person => {
        const flight = inAirFlights.find(f => f.airplane_tail_number === person.current_location);
        const route = routes.find(r => r.route_id === flight?.route_id);
        const leg = route?.legs.find(l => l.leg_order === flight?.progress_state);
        
        return {
          person_id: person.person_id,
          first_name: person.first_name,
          last_name: person.last_name || '',
          type: person.type,
          flight_id: flight?.flight_id || '',
          departure_airport_id: leg?.departure_airport_id || '',
          arrival_airport_id: leg?.arrival_airport_id || '',
        };
      }) as PersonInAir[];
    
    setPeopleInAir(peopleInAirData);
    
    const peopleOnGroundData = people
      .filter(person => {
        return airports.some(airport => airport.airport_id === person.current_location);
      })
      .map(person => {
        const airport = airports.find(a => a.airport_id === person.current_location);
        
        return {
          person_id: person.person_id,
          first_name: person.first_name,
          last_name: person.last_name || '',
          type: person.type,
          airport_id: person.current_location,
          city: airport?.city || '',
          state: airport?.state || '',
          country: airport?.country || '',
        };
      }) as PersonOnGround[];
    
    setPeopleOnGround(peopleOnGroundData);
    
    const inAir = flights.filter(f => f.status === 'In Flight').map(f => {
      const route = routes.find(r => r.route_id === f.route_id);
      const leg = route?.legs.find(l => l.leg_order === f.progress_state);
      
      return {
        flight_id: f.flight_id,
        route_id: f.route_id,
        departure_airport_id: leg?.departure_airport_id || '',
        arrival_airport_id: leg?.arrival_airport_id || '',
        progress_state: f.progress_state,
        next_activity_time: f.next_activity_time,
        airplane_tail_number: f.airplane_tail_number,
        airline_id: f.airline_id
      };
    });
    
    setFlightsInAir(inAir);
    
    const onGround = flights.filter(f => f.status === 'Scheduled' || f.status === 'Boarding' || f.status === 'Landed').map(f => {
      const route = routes.find(r => r.route_id === f.route_id);
      const leg = route?.legs.find(l => l.leg_order === f.progress_state);
      const airportId = f.status === 'Landed' ? 
        leg?.arrival_airport_id : 
        (leg?.departure_airport_id || '');
      
      return {
        flight_id: f.flight_id,
        route_id: f.route_id,
        airport_id: airportId,
        next_activity_time: f.next_activity_time,
        airplane_tail_number: f.airplane_tail_number,
        airline_id: f.airline_id
      };
    });
    
    setFlightsOnGround(onGround);
  };
  
  const value = {
    airlines,
    airplanes,
    airports,
    people,
    flights,
    routes,
    
    flightsInAir,
    flightsOnGround,
    peopleInAir,
    peopleOnGround,
    routeSummaries,
    alternativeAirports,
    
    addAirline,
    updateAirline,
    deleteAirline,
    
    addAirplane,
    updateAirplane,
    deleteAirplane,
    
    addAirport,
    updateAirport,
    deleteAirport,
    
    addPerson,
    updatePerson,
    deletePerson,
    
    addFlight,
    updateFlight,
    deleteFlight,
    
    addRoute,
    updateRoute,
    deleteRoute,
    
    grantPilotLicense,
    revokePilotLicense,
    
    assignPilot,
    boardPassenger,
    disembarkPassenger,
    
    flightTakeoff,
    flightLanding,
    
    recycleCrew,
    retireFlight,
    
    simulationCycle,
  };
  
  return (
    <AirlineContext.Provider value={value}>
      {children}
    </AirlineContext.Provider>
  );
};

export const useAirline = () => {
  const context = useContext(AirlineContext);
  if (context === undefined) {
    throw new Error('useAirline must be used within an AirlineProvider');
  }
  return context;
};
