import { ContactUs } from '../ContactUs';

export default function ContactUsExample() {
  return (
    <ContactUs 
      onBack={() => console.log('Back clicked')}
    />
  );
}