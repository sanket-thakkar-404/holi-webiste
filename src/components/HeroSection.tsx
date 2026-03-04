import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import heroImage from "@/assets/holi-hero.jpg";

const PARTICLE_COLORS = [
  "bg-holi-pink", "bg-holi-yellow", "bg-holi-blue",
  "bg-holi-green", "bg-holi-orange", "bg-holi-purple",
];

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const HeroSection = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const p: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 8,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 3,
    }));
    setParticles(p);
  }, []);

  const scrollToAbout = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Holi color powder explosion" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.color} opacity-60 blur-[1px]`}
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [-20, -80, -20],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0.6, 0.9, 0.6],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          className="text-4xl sm:text-6xl lg:text-8xl font-display font-extrabold text-primary-foreground mb-6 leading-tight drop-shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Celebrate the{" "}
          <span className="holi-gradient-text drop-shadow-none">Festival of Colors</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl lg:text-2xl text-primary-foreground/90 font-body mb-4 max-w-2xl mx-auto drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Happy Holi 2026
        </motion.p>

        <motion.p
          className="text-base sm:text-lg text-primary-foreground/70 font-body mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A vibrant Hindu spring festival celebrating love, forgiveness, and the triumph of good over evil through the joyful play of colors.
        </motion.p>

        <motion.button
          onClick={scrollToAbout}
          className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-display text-lg font-bold shadow-2xl hover:shadow-holi-pink/40 transition-all duration-300 hover:scale-105"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          🎨 Celebrate Now
        </motion.button>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
