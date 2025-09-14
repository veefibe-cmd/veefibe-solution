import { DashboardCard } from "@/components/DashboardCard";
import { useLocation } from "wouter";
import { Wifi, Camera, Plus, Phone } from "lucide-react";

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

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Welcome to Veefibe Solutions</h1>
        <p className="text-muted-foreground">How can we help you today?</p>
      </div>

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

      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground">
          Need immediate assistance? Call us at{" "}
          <a 
            href="tel:123-456-7890" 
            className="text-primary hover:underline"
            data-testid="link-quick-call"
          >
            123-456-7890
          </a>
        </p>
      </div>
    </div>
  );
}