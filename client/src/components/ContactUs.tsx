import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, ArrowLeft } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface ContactUsProps {
  onBack: () => void;
}

const contactInfo = {
  phone: "+91-9119977767",
  email: "info@veefibe.in",
  address: "Narghat, Mirzapur",
  whatsapp: [
    { number: "9119977767", label: "Technical Support" },
    { number: "7571989909", label: "Customer Service" },
    { number: "8382977767", label: "Installation Queries" },
  ],
};

export function ContactUs({ onBack }: ContactUsProps) {
  const handlePhoneCall = (phoneNumber: string) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleEmail = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  const handleWhatsApp = (phoneNumber: string) => {
    window.open(`https://wa.me/${phoneNumber}`, '_blank');
  };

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
        <h1 className="text-2xl font-semibold text-foreground">Contact Us</h1>
      </div>

      <div className="space-y-4">
        {/* Phone Contact */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <Phone className="h-5 w-5 text-primary" />
              <span>Phone Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handlePhoneCall(contactInfo.phone)}
              data-testid="button-call-phone"
            >
              <Phone className="h-4 w-4 mr-2" />
              {contactInfo.phone}
            </Button>
          </CardContent>
        </Card>

        {/* Email Contact */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <Mail className="h-5 w-5 text-primary" />
              <span>Email Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleEmail(contactInfo.email)}
              data-testid="button-send-email"
            >
              <Mail className="h-4 w-4 mr-2" />
              {contactInfo.email}
            </Button>
          </CardContent>
        </Card>

        {/* WhatsApp Contacts */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <SiWhatsapp className="h-5 w-5 text-green-600" />
              <span>WhatsApp Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {contactInfo.whatsapp.map((contact, index) => (
              <Button 
                key={contact.number}
                variant="outline" 
                className="w-full justify-between"
                onClick={() => handleWhatsApp(contact.number)}
                data-testid={`button-whatsapp-${index}`}
              >
                <div className="flex items-center space-x-2">
                  <SiWhatsapp className="h-4 w-4 text-green-600" />
                  <span>{contact.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">{contact.number}</span>
                  <MessageCircle className="h-4 w-4" />
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Address */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-sm text-muted-foreground">
              <p className="font-medium mb-2">Our Location</p>
              <p>{contactInfo.address}</p>
            </div>
          </CardContent>
        </Card>

        {/* Support Hours */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-sm text-muted-foreground">
              <p className="font-medium mb-1">Support Hours</p>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}