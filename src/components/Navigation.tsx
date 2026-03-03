import React from 'react';
import { Truck, Monitor, User } from 'lucide-react';

interface NavigationProps {
  currentRole: 'driver' | 'operations' | 'customer';
  onRoleChange: (role: 'driver' | 'operations' | 'customer') => void;
}

export function Navigation({ currentRole, onRoleChange }: NavigationProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-900 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-gray-900">Maersk Milestone Connect</span>
        </div>
        
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onRoleChange('driver')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentRole === 'driver'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span className="hidden sm:inline">Driver</span>
          </button>
          
          <button
            onClick={() => onRoleChange('operations')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentRole === 'operations'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">Operations</span>
          </button>
          
          <button
            onClick={() => onRoleChange('customer')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentRole === 'customer'
                ? 'bg-white text-blue-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Customer</span>
          </button>
        </div>
      </div>
    </div>
  );
}