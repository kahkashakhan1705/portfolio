import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Zap } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent"
          >
            The Story So Far...
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6 text-lg text-muted-foreground"
          >
            <p className="leading-relaxed">
              Hey there! 👋 I'm Kahkasha, a <span className="text-foreground font-semibold">Software Engineer</span> who's
              spent the last 2+ years turning complex problems into elegant solutions. My journey? It's been
              a wild ride through the world of <span className="text-primary">React</span>, <span className="text-secondary">Next.js</span>, 
              and everything in between.
            </p>

            <p className="leading-relaxed">
              Currently, I'm at <span className="text-accent font-semibold">MapUp AI</span>, where I lead frontend 
              development for TollGuru's web platform. But here's the fun part: I also built an AI-powered customer 
              support chatbot that autonomously handles <span className="text-accent font-bold">75% of queries</span>. 
              Yep, I taught a bot to do customer service better than most humans! 🤖
            </p>

            <p className="leading-relaxed">
              Before that, I freelanced with <span className="text-primary font-semibold">CodeYourLuv</span>, creating 
              custom web-based greeting cards. I turned digital love letters into a business, reaching 
              <span className="text-secondary font-bold"> 30,000+ people</span> and solving the age-old problem of 
              "how do I send something special without waiting for shipping?" 💌
            </p>

            <p className="leading-relaxed">
              My time at <span className="text-primary font-semibold">Zenon Analytics</span> was all about speed and 
              efficiency—I optimized APIs to run <span className="text-primary font-bold">86% faster</span> and built 
              an assessment platform with 500+ questions. I also engineered an HTML-to-PDF system that's 
              <span className="text-secondary font-bold"> 75% more efficient</span>. Because who doesn't love a good 
              performance boost? ⚡
            </p>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            <div className="bg-gradient-card p-6 rounded-2xl border border-primary/20 hover:shadow-glow-primary transition-all duration-300">
              <Code2 className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Full-Stack Mastery</h3>
              <p className="text-sm text-muted-foreground">
                From React frontends to Spring Boot backends, I build complete solutions.
              </p>
            </div>

            <div className="bg-gradient-card p-6 rounded-2xl border border-secondary/20 hover:shadow-glow-secondary transition-all duration-300">
              <Rocket className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-bold mb-2">AI Innovation</h3>
              <p className="text-sm text-muted-foreground">
                Building intelligent systems with agentic workflows and automation.
              </p>
            </div>

            <div className="bg-gradient-card p-6 rounded-2xl border border-accent/20 hover:shadow-glow-primary transition-all duration-300">
              <Zap className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">Performance Obsessed</h3>
              <p className="text-sm text-muted-foreground">
                Shaving milliseconds off load times and optimizing every API call.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
