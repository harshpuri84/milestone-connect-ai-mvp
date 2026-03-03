import React, { useState } from 'react';
import { Package, MapPin, Camera, Clock, CheckCircle } from 'lucide-react';
import { UpdatePayload } from '../types';

interface DriverInterfaceProps {
  onMilestoneUpdate: (payload: UpdatePayload) => void;
}

export function DriverInterface({ onMilestoneUpdate }: DriverInterfaceProps) {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulated shipment data from QR code scan
  const shipmentId = 'MSK-2024-001';
  const containerId = 'MSKU7654321';

  const handleQuickAction = (actionType: 'pickup' | 'facility-arrival' | 'delivery' | 'pod-upload') => {
    setSelectedAction(actionType);
  };

  const handleSubmit = async () => {
    if (!selectedAction) return;

    setIsSubmitting(true);
    
    const payload: UpdatePayload = {
      shipmentId,
      containerId,
      type: selectedAction as any,
      notes: notes.trim() || undefined,
      photo
    };

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onMilestoneUpdate(payload);
    
    setShowSuccess(true);
    setIsSubmitting(false);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedAction(null);
      setNotes('');
      setPhoto(null);
    }, 3000);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhoto(file);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Update Received by Maersk</h2>
          <p className="text-gray-600 mb-4">Your milestone update has been successfully submitted.</p>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white p-4 shadow-lg">
        <h1 className="text-xl font-semibold text-center">Maersk Milestone Update</h1>
      </div>

      <div className="p-4 max-w-md mx-auto">
        {/* Shipment Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Container Details</h2>
              <p className="text-sm text-gray-500">Scanned from QR code</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Shipment ID:</span>
              <span className="text-sm font-medium text-gray-900">{shipmentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Container ID:</span>
              <span className="text-sm font-medium text-gray-900">{containerId}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Update Status</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              onClick={() => handleQuickAction('pickup')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedAction === 'pickup'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Package className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium text-gray-900">Picked up</span>
              </div>
            </button>
            
            <button
              onClick={() => handleQuickAction('facility-arrival')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedAction === 'facility-arrival'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-900">At Facility</span>
              </div>
            </button>
            
            <button
              onClick={() => handleQuickAction('delivery')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedAction === 'delivery'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-gray-900">Delivered</span>
              </div>
            </button>
            
            <button
              onClick={() => handleQuickAction('pod-upload')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedAction === 'pod-upload'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Camera className="w-4 h-4 text-amber-600" />
                </div>
                <span className="text-sm font-medium text-gray-900">Upload POD</span>
              </div>
            </button>
          </div>
        </div>

        {/* Additional Details */}
        {selectedAction && (
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Additional Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any additional details..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={3}
                />
              </div>
              
              {(selectedAction === 'pod-upload' || selectedAction === 'delivery') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Photo {selectedAction === 'pod-upload' ? '(Required)' : '(Optional)'}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoUpload}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {photo && (
                    <p className="text-sm text-green-600 mt-2">✓ Photo selected: {photo.name}</p>
                  )}
                </div>
              )}
            </div>
            
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || (selectedAction === 'pod-upload' && !photo)}
              className="w-full mt-6 bg-blue-900 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Update'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}