import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Wifi, WifiOff, Clock, CreditCard } from "lucide-react";

interface ComplaintSelectionProps {
  onSelect: (type: string) => void;
  onBack: () => void;
}

export function ComplaintSelection({ onSelect, onBack }: ComplaintSelectionProps) {
  const complaintTypes = [
    {
      id: "no-connection",
      title: "No Internet Connection",
      description: "Complete loss of internet connectivity",
      icon: WifiOff,
      testId: "option-no-connection"
    },
    {
      id: "slow-speed",
      title: "Slow Internet Speed",
      description: "Internet is working but running very slowly",
      icon: Clock,
      testId: "option-slow-speed"
    },
    {
      id: "intermittent",
      title: "Intermittent Connection",
      description: "Internet keeps disconnecting and reconnecting",
      icon: Wifi,
      testId: "option-intermittent"
    },
    {
      id: "recharge-payment",
      title: "Recharge / Payment Related",
      description: "Issues with billing, recharge, or payment processing",
      icon: CreditCard,
      testId: "option-recharge-payment"
    }
  ];

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-semibold text-foreground">Submit Internet Complaint</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">What type of internet issue are you experiencing?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {complaintTypes.map((type) => (
            <Card 
              key={type.id}
              className="hover-elevate active-elevate-2 cursor-pointer transition-all"
              onClick={() => onSelect(type.id)}
              data-testid={type.testId}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <type.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-card-foreground mb-1">{type.title}</h3>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>Need immediate assistance? Call us at <strong>+91-9119977767</strong></p>
      </div>
    </div>
  );
}