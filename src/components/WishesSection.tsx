import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { Sparkles } from "lucide-react";

const wishes = [
  "May your life be filled with colors of joy and happiness!",
  "Wishing you a rainbow of colors and a pot of love!",
  "May the festival of colors bring endless happiness to your life!",
  "Let the colors of Holi paint your world with love and laughter!",
  "May every shade of Holi bring a smile to your face!",
];

interface Confetti {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
}

const WishesSection = () => {
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  const generateWish = useCallback(() => {
    if (!name.trim()) return;
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
    setWish(`Happy Holi, ${name.trim()}! 🎨 ${randomWish}`);

    // Trigger confetti
    const pieces: Confetti[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: ["bg-holi-pink", "bg-holi-yellow", "bg-holi-blue", "bg-holi-green", "bg-holi-orange", "bg-holi-purple"][
        Math.floor(Math.random() * 6)
      ],
      size: Math.random() * 10 + 5,
      delay: Math.random() * 0.5,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 3000);
  }, [name]);

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Confetti */}
      <AnimatePresence>
        {confetti.map((c) => (
          <motion.div
            key={c.id}
            className={`absolute top-0 rounded-full ${c.color}`}
            style={{ left: `${c.x}%`, width: c.size, height: c.size }}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{ y: "100vh", opacity: 0, rotate: 720 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, delay: c.delay, ease: "easeIn" }}
          />
        ))}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.h2
          className="text-3xl sm:text-5xl font-display font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Holi <span className="holi-gradient-text">Wishes</span> Generator
        </motion.h2>
        <p className="text-muted-foreground mb-10 font-body text-lg">
          Enter your name and get a personalized Holi greeting!
        </p>

        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generateWish()}
              className="flex-1 px-6 py-3 rounded-full border border-border bg-background font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <motion.button
              onClick={generateWish}
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-display font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles className="w-5 h-5" />
              Generate Wish
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {wish && (
              <motion.div
                key={wish}
                className="p-6 rounded-2xl bg-gradient-to-br from-holi-pink/10 via-holi-yellow/10 to-holi-blue/10 border border-primary/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <p className="text-xl font-display font-bold holi-gradient-text">{wish}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default WishesSection;
