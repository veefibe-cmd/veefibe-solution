import { DashboardCard } from "@/components/DashboardCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { Wifi, Camera, Plus, Phone, Shield, Home as HomeIcon, Users, Award } from "lucide-react";
import logoUrl from "@assets/Vee_Logo-removebg-preview_1757835874083.png";

export default function Home() {
  const [, setLocation] = useLocation();

  const dashboardItems = [
    {
      title: "Submit Internet Complaint",
      description: "Report connectivity or service issues",
      icon: Wifi,
      path: "/complaint",
      testId: "card-internet-complaint",
    },
    {
      title: "Report CCTV Issue", 
      description: "Report problems with CCTV systems",
      icon: Camera,
      path: "/cctv-report",
      testId: "card-cctv-report",
    },
    {
      title: "Book New Installation",
      description: "Schedule installation for new services",
      icon: Plus,
      path: "/booking",
      testId: "card-new-installation",
    },
    {
      title: "Contact Us",
      description: "Get in touch with our support team",
      icon: Phone,
      path: "/contact",
      testId: "card-contact-us",
    },
  ];

  const services = [
    {
      icon: Wifi,
      title: "IT & Broadband Solutions",
      description: "Optical fiber networks, broadband infrastructure, and IT consulting"
    },
    {
      icon: Shield,
      title: "CCTV & Security Systems", 
      description: "Professional CCTV installation, IP surveillance, and video management"
    },
    {
      icon: HomeIcon,
      title: "Home & Office Automation",
      description: "Smart home solutions, building management, and access control"
    },
    {
      icon: Users,
      title: "Intercom Systems",
      description: "Video door phones, building intercom, and IP-based communication"
    }
  ];

  const securityPartners = ["CP Plus", "Dahua Technology", "Hikvision", "Honeywell", "Fortune Group"];
  const networkPartners = ["Railwire", "Jio", "Airtel"];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Hero Section */}
      <section className="text-center py-12 px-4">
        <div className="mb-6">
          <img 
            src={logoUrl} 
            alt="Veefibe Solutions - BroadBand, Security, Surveillance" 
            className="h-32 w-auto mx-auto mb-6"
          />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Veefibe Solutions
        </h1>
        <p className="text-xl text-muted-foreground mb-2">
          BroadBand, Security, Surveillance
        </p>
        <p className="text-lg text-muted-foreground mb-6">
          Your Trusted Technology Partner Since 2014
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <Badge variant="secondary">11+ Years Experience</Badge>
          <Badge variant="secondary">Mirzapur, UP</Badge>
          <Badge variant="secondary">Authorized Partners</Badge>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-primary" />
                <span>Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To provide cutting-edge technology solutions that enhance security, connectivity, and automation for businesses, educational institutions, and residential properties while maintaining the highest standards of quality and customer satisfaction.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Our Vision</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To be the most trusted technology solutions provider in the region, empowering our clients with innovative and reliable IT infrastructure that drives growth and ensures security.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-4">
        <h2 className="text-2xl font-semibold text-center mb-6">How can we help you today?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dashboardItems.map((item) => (
            <DashboardCard
              key={item.path}
              title={item.title}
              description={item.description}
              icon={item.icon}
              onClick={() => setLocation(item.path)}
              testId={item.testId}
            />
          ))}
        </div>
      </section>

      {/* Core Services */}
      <section className="px-4">
        <h2 className="text-2xl font-semibold text-center mb-6">Our Core Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-card-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Authorized Partners */}
      <section className="px-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Authorized Partnerships</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground mb-6">
              We are proud partners with leading global brands in security and telecommunications
            </p>
            
            {/* Network Partners */}
            <div className="mb-6">
              <h4 className="text-center font-medium mb-3 text-foreground">Network Partners</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {networkPartners.map((partner, index) => (
                  <Badge key={`network-${index}`} variant="default" data-testid={`partner-network-${partner.toLowerCase()}`}>
                    {partner}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Security Partners */}
            <div>
              <h4 className="text-center font-medium mb-3 text-foreground">Security & Technology Partners</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {securityPartners.map((partner, index) => (
                  <Badge key={`security-${index}`} variant="outline" data-testid={`partner-security-${partner.toLowerCase().replace(/\s+/g, '-')}`}>
                    {partner}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Why Choose Us */}
      <section className="px-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Why Choose Veefibe Solutions?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-medium mb-2">Experience & Expertise</h4>
                <p className="text-sm text-muted-foreground">11+ years in technology solutions with proven track record</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Authorized Partnerships</h4>
                <p className="text-sm text-muted-foreground">Direct partnerships with leading global brands</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Local Presence</h4>
                <p className="text-sm text-muted-foreground">Based in Mirzapur with regional expertise</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact Section */}
      <section className="px-4 pb-8">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">
            Need immediate assistance? Call us at{" "}
            <a 
              href="tel:+919119977767" 
              className="text-primary hover:underline font-medium"
              data-testid="link-quick-call"
            >
              +91-9119977767
            </a>
          </p>
          <p className="text-sm text-muted-foreground">
            Email: <a href="mailto:info@veefibe.in" className="text-primary hover:underline">info@veefibe.in</a> | 
            Location: Narghat, Mirzapur
          </p>
        </div>
      </section>
    </div>
  );
}