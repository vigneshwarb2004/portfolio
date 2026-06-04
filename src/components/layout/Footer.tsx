import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/vk_solution_0731/", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/vigneshwar-b-0a5287250/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:vigneshwarb2004@gmail.com", label: "Email" },
    { icon: Phone, href: "tel:+918248867932", label: "Phone" },
  ];

  return (
    <footer className="bg-card border-t border-border/50 mt-20 transition-all duration-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="font-poppins text-2xl font-bold gradient-text">
              VIGNESHWAR B
            </h3>
            <p className="text-muted-foreground font-opensans text-sm leading-relaxed max-w-sm">
              Transforming ideas into powerful visuals that inspire emotion and elevate brands.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-poppins text-base font-semibold text-foreground tracking-wide">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/"
                className="text-muted-foreground hover:text-primary transition-colors font-opensans text-sm w-fit"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-muted-foreground hover:text-primary transition-colors font-opensans text-sm w-fit"
              >
                About
              </Link>
              <Link
                to="/portfolio"
                className="text-muted-foreground hover:text-primary transition-colors font-opensans text-sm w-fit"
              >
                Portfolio
              </Link>
              <Link
                to="/contact"
                className="text-muted-foreground hover:text-primary transition-colors font-opensans text-sm w-fit"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-poppins text-base font-semibold text-foreground tracking-wide">
              Connect With Me
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-background border border-border/60 flex items-center justify-center hover:border-primary hover:text-primary hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1 text-muted-foreground"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 text-center">
          <p className="text-muted-foreground font-opensans text-sm">
            © {currentYear} Vigneshwar B. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
