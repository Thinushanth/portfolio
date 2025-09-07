import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/thinushanth",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/thinushanth",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      href: "mailto:thinushanth@email.com",
      label: "Email"
    }
  ];

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold gradient-text">
                Thinushanth Chandarabalan
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Aspiring Full Stack Developer passionate about creating innovative web solutions. 
                Currently studying Information Systems at Sabaragamuwa University.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-hero-text">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-muted-foreground hover:text-hero-accent transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-hero-text">Get In Touch</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>📧 thinushanth@email.com</p>
                <p>📱 +94 77 123 4567</p>
                <p>📍 Sabaragamuwa, Sri Lanka</p>
              </div>
              <div className="flex gap-3 pt-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:text-hero-accent hover:bg-hero-accent/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-muted-foreground text-sm flex items-center gap-1">
                © {currentYear} Made with <Heart className="h-4 w-4 text-red-500" /> by Thinushanth Chandarabalan
              </p>
              <p className="text-muted-foreground text-sm">
                Built with React, TypeScript & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;