import { Users, Heart, BookOpen, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Users,
      title: "Community Focus",
      description: "Serving around 2,500 residents with dedication",
    },
    {
      icon: Heart,
      title: "Health Programs",
      description: "Comprehensive healthcare initiatives for all",
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Promoting literacy and learning opportunities",
    },
    {
      icon: Zap,
      title: "Digital Empowerment",
      description: "Embracing technology for better governance",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            About Phulera
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Phulera Gram Panchayat is committed to rural development,
            cleanliness, and digital empowerment. Serving around 2,500
            residents, the Panchayat focuses on education, health, and women
            empowerment programs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="shadow-soft transition-smooth hover:shadow-medium hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
