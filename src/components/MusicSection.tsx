import { motion } from "framer-motion";
import { useState } from "react";
import { Play, Pause, Music, SkipForward, SkipBack, Volume2 } from "lucide-react";

const songs = [
  { title: "Rang Barse", artist: "Amitabh Bachchan", duration: "4:32", color: "bg-holi-pink" },
  { title: "Balam Pichkari", artist: "Vishal & Shalmali", duration: "4:05", color: "bg-holi-blue" },
  { title: "Holi Khele Raghuveera", artist: "Amitabh Bachchan", duration: "5:12", color: "bg-holi-orange" },
  { title: "Do Me A Favor Let's Play Holi", artist: "Sunidhi & Anu Malik", duration: "4:45", color: "bg-holi-green" },
  { title: "Badri Ki Dulhania", artist: "Dev Negi & Neha Kakkar", duration: "3:58", color: "bg-holi-yellow" },
];

const MusicSection = () => {
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-5xl font-display font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Holi <span className="holi-gradient-text">Music</span>
        </motion.h2>

        <motion.div
          className="glass-card p-6 sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Now Playing */}
          <div className="flex items-center gap-4 mb-8 p-4 rounded-2xl bg-gradient-to-r from-holi-pink/10 via-holi-purple/10 to-holi-blue/10">
            <div className={`w-16 h-16 rounded-xl ${songs[currentSong].color} flex items-center justify-center shrink-0`}>
              <Music className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-lg truncate">{songs[currentSong].title}</h3>
              <p className="text-muted-foreground font-body text-sm">{songs[currentSong].artist}</p>
            </div>
            <span className="text-sm text-muted-foreground font-body">{songs[currentSong].duration}</span>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-holi-pink to-holi-blue"
                animate={{ width: isPlaying ? "100%" : "35%" }}
                transition={{ duration: isPlaying ? 10 : 0 }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <button
              onClick={() => setCurrentSong((p) => (p - 1 + songs.length) % songs.length)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SkipBack className="w-6 h-6" />
            </button>
            <motion.button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </motion.button>
            <button
              onClick={() => setCurrentSong((p) => (p + 1) % songs.length)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SkipForward className="w-6 h-6" />
            </button>
            <Volume2 className="w-5 h-5 text-muted-foreground ml-4" />
          </div>

          {/* Song list */}
          <div className="space-y-2">
            {songs.map((song, i) => (
              <motion.button
                key={song.title}
                onClick={() => { setCurrentSong(i); setIsPlaying(true); }}
                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors font-body text-left ${
                  i === currentSong ? "bg-primary/10" : "hover:bg-muted"
                }`}
                whileHover={{ x: 4 }}
              >
                <div className={`w-10 h-10 rounded-lg ${song.color} flex items-center justify-center shrink-0`}>
                  <Music className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold truncate ${i === currentSong ? "text-primary" : ""}`}>
                    {song.title}
                  </p>
                  <p className="text-sm text-muted-foreground">{song.artist}</p>
                </div>
                <span className="text-sm text-muted-foreground">{song.duration}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MusicSection;
