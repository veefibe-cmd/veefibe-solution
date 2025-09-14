import { DashboardCard } from '../DashboardCard';
import { Wifi } from 'lucide-react';

export default function DashboardCardExample() {
  return (
    <div className="p-4">
      <DashboardCard 
        title="Internet Complaint"
        description="Report connectivity or service issues"
        icon={Wifi}
        onClick={() => console.log('Internet complaint clicked')}
        testId="card-internet-complaint"
      />
    </div>
  );
}