import React from 'react';
import { Package, MapPin, CheckCircle, Clock, Truck } from 'lucide-react';
import { Shipment, Milestone } from '../types';

interface CustomerTrackingProps {
  shipments: Shipment[];
  milestones: Milestone[];
}

export function CustomerTracking({ shipments, milestones }: CustomerTrackingProps) {
  const activeShipment = shipments[0]; // Show first shipment for demo
  const shipmentMilestones = milestones
    .filter(m => m.shipmentId === activeShipment?.id && (m.status === 'auto-posted' || m.status === 'approved'))
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  const getMilestoneIcon = (type: string, isCompleted: boolean) => {
    const iconClass = `w-5 h-5 ${isCompleted ? 'text-blue-600' : 'text-gray-400'}`;
    
    switch (type) {
      case 'pickup':
        return <Package className={iconClass} />;
      case 'facility-arrival':
        return <MapPin className={iconClass} />;
      case 'delivery':
        return <CheckCircle className={iconClass} />;
      default:
        return <Truck className={iconClass} />;
    }
  };

  const getMilestoneTitle = (type: string) => {
    switch (type) {
      case 'pickup':
        return 'Pickup Confirmed';
      case 'facility-arrival':
        return 'Arrived at Facility';
      case 'delivery':
        return 'Delivered';
      case 'pod-upload':
        return 'Proof of Delivery';
      default:
        return 'Update';
    }
  };

  if (!activeShipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">No tracking information available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Track Your Shipment</h1>
          <p className="text-gray-600">Real-time updates for your container</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Shipment Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipment Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Booking Reference:</span>
                  <span className="font-medium text-gray-900">{activeShipment.bookingRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Container ID:</span>
                  <span className="font-medium text-gray-900">{activeShipment.containerId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Carrier:</span>
                  <span className="font-medium text-gray-900">{activeShipment.carrierName}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Route Information</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Origin:</span>
                  <span className="font-medium text-gray-900">{activeShipment.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Destination:</span>
                  <span className="font-medium text-gray-900">{activeShipment.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className={`font-medium capitalize ${
                    activeShipment.status === 'delivered' ? 'text-green-600' :
                    activeShipment.status === 'in-transit' ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {activeShipment.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Milestone Timeline</h2>
          
          <div className="space-y-6">
            {/* Booking Confirmed - Always shown */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900">Booking Confirmed</h3>
                <p className="text-sm text-gray-500">Your shipment has been booked and confirmed</p>
                <p className="text-xs text-gray-400 mt-1">2024-01-14 09:00</p>
              </div>
              <div className="flex-shrink-0">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Completed
                </span>
              </div>
            </div>

            {/* Dynamic Milestones */}
            {shipmentMilestones.map((milestone, index) => (
              <div key={milestone.id} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  {getMilestoneIcon(milestone.type, true)}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900">{getMilestoneTitle(milestone.type)}</h3>
                  <p className="text-sm text-gray-500">{milestone.message}</p>
                  <p className="text-sm text-gray-500">Location: {milestone.location}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(milestone.timestamp).toLocaleString()}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Completed
                  </span>
                </div>
              </div>
            ))}

            {/* Future milestones */}
            {activeShipment.status !== 'delivered' && (
              <>
                {!shipmentMilestones.some(m => m.type === 'facility-arrival') && (
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-500">Facility Arrival</h3>
                      <p className="text-sm text-gray-400">Pending update</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Pending
                      </span>
                    </div>
                  </div>
                )}
                
                {!shipmentMilestones.some(m => m.type === 'delivery') && (
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-500">Final Delivery</h3>
                      <p className="text-sm text-gray-400">Pending delivery confirmation</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Pending
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}