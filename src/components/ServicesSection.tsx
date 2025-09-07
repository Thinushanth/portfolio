import { Globe, Code2, Palette, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Design",
      description: "Creating visually appealing and user-friendly website designs that capture your brand's essence and engage your audience.",
      features: ["Responsive Design", "Modern UI/UX", "Brand Integration", "Mobile-First Approach"],
      color: "from-gradient-start to-gradient-middle"
    },
    {
      icon: Code2,
      title: "Web Development",
      description: "Building robust, scalable websites using modern technologies. From simple landing pages to complex web applications.",
      features: ["Frontend Development", "Database Integration", "Performance Optimization", "Cross-Browser Compatibility"],
      color: "from-gradient-middle to-gradient-end"
    },
    {
      icon: Palette,
      title: "Canva Editing",
      description: "Professional graphic design services using Canva for social media posts, marketing materials, and brand assets.",
      features: ["Social Media Graphics", "Brand Materials", "Marketing Content", "Custom Templates"],
      color: "from-gradient-end to-gradient-start"
    }
  ];

  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-hero-text mb-4">
              My <span className="gradient-text">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to bring your ideas to life
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="relative overflow-hidden glass-card hover:shadow-xl transition-all duration-300 group">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <CardHeader className="relative z-10 text-center pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-hero-text mb-2">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative z-10 space-y-6">
                  <p className="text-muted-foreground text-center leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-hero-text text-sm">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-hero-accent rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full border-hero-accent/30 text-hero-accent hover:bg-hero-accent hover:text-white group"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">
              Ready to start your project? Let's discuss your requirements and create something amazing together.
            </p>
            <Button 
              size="lg"
              className="bg-hero-accent hover:bg-hero-accent/90 text-white"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;