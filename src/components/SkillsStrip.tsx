import { Code, Palette, Globe, Smartphone, Database, Video } from "lucide-react";

const SkillsStrip = () => {
  const skills = [
    { icon: Code, name: "WEB DESIGN" },
    { icon: Smartphone, name: "APP DESIGN" },
    { icon: Database, name: "DEVELOPMENT" },
    { icon: Globe, name: "WEB FLOW" },
    { icon: Palette, name: "BRANDING" },
    { icon: Video, name: "VIDEO EDITING" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-text-primary text-white py-4">
      <div className="container mx-auto">
        <div className="flex justify-center items-center">
          <div className="flex items-center space-x-12 overflow-x-auto">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center gap-3 text-sm font-medium whitespace-nowrap">
                <skill.icon className="h-4 w-4" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsStrip;