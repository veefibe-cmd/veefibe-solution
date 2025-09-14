import { ComplaintForm } from '../ComplaintForm';

export default function ComplaintFormExample() {
  return (
    <ComplaintForm 
      onSubmit={(data) => console.log('Complaint submitted:', data)}
      onBack={() => console.log('Back clicked')}
    />
  );
}