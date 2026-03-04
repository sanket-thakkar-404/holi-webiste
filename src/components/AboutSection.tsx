import { motion } from "framer-motion";
import { Flame, Palette, Heart } from "lucide-react";

const cards = [
  {
    icon: Flame,
    title: "Holika Dahan",
    color: "from-holi-orange to-holi-yellow",
    description:
      "The night before Holi, bonfires are lit to symbolize the victory of good over evil, inspired by the legend of Prahlad and Holika.",
  },
  {
    icon: Palette,
    title: "Rangwali Holi",
    color: "from-holi-pink to-holi-purple",
    description:
      "The main day of colors! People smear each other with vibrant gulal powder and spray colored water in joyful celebration.",
  },
  {
    icon: Heart,
    title: "Cultural Significance",
    color: "from-holi-blue to-holi-green",
    description:
      "Holi transcends social barriers, bringing communities together to celebrate love, forgiveness, and the arrival of spring.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-5xl font-display font-bold mb-4">
            What is <span className="holi-gradient-text">Holi</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            Holi is one of India's most ancient and vibrant festivals, celebrated across the world as a
            joyous occasion marking the end of winter and welcoming spring with an explosion of color.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="glass-card p-8 group hover:scale-105 transition-transform duration-300 cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <card.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{card.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
