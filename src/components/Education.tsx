import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Trophy } from "lucide-react";

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Education & Achievements
          </h2>
          <p className="text-muted-foreground text-lg">
            Where it all began and the milestones along the way
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-gradient-card border border-primary/20 rounded-2xl p-8 hover:shadow-glow-primary transition-all duration-300"
          >
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-secondary flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Jamia Millia Islamia University</h3>
                    <p className="text-muted-foreground">Computer Science Engineering</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary mb-1">9.26</div>
                    <p className="text-sm text-muted-foreground">CGPA</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>📍 Delhi, India</span>
                  <span>•</span>
                  <span>🎓 Graduated August 2019</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-accent" />
              Certifications & Achievements
            </h3>

            <div className="bg-gradient-card border border-accent/20 rounded-xl p-6 hover:shadow-glow-primary transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10 flex-shrink-0">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">C++ Master Course</h4>
                  <p className="text-muted-foreground text-sm">
                    Launchpad Certification from Coding Blocks
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-card border border-secondary/20 rounded-xl p-6 hover:shadow-glow-secondary transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/10 flex-shrink-0">
                  <Trophy className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold mb-1">CodeChef Starters 33</h4>
                      <p className="text-muted-foreground text-sm">
                        Competitive Programming Competition
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-secondary">#143</div>
                      <p className="text-xs text-muted-foreground">out of 18,000+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fun fact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-6 text-center"
          >
            <p className="text-muted-foreground italic">
              "Excellence is not a skill, it's an attitude. That 9.26 CGPA? Just the beginning of the story." 🚀
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
