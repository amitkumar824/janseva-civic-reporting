import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  MapPin, 
  BarChart3, 
  Building2, 
  Settings, 
  Download 
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  currentPath: string;
}

const menuItems = [
  { path: '/', icon: Home, label: 'Dashboard', color: 'text-blue-600' },
  { path: '/issues', icon: MapPin, label: 'Reported Issues', color: 'text-green-600' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics & Insights', color: 'text-purple-600' },
  { path: '/departments', icon: Building2, label: 'Departments & Teams', color: 'text-orange-600' },
  { path: '/settings', icon: Settings, label: 'Settings & Config', color: 'text-gray-600' },
  { path: '/export', icon: Download, label: 'Export Reports', color: 'text-indigo-600' },
];

export default function Sidebar({ open }: SidebarProps) {
  return (
    <aside className={`fixed left-0 top-16 bottom-0 bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
      open ? 'w-64' : 'w-16'
    }`}>
      <nav className="h-full overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`
                }
              >
                <item.icon 
                  size={20} 
                  className={`${open ? 'mr-3' : 'mx-auto'} ${
                    item.color
                  }`} 
                />
                {open && (
                  <span className="truncate">{item.label}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}