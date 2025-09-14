import { ComplaintSelection } from '../ComplaintSelection';

export default function ComplaintSelectionExample() {
  return (
    <ComplaintSelection 
      onSelect={(type) => console.log('Selected complaint type:', type)}
      onBack={() => console.log('Back clicked')}
    />
  );
}