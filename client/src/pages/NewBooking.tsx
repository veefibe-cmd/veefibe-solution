import { BookingForm } from "@/components/BookingForm";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function NewBooking() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (data: any) => {
    // TODO: Remove mock functionality - integrate with backend API
    console.log("Booking submitted:", data);
    
    toast({
      title: "Booking Request Submitted Successfully",
      description: "We will contact you within 1 business day to confirm your installation appointment.",
    });
    
    // Redirect back to home after successful submission
    setTimeout(() => {
      setLocation("/");
    }, 2000);
  };

  return (
    <BookingForm 
      onSubmit={handleSubmit}
      onBack={() => setLocation("/")}
    />
  );
}