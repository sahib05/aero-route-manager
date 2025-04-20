
import React from 'react';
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
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { PlaneTakeoff, PlaneLanding, Clock } from 'lucide-react';

const Simulation: React.FC = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Query to get flights for simulation display
  const { data: flights, isLoading } = useQuery({
    queryKey: ['flights'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('flights')
        .select('*')
        .order('departure_time', { ascending: true });
      
      if (error) throw error;
      return data || [];
    }
  });

  // Mutation for running a simulation cycle
  const runSimulationMutation = useMutation({
    mutationFn: async () => {
      // This would call your simulation_cycle procedure in production
      // For now we're just mocking a response
      return { success: true, message: "Simulation cycle completed" };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      toast({
        title: "Simulation Advanced",
        description: "The system has processed the next simulation cycle.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Simulation Error",
        description: error.message || "Failed to run simulation cycle.",
        variant: "destructive",
      });
    }
  });

  const handleRunCycle = () => {
    runSimulationMutation.mutate();
  };

  return (
    <div className="space-y-6">
      <h1>Simulation</h1>
      
      <div>
        <p>Run the next simulation cycle to advance the system by one event.</p>
        <Button 
          onClick={handleRunCycle}
          disabled={runSimulationMutation.isPending}
        >
          {runSimulationMutation.isPending ? "Processing..." : "Run Next Cycle"}
        </Button>
      </div>
      
      <div>
        <h2>Current Flight Status</h2>
        
        {isLoading ? (
          <p>Loading flights...</p>
        ) : (
          <Table>
            <TableCaption>All flights in the system</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Flight Number</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Next Event Time</TableHead>
                <TableHead>Event Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flights && flights.length > 0 ? (
                flights.map((flight: any) => (
                  <TableRow key={flight.flight_id}>
                    <TableCell>{flight.flight_number}</TableCell>
                    <TableCell>{flight.status}</TableCell>
                    <TableCell>{flight.next_time || 'N/A'}</TableCell>
                    <TableCell>
                      {flight.status === 'in_flight' ? (
                        <div className="flex items-center">
                          <PlaneLanding className="w-4 h-4 mr-1" />
                          Landing
                        </div>
                      ) : flight.status === 'on_ground' ? (
                        <div className="flex items-center">
                          <PlaneTakeoff className="w-4 h-4 mr-1" />
                          Takeoff
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          Scheduled
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">No flights in the system</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default Simulation;
