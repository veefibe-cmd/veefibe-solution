import { ComplaintForm } from "@/components/ComplaintForm";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function InternetComplaint() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (data: any) => {
    // TODO: Remove mock functionality - integrate with backend API
    console.log("Complaint submitted:", data);
    
    toast({
      title: "Complaint Submitted Successfully",
      description: "We have received your complaint and will respond within 24 hours.",
    });
    
    // Redirect back to home after successful submission
    setTimeout(() => {
      setLocation("/");
    }, 2000);
  };

  return (
    <ComplaintForm 
      onSubmit={handleSubmit}
      onBack={() => setLocation("/")}
    />
  );
}