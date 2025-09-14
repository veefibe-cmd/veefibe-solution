import { CctvForm } from '../CctvForm';

export default function CctvFormExample() {
  return (
    <CctvForm 
      onSubmit={(data) => console.log('CCTV report submitted:', data)}
      onBack={() => console.log('Back clicked')}
    />
  );
}