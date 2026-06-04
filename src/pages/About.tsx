import { Award, Target, Palette } from "lucide-react";
// Assuming you are importing a placeholder image since the actual path 'pidil.jpg' 
// depends on your project's file structure (e.g., from /public or /src/assets)
// You may need to adjust this line based on where pidil.jpg is saved.
// For a Vite/CRA project with the image in src/assets:
// import profileImage from '../assets/pidil.jpg'; 
// For this example, we'll keep the string 'pidil.jpg' and assume it's in the public folder.

const About = () => {
  const tools = [
    { name: "Adobe Photoshop", level: 95 },
    { name: "Adobe Illustrator", level: 90 },
    { name: "Figma", level: 88 },
    { name: "CorelDRAW", level: 85 },
    { name: "Canva", level: 92 },
  ];

  const achievements = [
    { icon: Award, label: "2+ Years Experience" },
    { icon: Target, label: "350+ Projects Completed" },
    { icon: Palette, label: "Creative Excellence" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="font-poppins text-5xl md:text-6xl font-black mb-6 tracking-tight text-foreground">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="font-opensans text-lg text-muted-foreground max-w-xl mx-auto">
            Get to know the person behind the designs and the tools that power the creativity.
          </p>
          <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mt-6" />
        </div>

        {/* Profile Section */}
        <div className="max-w-4xl mx-auto mb-20 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="card-glass rounded-3xl p-8 md:p-12 border border-border/40 shadow-elevation">
            <div className="flex flex-col md:flex-row gap-10 items-center mb-12">
              <div className="w-48 h-48 rounded-2xl bg-gradient-accent p-1 shadow-md shrink-0">
                <div className="w-full h-full rounded-2xl overflow-hidden bg-card">
                  <img 
                    src="pidil.jpg" 
                    alt="Vigneshwar B" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              </div>

              <div className="space-y-6 text-center md:text-left flex-1">
                <h2 className="font-poppins text-3xl font-bold tracking-tight text-foreground">
                  My Story
                </h2>
                <p className="font-opensans text-base text-muted-foreground leading-relaxed">
                  I am a passionate graphic designer with a deep love for visual
                  storytelling. My journey began with a fascination for colors and
                  shapes, which evolved into a professional career dedicated to
                  creating meaningful design experiences. Through my education and
                  countless hours of practice, I've honed my skills to deliver
                  designs that not only look beautiful but also communicate
                  effectively.
                </p>
                <p className="font-opensans text-base text-muted-foreground leading-relaxed">
                  My design philosophy is simple:{" "}
                  <span className="text-primary font-semibold italic">
                    "Every design is a dialogue between imagination and purpose."
                  </span>{" "}
                  I believe that great design should solve problems while
                  captivating the audience. Whether it's a logo that becomes the
                  face of a brand or a flyer that stops people in their tracks.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-border/40">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border/40 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <achievement.icon className="w-6 h-6" /> 
                  </div>
                  <p className="font-poppins text-sm font-semibold text-foreground text-center">
                    {achievement.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-poppins text-3xl font-black text-center mb-10 text-foreground">
            Tools I Work With
          </h2>

          <div className="card-glass rounded-3xl p-8 md:p-12 border border-border/40 shadow-elevation">
            <div className="space-y-6">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="space-y-2.5 animate-slide-in-left"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-poppins text-base font-bold text-foreground">
                      {tool.name}
                    </h3>
                    <span className="font-opensans text-sm font-bold text-primary">
                      {tool.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-accent rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${tool.level}%`,
                        animation: "slideInLeft 1.2s ease-out forwards", 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;