import { useState } from "react";
import { ComplaintSelection } from "@/components/ComplaintSelection";
import { ComplaintForm } from "@/components/ComplaintForm";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function InternetComplaint() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
  };

  const handleSubmit = async (data: any) => {
    // TODO: Remove mock functionality - integrate with backend API
    const complaintData = {
      ...data,
      complaintType: selectedType
    };
    console.log("Complaint submitted:", complaintData);
    
    toast({
      title: "Complaint Submitted Successfully",
      description: "We have received your complaint and will respond within 24 hours.",
    });
    
    // Redirect back to home after successful submission
    setTimeout(() => {
      setLocation("/");
    }, 2000);
  };

  const handleBack = () => {
    if (selectedType) {
      setSelectedType(null);
    } else {
      setLocation("/");
    }
  };

  if (!selectedType) {
    return (
      <ComplaintSelection 
        onSelect={handleTypeSelect}
        onBack={() => setLocation("/")}
      />
    );
  }

  return (
    <ComplaintForm 
      onSubmit={handleSubmit}
      onBack={handleBack}
    />
  );
}