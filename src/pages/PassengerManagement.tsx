
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';

const PassengerManagement: React.FC = () => {
  // Basic query for passengers
  const { data: passengers, isLoading } = useQuery({
    queryKey: ['passengers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('persons')
        .select('*')
        .eq('role', 'PASSENGER');
      
      if (error) throw error;
      return data || [];
    }
  });

  return (
    <div className="space-y-6">
      <h1>Passenger Management</h1>
      
      <div>
        <h2>Board Passengers</h2>
        <p>Board waiting passengers onto flights. The system verifies eligibility and seat availability.</p>
        
        {isLoading ? (
          <p>Loading passengers...</p>
        ) : (
          <Table>
            <TableCaption>Available passengers</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Current Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {passengers && passengers.length > 0 ? (
                passengers.map((passenger: any) => (
                  <TableRow key={passenger.person_id}>
                    <TableCell>{passenger.first_name} {passenger.last_name}</TableCell>
                    <TableCell>{passenger.current_location || 'N/A'}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Board Flight</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">No passengers available</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
      
      <div>
        <h2>Disembark Passengers</h2>
        <p>Remove passengers from landed flights. The system ensures they were on the flight and at their ticketed destination.</p>
        <Button>Disembark All Eligible Passengers</Button>
      </div>
    </div>
  );
};

export default PassengerManagement;
