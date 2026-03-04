import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import gallery1 from "@/assets/holi-gallery-1.jpg";
import gallery2 from "@/assets/holi-gallery-2.jpg";
import gallery3 from "@/assets/holi-gallery-3.jpg";
import gallery4 from "@/assets/holi-gallery-4.jpg";
import gallery5 from "@/assets/holi-gallery-5.jpg";
import gallery6 from "@/assets/holi-gallery-6.jpg";

const images = [
  { src: gallery1, alt: "People celebrating Holi with colors" },
  { src: gallery2, alt: "Colorful powder in hands" },
  { src: gallery3, alt: "Holika Dahan bonfire" },
  { src: gallery4, alt: "Children playing with water guns" },
  { src: gallery5, alt: "Traditional Holi sweets" },
  { src: gallery6, alt: "Colorful rangoli design" },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-5xl font-display font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Holi <span className="holi-gradient-text">Gallery</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="relative overflow-hidden rounded-2xl cursor-pointer group aspect-square"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-primary-foreground/80 hover:text-primary-foreground"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={images[selected].src}
                alt={images[selected].alt}
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
