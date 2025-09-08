import { ExternalLink, Code, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PortfolioSection = () => {
  const projects = [
    {
      title: "Bakery Website",
      description: "A complete website solution for a local bakery featuring product showcase, online ordering system, and customer management. Built with modern web technologies focusing on user experience and mobile responsiveness.",
      status: "In Development",
      technologies: ["HTML", "CSS", "JavaScript", "MySQL"],
      features: ["Product Catalog", "Order Management", "Responsive Design", "Admin Panel"],
      timeline: "3 months",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=300&fit=crop&crop=center"
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-hero-text mb-4">
              My <span className="gradient-text">Portfolio</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing my current projects and development journey
            </p>
          </div>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden glass-card hover:shadow-xl transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto bg-gradient-to-br from-gradient-start/20 via-gradient-middle/20 to-gradient-end/20 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Code className="h-12 w-12 text-hero-accent" />
                      </div>
                      <div className="px-4">
                        <h3 className="text-xl font-semibold text-hero-text mb-2">Bakery Website</h3>
                        <p className="text-sm text-muted-foreground">Full Stack Development</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <CardHeader className="p-0 mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-2xl text-hero-text">{project.title}</CardTitle>
                        <Badge variant="secondary" className="bg-hero-accent/10 text-hero-accent border-hero-accent/20">
                          {project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-0 space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-hero-text mb-2 flex items-center gap-2">
                            <Code className="h-4 w-4" />
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="outline" className="border-hero-accent/30 text-hero-accent">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-hero-text mb-2">Key Features</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {project.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-hero-accent rounded-full"></div>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Timeline: {project.timeline}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <a href="https://github.com/Thinushanth/Web_Designing_Project" target="_">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-hero-accent text-hero-accent hover:bg-black hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        </a>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">More projects coming soon!</p>
            <div className="w-24 h-1 bg-gradient-to-r from-gradient-start to-gradient-end mx-auto rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;