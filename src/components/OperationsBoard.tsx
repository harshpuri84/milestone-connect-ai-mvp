import React, { useState } from 'react';
import { Filter, AlertTriangle, CheckCircle, X, Eye } from 'lucide-react';
import { Milestone } from '../types';

interface OperationsBoardProps {
  milestones: Milestone[];
  onMilestoneUpdate: (milestoneId: string, status: Milestone['status']) => void;
}

export function OperationsBoard({ milestones, onMilestoneUpdate }: OperationsBoardProps) {
  const [filter, setFilter] = useState<'all' | 'pending-review' | 'auto-posted' | 'exceptions'>('all');
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);

  const filteredMilestones = milestones.filter(milestone => {
    switch (filter) {
      case 'pending-review':
        return milestone.status === 'pending-review';
      case 'auto-posted':
        return milestone.status === 'auto-posted';
      case 'exceptions':
        return milestone.status === 'rejected';
      default:
        return true;
    }
  });

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'text-green-600 bg-green-100';
    if (confidence >= 70) return 'text-amber-600 bg-amber-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusBadge = (status: Milestone['status']) => {
    switch (status) {
      case 'pending-review':
        return <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">Pending Review</span>;
      case 'auto-posted':
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Auto-Posted</span>;
      case 'approved':
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">Approved</span>;
      case 'rejected':
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">Rejected</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">Operations Dashboard</h1>
          
          {/* Filters */}
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex space-x-2">
              {[
                { key: 'all', label: 'All Updates' },
                { key: 'pending-review', label: 'Pending Review' },
                { key: 'auto-posted', label: 'Auto-Posted' },
                { key: 'exceptions', label: 'Exceptions' }
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === key
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Total Updates</p>
                <p className="text-2xl font-semibold text-gray-900">{milestones.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-semibold text-amber-600">
                  {milestones.filter(m => m.status === 'pending-review').length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Auto-Posted</p>
                <p className="text-2xl font-semibold text-green-600">
                  {milestones.filter(m => m.status === 'auto-posted').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Avg Confidence</p>
                <p className="text-2xl font-semibold text-blue-600">
                  {Math.round(milestones.reduce((acc, m) => acc + m.aiConfidence, 0) / milestones.length || 0)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shipment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Update Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Confidence
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMilestones.map((milestone) => (
                  <tr
                    key={milestone.id}
                    className={`hover:bg-gray-50 ${
                      milestone.status === 'pending-review' ? 'bg-amber-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{milestone.shipmentId}</div>
                        <div className="text-sm text-gray-500">{milestone.driverName}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 capitalize">
                        {milestone.type.replace('-', ' ')}
                      </div>
                      <div className="text-sm text-gray-500">{milestone.location}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(milestone.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(milestone.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConfidenceColor(milestone.aiConfidence)}`}>
                        {milestone.aiConfidence}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedMilestone(milestone)}
                          className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View</span>
                        </button>
                        {milestone.status === 'pending-review' && (
                          <>
                            <button
                              onClick={() => onMilestoneUpdate(milestone.id, 'approved')}
                              className="text-green-600 hover:text-green-900 flex items-center space-x-1"
                            >
                              <CheckCircle className="w-4 h-4" />
                              <span>Approve</span>
                            </button>
                            <button
                              onClick={() => onMilestoneUpdate(milestone.id, 'rejected')}
                              className="text-red-600 hover:text-red-900 flex items-center space-x-1"
                            >
                              <X className="w-4 h-4" />
                              <span>Reject</span>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {selectedMilestone && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Milestone Review</h3>
                <button
                  onClick={() => setSelectedMilestone(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Shipment ID</p>
                    <p className="text-gray-900">{selectedMilestone.shipmentId}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Update Type</p>
                    <p className="text-gray-900 capitalize">{selectedMilestone.type.replace('-', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Driver</p>
                    <p className="text-gray-900">{selectedMilestone.driverName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">AI Confidence</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConfidenceColor(selectedMilestone.aiConfidence)}`}>
                      {selectedMilestone.aiConfidence}%
                    </span>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2">AI Parsed Message</p>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedMilestone.message}</p>
                </div>
                
                {selectedMilestone.originalMessage && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Original Driver Message</p>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedMilestone.originalMessage}</p>
                  </div>
                )}
                
                {selectedMilestone.photo && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Uploaded Photo</p>
                    <img
                      src={selectedMilestone.photo}
                      alt="POD"
                      className="w-full h-48 object-cover rounded-lg border"
                    />
                  </div>
                )}
                
                {selectedMilestone.status === 'pending-review' && (
                  <div className="flex space-x-3 pt-4">
                    <button
                      onClick={() => {
                        onMilestoneUpdate(selectedMilestone.id, 'approved');
                        setSelectedMilestone(null);
                      }}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Approve & Post
                    </button>
                    <button
                      onClick={() => {
                        onMilestoneUpdate(selectedMilestone.id, 'rejected');
                        setSelectedMilestone(null);
                      }}
                      className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}