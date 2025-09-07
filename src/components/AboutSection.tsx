import { GraduationCap, Code, Coffee } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 bg-surface-secondary/50">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Learn about my journey, education, and passion for technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-text-primary">
                Passionate About Creating Digital Solutions
              </h3>
              <p className="text-text-secondary leading-relaxed">
                I'm a dedicated Information Systems student at Sabaragamuwa University of Sri Lanka, 
                currently in my 2nd year pursuing a BSc Honors degree. My journey in technology 
                began with a curiosity about how websites work, which has evolved into a passion 
                for full stack development.
              </p>
              <p className="text-text-secondary leading-relaxed">
                I believe in creating user-friendly, efficient, and visually appealing web solutions. 
                Currently, I'm gaining practical experience by developing a complete website for a 
                local bakery, which has taught me valuable lessons about client communication and 
                project management.
              </p>
              <p className="text-text-secondary leading-relaxed">
                When I'm not coding, you'll find me exploring new design trends, learning about 
                emerging technologies, or working on personal projects that challenge my skills.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="minimal-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-primary/10 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-gradient-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">Education</h4>
                      <p className="text-sm text-text-secondary">
                        BSc Honors in Information Systems<br />
                        Sabaragamuwa University of Sri Lanka<br />
                        <span className="text-gradient-primary">2nd Year Student</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="minimal-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-secondary/10 rounded-lg">
                      <Code className="h-6 w-6 text-gradient-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">Current Project</h4>
                      <p className="text-sm text-text-secondary">
                        Developing a complete website for a local bakery<br />
                        <span className="text-gradient-secondary">Full Stack Development Experience</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="minimal-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-accent/10 rounded-lg">
                      <Coffee className="h-6 w-6 text-gradient-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">Interests</h4>
                      <p className="text-sm text-text-secondary">
                        Web Development, UI/UX Design, Video Editing<br />
                        <span className="text-gradient-accent">Always Learning Something New</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;