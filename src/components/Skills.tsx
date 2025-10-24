import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Cloud, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    color: "primary",
    skills: [
      { name: "React.js", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Advanced" },
      { name: "JavaScript", level: "Expert" },
      { name: "TailwindCSS", level: "Advanced" },
      { name: "Material-UI", level: "Advanced" },
      { name: "HTML/CSS", level: "Expert" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "secondary",
    skills: [
      { name: "Java", level: "Advanced" },
      { name: "Spring Boot", level: "Advanced" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Express", level: "Intermediate" },
      { name: "REST APIs", level: "Expert" },
      { name: "MySQL", level: "Advanced" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "accent",
    skills: [
      { name: "AWS", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
      { name: "Jenkins", level: "Intermediate" },
      { name: "CI/CD", level: "Advanced" },
    ],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    color: "primary",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "Redux", level: "Advanced" },
      { name: "Firebase", level: "Intermediate" },
      { name: "n8n Workflows", level: "Advanced" },
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Tech Arsenal
          </h2>
          <p className="text-muted-foreground text-lg">
            The tools and technologies I wield to build amazing things
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                className="bg-gradient-card border border-primary/20 rounded-2xl p-6 hover:shadow-glow-primary transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-${category.color}/10`}>
                    <IconComponent className={`w-6 h-6 text-${category.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className={`text-xs text-${category.color} font-semibold`}>
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { 
                            width: skill.level === "Expert" ? "100%" : 
                                   skill.level === "Advanced" ? "85%" : "70%" 
                          } : {}}
                          transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.2, duration: 0.8 }}
                          className={`h-full bg-gradient-to-r from-${category.color} to-${category.color}/60 rounded-full`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fun stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center p-6 bg-gradient-card rounded-xl border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Questions Built</div>
          </div>
          <div className="text-center p-6 bg-gradient-card rounded-xl border border-secondary/20">
            <div className="text-3xl font-bold text-secondary mb-2">86%</div>
            <div className="text-sm text-muted-foreground">API Optimization</div>
          </div>
          <div className="text-center p-6 bg-gradient-card rounded-xl border border-accent/20">
            <div className="text-3xl font-bold text-accent mb-2">75%</div>
            <div className="text-sm text-muted-foreground">Efficiency Boost</div>
          </div>
          <div className="text-center p-6 bg-gradient-card rounded-xl border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-sm text-muted-foreground">Projects Delivered</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
