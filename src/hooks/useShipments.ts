import { useState, useCallback } from 'react';
import { Shipment, Milestone, UpdatePayload } from '../types';
import { mockShipments, mockMilestones, generateAIConfidence, getLocationName } from '../utils/mockData';

export function useShipments() {
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [milestones, setMilestones] = useState<Milestone[]>(mockMilestones);

  const addMilestone = useCallback((payload: UpdatePayload) => {
    const confidence = generateAIConfidence();
    const location = getLocationName();
    
    const newMilestone: Milestone = {
      id: `mil-${Date.now()}`,
      shipmentId: payload.shipmentId,
      type: payload.type,
      message: generateMilestoneMessage(payload.type, confidence),
      timestamp: new Date().toISOString(),
      location,
      driverName: 'Current Driver',
      aiConfidence: confidence,
      status: confidence >= 85 ? 'auto-posted' : 'pending-review',
      originalMessage: payload.notes,
      photo: payload.photo ? URL.createObjectURL(payload.photo) : undefined
    };

    setMilestones(prev => [...prev, newMilestone]);
    
    // Update shipment status
    setShipments(prev => prev.map(shipment => {
      if (shipment.id === payload.shipmentId) {
        return {
          ...shipment,
          status: payload.type === 'delivery' ? 'delivered' : 'in-transit',
          milestones: [...shipment.milestones, newMilestone]
        };
      }
      return shipment;
    }));

    return newMilestone;
  }, []);

  const updateMilestoneStatus = useCallback((milestoneId: string, status: Milestone['status']) => {
    setMilestones(prev => prev.map(milestone => 
      milestone.id === milestoneId ? { ...milestone, status } : milestone
    ));
  }, []);

  const getShipmentByIds = useCallback((shipmentId: string, containerId: string) => {
    return shipments.find(s => s.id === shipmentId && s.containerId === containerId);
  }, [shipments]);

  return {
    shipments,
    milestones,
    addMilestone,
    updateMilestoneStatus,
    getShipmentByIds
  };
}

function generateMilestoneMessage(type: string, confidence: number): string {
  const messages = {
    pickup: ['Container picked up from terminal', 'Pickup completed successfully', 'Container loaded and ready for transport'],
    'facility-arrival': ['Arrived at distribution facility', 'Reached intermediate facility', 'Container arrived at sorting center'],
    delivery: ['Package delivered to consignee', 'Delivery completed successfully', 'Container delivered to final destination'],
    'pod-upload': ['Proof of delivery document uploaded', 'POD documentation submitted', 'Delivery confirmation received']
  };
  
  const typeMessages = messages[type as keyof typeof messages] || ['Update received'];
  const message = typeMessages[Math.floor(Math.random() * typeMessages.length)];
  
  return confidence >= 85 ? message : `${message} (requires review)`;
}