
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Building2, MapPin, Users, Calendar, BarChart3, Settings } from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'Airlines', path: '/airlines', icon: <Building2 className="w-5 h-5" /> },
    { name: 'Airplanes', path: '/airplanes', icon: <Plane className="w-5 h-5" /> },
    { name: 'Airports', path: '/airports', icon: <MapPin className="w-5 h-5" /> },
    { name: 'People', path: '/people', icon: <Users className="w-5 h-5" /> },
    { name: 'Flights', path: '/flights', icon: <Calendar className="w-5 h-5" /> },
    { name: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
  ];
  
  return (
    <div className="h-screen bg-sidebar text-sidebar-foreground w-64 flex flex-col shadow-lg">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <Plane className="h-8 w-8 text-white" />
          <h1 className="text-2xl font-bold text-white">AeroManager</h1>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-md transition-colors ${
                  location.pathname === item.path
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'hover:bg-sidebar-accent/50'
                }`}
              >
                {item.icon}
                <span className="ml-3">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-sidebar-border text-sm text-sidebar-foreground/70">
        <p>Airline Management System v1.0</p>
      </div>
    </div>
  );
};

export default Sidebar;
