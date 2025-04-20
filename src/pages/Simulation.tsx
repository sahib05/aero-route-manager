
import React from 'react';
import { Button } from '@/components/ui/button';

const Simulation: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1>Simulation</h1>
      
      <div>
        <h2>Run Simulation</h2>
        <p>Advance the system simulation by one event. This will process the next scheduled flight action.</p>
        
        <Button>Run Next Cycle</Button>
      </div>
      
      <div>
        <h2>Current Simulation Time</h2>
        <p>The current system time is: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
};

export default Simulation;
