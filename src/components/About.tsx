import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Target, Users } from "lucide-react";
import novitas from "@/assets/novitas.png";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Users, value: "500+", label: "Participants" },
    { icon: Target, value: "10+", label: "Events" },
    { icon: Flame, value: "6+", label: "Years" },
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-2">About</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The <span className="text-primary text-glow-red">Breathing</span> of Innovation
          </h2>
          <div className="katana-line w-48 mx-auto mb-8" />
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] text-center lg:text-left max-w-6xl mx-auto">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
                NOVITAS 2026 is a grand technical and cultural symposium that fuses the spirit of
                innovation with the fierce energy of anime. Like the Demon Slayer Corps, we gather
                the brightest minds to face challenges head-on.
              </p>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Three days of intense competitions, workshops, cultural performances, and
                unforgettable experiences await. Sharpen your blade and prepare for an
                adventure that will ignite your passion.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.15 }}
                  className="bg-card/80 border border-border rounded-lg px-4 py-6 text-center glow-border-red hover:scale-[1.03] transition-transform duration-300"
                >
                  <stat.icon className="mx-auto mb-3 text-primary" size={26} />
                  <p className="font-display text-xl sm:text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              className="absolute w-[115%] h-[115%] rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,0,0,0.25), rgba(255,120,0,0.15), transparent 70%)",
              }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.6, 0.85, 0.6],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="absolute w-[130%] h-[130%] rounded-full border border-primary/20"
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <img
              src={novitas}
              alt="novi"
              className="relative rounded-xl shadow-2xl border border-white/10 w-[70%] max-w-xs sm:max-w-sm md:max-w-md"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
