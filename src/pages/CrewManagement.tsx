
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

const CrewManagement: React.FC = () => {
  // Basic query to get pilots for example
  const { data: pilots, isLoading } = useQuery({
    queryKey: ['pilots'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('people')
        .select('*')
        .eq('role', 'PILOT');
      
      if (error) throw error;
      return data || [];
    }
  });

  return (
    <div className="space-y-6">
      <h1>Crew Management</h1>
      
      <div>
        <h2>Assign Pilots to Flights</h2>
        <p>Assign pilots to flight crews. The system checks for proper licenses and availability.</p>
        
        {isLoading ? (
          <p>Loading pilots...</p>
        ) : (
          <Table>
            <TableCaption>Available pilots</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Current Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pilots && pilots.length > 0 ? (
                pilots.map((pilot: any) => (
                  <TableRow key={pilot.person_id}>
                    <TableCell>{pilot.first_name} {pilot.last_name}</TableCell>
                    <TableCell>{pilot.experience || 'N/A'}</TableCell>
                    <TableCell>{pilot.current_location || 'N/A'}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Assign to Flight</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">No pilots available</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
      
      <div>
        <h2>Recycle Crew</h2>
        <p>Release all pilot assignments for completed flights.</p>
        <Button>Recycle Available Crews</Button>
      </div>
    </div>
  );
};

export default CrewManagement;
