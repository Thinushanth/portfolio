import { useState, useEffect } from "react";
import { Code, Database, Paintbrush, Video } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const SkillsSection = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      color: "from-gradient-start to-gradient-middle",
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 75 }
      ]
    },
    {
      icon: Database,
      title: "Backend & Database",
      color: "from-gradient-middle to-gradient-end",
      skills: [
        { name: "MySQL", level: 70 },
        { name: "Java", level: 65 },
        { name: "C Programming", level: 70 }
      ]
    },
    {
      icon: Paintbrush,
      title: "Design & Creative",
      color: "from-gradient-end to-gradient-start",
      skills: [
        { name: "Canva Design", level: 85 },
        { name: "UI/UX Principles", level: 75 },
        { name: "Video Editing", level: 60 }
      ]
    }
  ];

  const techStack = [
    "HTML5", "CSS3", "JavaScript", "Java", "C", "MySQL", "Canva", "Git", "Responsive Design"
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-hero-text mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical abilities and creative skills
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card key={index} className="glass-card hover:shadow-xl transition-all duration-300">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-hero-text">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-hero-text">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress 
                        value={animated ? skill.level : 0} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-hero-text mb-8">Technologies I Work With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="px-4 py-2 bg-white rounded-full border border-hero-accent/20 text-hero-accent hover:bg-hero-accent hover:text-white transition-all duration-300 cursor-default"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Card className="glass-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-hero-text mb-4">Currently Learning</h3>
                <p className="text-muted-foreground mb-4">
                  I'm constantly expanding my skillset and staying up-to-date with the latest technologies:
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <span className="px-3 py-1 bg-hero-accent/10 text-hero-accent rounded-full text-sm">React</span>
                  <span className="px-3 py-1 bg-hero-accent/10 text-hero-accent rounded-full text-sm">Node.js</span>
                  <span className="px-3 py-1 bg-hero-accent/10 text-hero-accent rounded-full text-sm">Advanced JavaScript</span>
                  <span className="px-3 py-1 bg-hero-accent/10 text-hero-accent rounded-full text-sm">Database Design</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;