import { Card, CardContent } from "@/components/ui/card";
import panchayatBhawan from "@/assets/panchayat-bhawan.avif";
import waterTank from "@/assets/water-tank-inauguration.jpg";
import womenSHG from "@/assets/women-shg-program.jpg";
import cleanlinessDrive from "@/assets/cleanliness-drive.jpg";

const Gallery = () => {
  const galleryItems = [
    {
      image: panchayatBhawan,
      title: "Panchayat Bhawan",
      description: "Our modern Panchayat office building serving the community",
    },
    {
      image: waterTank,
      title: "Water Tank Inauguration",
      description:
        "New water tank inauguration ceremony with community participation",
    },
    {
      image: womenSHG,
      title: "Women SHG Program",
      description: "Empowering women through Self Help Group initiatives",
    },
    {
      image: cleanlinessDrive,
      title: "Cleanliness Drive",
      description: "Community-wide cleanliness campaign for a better Phulera",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Photo Gallery
          </h2>
          <p className="text-xl text-muted-foreground">
            Glimpses of our community initiatives and development projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {galleryItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden shadow-soft transition-smooth hover:shadow-medium hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover transition-smooth hover:scale-110"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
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

export default Gallery;
