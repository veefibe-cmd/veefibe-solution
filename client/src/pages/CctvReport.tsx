import { CctvForm } from "@/components/CctvForm";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function CctvReport() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (data: any) => {
    // TODO: Remove mock functionality - integrate with backend API
    console.log("CCTV report submitted:", data);
    
    toast({
      title: "CCTV Report Submitted Successfully",
      description: "We have received your report and will investigate promptly.",
    });
    
    // Redirect back to home after successful submission
    setTimeout(() => {
      setLocation("/");
    }, 2000);
  };

  return (
    <CctvForm 
      onSubmit={handleSubmit}
      onBack={() => setLocation("/")}
    />
  );
}