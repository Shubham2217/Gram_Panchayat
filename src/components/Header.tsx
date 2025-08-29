import {
  Facebook,
  Twitter,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card shadow-soft">
      <div className="container mx-auto px-4">
        {/* Main navigation */}
        <nav className="flex justify-between items-center py-4">
          <div>
            <h1 className="text-2xl font-bold text-primary">
              Gram Panchayat Phulera
            </h1>
            <p className="text-sm text-muted-foreground">ग्राम पंचायत फुलेरा</p>
          </div>

          <div className="hidden md:flex space-x-8">
            <a
              href="#about"
              className="transition-smooth hover:text-primary font-medium"
            >
              About
            </a>
            <a
              href="#gallery"
              className="transition-smooth hover:text-primary font-medium"
            >
              Gallery
            </a>
            <a
              href="#news"
              className="transition-smooth hover:text-primary font-medium"
            >
              News
            </a>
            <a
              href="#members"
              className="transition-smooth hover:text-primary font-medium"
            >
              Members
            </a>
            <a
              href="#contact"
              className="transition-smooth hover:text-primary font-medium"
            >
              Contact
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
