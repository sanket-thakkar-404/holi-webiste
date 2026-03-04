import { motion } from "framer-motion";
import { Calendar, MapPin, Music, Droplets, PartyPopper } from "lucide-react";

const events = [
  {
    title: "Holi DJ Night",
    date: "March 13, 2026",
    location: "Mumbai, Maharashtra",
    icon: Music,
    color: "from-holi-pink to-holi-purple",
    description: "Dance the night away with top DJs spinning Holi beats under the colorful lights.",
  },
  {
    title: "Rain Dance Color Party",
    date: "March 14, 2026",
    location: "Delhi, NCR",
    icon: Droplets,
    color: "from-holi-blue to-holi-green",
    description: "Get drenched in colorful water with rain dance setups and live music performances.",
  },
  {
    title: "Grand Color Festival",
    date: "March 14, 2026",
    location: "Jaipur, Rajasthan",
    icon: PartyPopper,
    color: "from-holi-orange to-holi-yellow",
    description: "The biggest open-air Holi celebration with organic colors, food stalls, and performances.",
  },
];

const EventsSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-5xl font-display font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Holi <span className="holi-gradient-text">Events</span> 2026
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              className="glass-card p-8 hover:scale-105 transition-transform duration-300 group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${event.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <event.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold mb-2">{event.title}</h3>
              <p className="text-muted-foreground font-body mb-4 text-sm leading-relaxed">
                {event.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="font-body">{event.date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-body">{event.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
