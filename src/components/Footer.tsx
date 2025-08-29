import { Facebook, Twitter, Instagram, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Gram Panchayat Phulera</h3>
            <p className="text-lg mb-2">ग्राम पंचायत फुलेरा</p>
            <p className="text-primary-foreground/80">
              Committed to rural development, cleanliness, and digital
              empowerment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="transition-smooth hover:text-primary-light"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="transition-smooth hover:text-primary-light"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#news"
                  className="transition-smooth hover:text-primary-light"
                >
                  News
                </a>
              </li>
              <li>
                <a
                  href="#members"
                  className="transition-smooth hover:text-primary-light"
                >
                  Members
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-smooth hover:text-primary-light"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <p className="text-primary-foreground/80 mb-2">+91 9424857066</p>
            <p className="text-primary-foreground/80 mb-4">
              contact@Phulerapanchayat.in
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="transition-smooth hover:text-primary-light"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="transition-smooth hover:text-primary-light"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="transition-smooth hover:text-primary-light"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80 flex items-center justify-center">
            Made with <Heart className="h-4 w-4 mx-1 text-red-400" /> for the
            people of Phulera
          </p>
          <p className="text-sm text-primary-foreground/60 mt-2">
            © 2025 Gram Panchayat Phulera. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
