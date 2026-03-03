export interface Shipment {
  id: string;
  containerId: string;
  carrierName: string;
  bookingRef: string;
  origin: string;
  destination: string;
  status: 'pending' | 'in-transit' | 'delivered';
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  shipmentId: string;
  type: 'pickup' | 'facility-arrival' | 'delivery' | 'pod-upload';
  message: string;
  timestamp: string;
  location: string;
  driverName: string;
  aiConfidence: number;
  status: 'pending-review' | 'auto-posted' | 'approved' | 'rejected';
  originalMessage?: string;
  photo?: string;
}

export interface UpdatePayload {
  shipmentId: string;
  containerId: string;
  type: 'pickup' | 'facility-arrival' | 'delivery' | 'pod-upload';
  notes?: string;
  photo?: File | null;
}