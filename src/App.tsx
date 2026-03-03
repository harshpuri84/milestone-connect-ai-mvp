import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { DriverInterface } from './components/DriverInterface';
import { OperationsBoard } from './components/OperationsBoard';
import { CustomerTracking } from './components/CustomerTracking';
import { useShipments } from './hooks/useShipments';

function App() {
  const [currentRole, setCurrentRole] = useState<'driver' | 'operations' | 'customer'>('driver');
  const { shipments, milestones, addMilestone, updateMilestoneStatus, getShipmentByIds } = useShipments();

  const handleMilestoneUpdate = (payload: any) => {
    const milestone = addMilestone(payload);
    return milestone;
  };

  const renderCurrentView = () => {
    switch (currentRole) {
      case 'driver':
        return <DriverInterface onMilestoneUpdate={handleMilestoneUpdate} />;
      case 'operations':
        return (
          <OperationsBoard 
            milestones={milestones} 
            onMilestoneUpdate={updateMilestoneStatus}
          />
        );
      case 'customer':
        return <CustomerTracking shipments={shipments} milestones={milestones} />;
      default:
        return <DriverInterface onMilestoneUpdate={handleMilestoneUpdate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentRole={currentRole} onRoleChange={setCurrentRole} />
      {renderCurrentView()}
    </div>
  );
}

export default App;