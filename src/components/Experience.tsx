import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "MapUp AI",
    role: "Software Development Engineer",
    period: "April 2025 - Present",
    location: "Remote",
    color: "primary",
    achievements: [
      "Led frontend development for TollGuru's web platform, ensuring feature scalability and performance optimization",
      "Engineered an AI-powered customer support chatbot using agentic AI workflows in n8n, enabling autonomous resolution of 75% of customer queries",
      "Developed an MCP server integrated with n8n to automate Toll Wiki page updates, reducing manual effort from 1 week to just a few hours",
    ],
    tech: ["Next.js", "React", "TypeScript", "TailwindCSS", "n8n", "AI Workflows"],
  },
  {
    company: "CodeYourLuv",
    role: "Freelancer",
    period: "October 2024 - March 2025",
    location: "Remote",
    color: "secondary",
    achievements: [
      "Designed, developed, and deployed custom web-based greeting cards, completing 25+ orders across India",
      "Grew an Instagram audience to 1,000+ followers, reaching 30,000+ people through organic marketing",
      "Solved gifting challenges by providing a cost-effective, digital alternative to traditional shipping",
    ],
    tech: ["Next.js", "React", "TypeScript", "TailwindCSS", "HTML"],
  },
  {
    company: "Zenon Analytics Pvt. Ltd",
    role: "Software Engineer",
    period: "July 2023 - June 2024",
    location: "India",
    color: "accent",
    achievements: [
      "Directed the development of an assessment platform using microservice architecture with 500+ questions",
      "Engineered an HTML to PDF conversion system, improving document generation efficiency by 75%",
      "Optimized API response times by 86% and reduced MySQL query load times by 15%",
      "Implemented CI/CD pipelines with Jenkins, cutting deployment time by 40%",
    ],
    tech: ["Next.js", "Redux", "TypeScript", "Java", "Spring Boot", "MySQL", "AWS", "Jenkins"],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            The Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            Where I've been and what I've built along the way
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent opacity-30 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative mb-12 md:pl-20"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.2 + 0.3, duration: 0.4 }}
                className={`absolute left-[26px] top-6 w-4 h-4 rounded-full bg-${exp.color} shadow-glow-${exp.color} hidden md:block`}
                style={{
                  backgroundColor: `hsl(var(--${exp.color}))`,
                  boxShadow: `var(--glow-${exp.color})`,
                }}
              />

              <div className="bg-gradient-card border border-primary/20 rounded-2xl p-6 hover:shadow-glow-primary transition-all duration-300 group">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-${exp.color}/10`}>
                      <Briefcase className={`w-5 h-5 text-${exp.color}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{exp.company}</h3>
                      <p className="text-muted-foreground">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-4">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.2 + i * 0.1, duration: 0.6 }}
                      className="flex items-start gap-3"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full bg-${exp.color} mt-2 flex-shrink-0`} />
                      <span className="text-muted-foreground leading-relaxed">
                        {achievement}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.2 + 0.5 + i * 0.05, duration: 0.4 }}
                      className={`px-3 py-1 text-xs rounded-full bg-${exp.color}/10 text-${exp.color} border border-${exp.color}/20 hover:bg-${exp.color}/20 transition-colors duration-200`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
