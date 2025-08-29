import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Users, User } from "lucide-react";

const Members = () => {
  const members = [
    {
      name: "Harsh Sharma",
      position: "Sarpanch",
      icon: Crown,
      variant: "default" as const,
    },
    {
      name: "Ruhi Tiwari",
      position: "Up-Sarpanch",
      icon: Users,
      variant: "secondary" as const,
    },
    {
      name: "Raj Thakur",
      position: "Ward Member (Ward 1)",
      icon: User,
      variant: "outline" as const,
    },
    {
      name: "Kumkum Patidar",
      position: "Ward Member (Ward 2)",
      icon: User,
      variant: "outline" as const,
    },
    {
      name: "Shubham Yadav",
      position: "Ward Member (Ward 3)",
      icon: User,
      variant: "outline" as const,
    },
  ];

  return (
    <section id="members" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Panchayat Members
          </h2>
          <p className="text-xl text-muted-foreground">
            Meet our dedicated representatives working for the development of
            Phulera
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {members.map((member, index) => (
            <Card
              key={index}
              className="shadow-soft transition-smooth hover:shadow-medium hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <member.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <Badge variant={member.variant} className="text-sm">
                  {member.position}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Members;
