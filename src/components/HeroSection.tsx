import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePicture from "@/assets/profile-picture.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 relative">
            {/* Floating gradient orb - subtle like reference */}
            <div className="absolute -top-20 -left-20 w-40 h-40 gradient-orb rounded-full opacity-10 animate-float"></div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-text-secondary tracking-wide uppercase">
                it's me
              </p>
              <div className="text-lg text-text-secondary flex items-center gap-2">
                <span className="text-2xl">👋</span>
                Hello! I'm Thinushanth
              </div>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-text-primary leading-none">
                Thinushanth
                <br />
                <span className="gradient-text">Chandarabalan</span>
              </h1>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-text-primary rounded-full flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
                <span className="text-lg font-medium text-text-primary">Aspiring Full Stack Developer</span>
              </div>
            </div>

            <div className="space-y-4 max-w-md">
              <p className="text-text-secondary leading-relaxed">
                Hello! I'm Thinushanth. I'm a <strong>Information Systems student, aspiring full stack developer,</strong> 
                passionate about creating innovative web solutions and learning new technologies.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-1 h-1 bg-gradient-primary rounded-full"></div>
                <span>Creative problem solving approach</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-1 h-1 bg-gradient-primary rounded-full"></div>
                <span>Continuous learning mindset</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-1 h-1 bg-gradient-primary rounded-full"></div>
                <span>User-focused development</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                size="lg"
                className="bg-text-primary hover:bg-text-primary/90 text-white rounded-full px-8"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Talk
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-6 border-text-primary/20 text-text-primary hover:bg-text-primary hover:text-white"
              >
                Download CV
                <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Picture */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Gradient background blob - subtle like reference */}
              <div className="absolute top-10 right-10 w-80 h-80 gradient-orb rounded-full opacity-20 blur-3xl"></div>
              
              <div className="relative w-96 h-96 rounded-3xl overflow-hidden bg-surface-primary border border-border shadow-lg">
                <img
                  src="https://i.postimg.cc/0QFQrg1d/Thinushanth-Portfolio-2.jpg"
                  alt="Thinushanth Chandarabalan"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Hello bubble - matching reference style */}
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-text-primary rounded-full flex items-center justify-center text-white font-medium shadow-lg">
                Hello
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
