import { Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 px-4 bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-6">
          {["Instagram", "Twitter", "Facebook", "YouTube"].map((social) => (
            <a
              key={social}
              href="#"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors text-sm font-body"
            >
              {social[0]}
            </a>
          ))}
        </div>
        <p className="font-body text-primary-foreground/70 flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-holi-pink fill-holi-pink" /> colors for Holi 2026
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
