
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Building2, MapPin, Users, Calendar } from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    {
      name: 'Admin',
      items: [
        { name: 'Airlines', path: '/airlines', icon: <Building2 className="w-4 h-4" /> },
        { name: 'Airplanes', path: '/airplanes', icon: <Plane className="w-4 h-4" /> },
        { name: 'Airports', path: '/airports', icon: <MapPin className="w-4 h-4" /> },
        { name: 'People', path: '/people', icon: <Users className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Operations',
      items: [
        { name: 'Flights', path: '/flights', icon: <Calendar className="w-4 h-4" /> },
        { name: 'Crew Management', path: '/crew', icon: <Users className="w-4 h-4" /> },
        { name: 'Passenger Management', path: '/passengers', icon: <Users className="w-4 h-4" /> },
      ]
    },
    {
      name: 'Simulation',
      items: [
        { name: 'Run Simulation', path: '/simulation', icon: <Calendar className="w-4 h-4" /> },
      ]
    }
  ];
  
  return (
    <div className="h-screen bg-white border-r w-64">
      <div className="p-4 border-b">
        <h1 className="text-xl">Airline System</h1>
      </div>
      
      <nav className="p-4">
        {navItems.map((section) => (
          <div key={section.name} className="mb-6">
            <h2 className="mb-2 font-bold">{section.name}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center p-2 ${
                      location.pathname === item.path ? 'bg-gray-100' : ''
                    }`}
                  >
                    {item.icon}
                    <span className="ml-2">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
