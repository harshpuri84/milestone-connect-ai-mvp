import { Shipment, Milestone } from '../types';

export const mockShipments: Shipment[] = [
  {
    id: 'MSK-2024-001',
    containerId: 'MSKU7654321',
    carrierName: 'Maersk Line',
    bookingRef: 'MSK123456789',
    origin: 'Shanghai, China',
    destination: 'Los Angeles, CA',
    status: 'in-transit',
    milestones: []
  },
  {
    id: 'MSK-2024-002', 
    containerId: 'MSKU7654322',
    carrierName: 'Maersk Line',
    bookingRef: 'MSK123456790',
    origin: 'Hamburg, Germany',
    destination: 'New York, NY',
    status: 'in-transit',
    milestones: []
  },
  {
    id: 'MSK-2024-003',
    containerId: 'MSKU7654323', 
    carrierName: 'Maersk Line',
    bookingRef: 'MSK123456791',
    origin: 'Rotterdam, Netherlands',
    destination: 'Miami, FL',
    status: 'pending',
    milestones: []
  }
];

export const mockMilestones: Milestone[] = [
  {
    id: 'mil-001',
    shipmentId: 'MSK-2024-001',
    type: 'pickup',
    message: 'Container picked up from port terminal',
    timestamp: '2024-01-15T08:30:00Z',
    location: 'Shanghai Port Terminal 3',
    driverName: 'Zhang Wei',
    aiConfidence: 95,
    status: 'auto-posted'
  },
  {
    id: 'mil-002', 
    shipmentId: 'MSK-2024-001',
    type: 'facility-arrival',
    message: 'Arrived at distribution center',
    timestamp: '2024-01-15T14:20:00Z',
    location: 'Shanghai Distribution Hub',
    driverName: 'Li Ming',
    aiConfidence: 88,
    status: 'auto-posted'
  },
  {
    id: 'mil-003',
    shipmentId: 'MSK-2024-002',
    type: 'pickup',
    message: 'Container loaded onto truck', 
    timestamp: '2024-01-14T09:15:00Z',
    location: 'Hamburg Container Terminal',
    driverName: 'Klaus Mueller',
    aiConfidence: 67,
    status: 'pending-review',
    originalMessage: 'got the box on the truck all good'
  },
  {
    id: 'mil-004',
    shipmentId: 'MSK-2024-002',
    type: 'delivery',
    message: 'Package delivered to consignee',
    timestamp: '2024-01-16T11:45:00Z', 
    location: 'Customer Warehouse NYC',
    driverName: 'John Smith',
    aiConfidence: 92,
    status: 'auto-posted'
  }
];

export const generateAIConfidence = (): number => {
  return Math.floor(Math.random() * 30) + 70; // 70-100%
};

export const getLocationName = (): string => {
  const locations = [
    'Port Terminal Gate 5',
    'Distribution Center Alpha',
    'Customer Facility',
    'Transit Hub Downtown',
    'Loading Dock B-12',
    'Warehouse District'
  ];
  return locations[Math.floor(Math.random() * locations.length)];
};