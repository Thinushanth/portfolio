import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "My Projects", href: "#portfolio" },
    { name: "About Me", href: "#about" },
    { name: "Contact me", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-primary/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center py-6">
          <div className="text-xl font-bold text-text-primary">
            it's me
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              <div key={item.name} className="text-right">
                <a
                  href={item.href}
                  className="text-text-primary hover:text-gradient-primary transition-colors duration-300 font-medium"
                >
                  {item.name}
                </a>
                <div className="text-xs text-text-secondary mt-1">
                  {item.name === "My Projects" && "See all of nice project I have done."}
                  {item.name === "About Me" && "Learn about my self what I do"}
                  {item.name === "Contact me" && "thinushanth@email.com"}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden pb-6">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-text-primary hover:text-gradient-primary transition-colors duration-300 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
