import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Flag, Lightbulb } from "lucide-react";

const News = () => {
  const newsItems = [
    {
      icon: Flag,
      title: "Independence Day Celebration",
      description:
        "The Panchayat organized flag hoisting and cultural programs with active participation from villagers.",
      date: "15 Aug 2025",
      category: "Event",
    },
    {
      icon: Lightbulb,
      title: "Solar Street Lights Installed",
      description:
        "20 new solar street lights were installed across Phulera for safer streets at night.",
      date: "10 Aug 2025",
      category: "Infrastructure",
    },
  ];

  return (
    <section id="news" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Latest News & Updates
          </h2>
          <p className="text-xl text-muted-foreground">
            Stay informed about recent developments and activities in Phulera
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {newsItems.map((item, index) => (
            <Card
              key={index}
              className="shadow-soft transition-smooth hover:shadow-medium"
            >
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{item.category}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {item.date}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
