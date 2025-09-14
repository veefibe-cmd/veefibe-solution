import { ContactUs } from "@/components/ContactUs";
import { useLocation } from "wouter";

export default function Contact() {
  const [, setLocation] = useLocation();

  return (
    <ContactUs 
      onBack={() => setLocation("/")}
    />
  );
}