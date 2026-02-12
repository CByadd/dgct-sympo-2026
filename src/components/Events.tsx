import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { events } from "@/data/events";

const colorMap: Record<string, string> = {
  primary: "border-primary/30 hover:border-primary hover:shadow-[0_0_30px_hsl(0_78%_52%/0.3)]",
  secondary: "border-secondary/30 hover:border-secondary hover:shadow-[0_0_30px_hsl(190_65%_38%/0.3)]",
  accent: "border-accent/30 hover:border-accent hover:shadow-[0_0_30px_hsl(35_92%_55%/0.3)]",
};

const iconColorMap: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
};

const Events = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  const handleEventClick = (eventId: string) => {
    navigate(`/event/${eventId}`);
  };

  const renderEvents = (category: "technical" | "non-technical") => (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      {events.filter((event) => event.category === category).map((event, i) => (
        <motion.div
          key={event.title}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 * i, duration: 0.6 }}
          className={`group bg-card border rounded-lg p-5 sm:p-6 lg:p-8 transition-all duration-500 cursor-pointer hover:scale-[1.03] ${colorMap[event.color]}`}
          onClick={() => handleEventClick(event.id)}
        >
          <event.icon
            className={`mb-4 ${iconColorMap[event.color]} group-hover:animate-flicker transition-all`}
            size={32}
          />
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">{event.title}</h3>
          <p className="text-muted-foreground text-sm">{event.desc}</p>
        </motion.div>
      ))}
    </div>
  );

  const workshopEvent = events.find((event) => event.category === "workshop");

  return (
    <section id="events" className="py-16 md:py-24 bg-radial-dark" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-2">Events</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your <span className="text-accent text-glow-flame">Breathing Style</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="space-y-12">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-foreground">Technical Events</h3>
              <div className="h-px flex-1 bg-border/60 ml-6" />
            </div>
            {renderEvents("technical")}
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-foreground">Non-Technical Events</h3>
              <div className="h-px flex-1 bg-border/60 ml-6" />
            </div>
            {renderEvents("non-technical")}
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-foreground">Workshop</h3>
              <div className="h-px flex-1 bg-border/60 ml-6" />
            </div>
            {workshopEvent ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.6 }}
                className={`group bg-card border rounded-xl p-6 sm:p-8 lg:p-10 transition-all duration-500 cursor-pointer hover:scale-[1.02] ${colorMap[workshopEvent.color]}`}
                onClick={() => handleEventClick(workshopEvent.id)}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <workshopEvent.icon
                      className={`mb-4 ${iconColorMap[workshopEvent.color]} group-hover:animate-flicker transition-all`}
                      size={36}
                    />
                    <h4 className="font-display text-2xl font-bold text-foreground mb-2">
                      {workshopEvent.title}
                    </h4>
                    <p className="text-muted-foreground text-base max-w-2xl">
                      {workshopEvent.desc}
                    </p>
                  </div>
                  <div className="rounded-full border border-white/10 px-5 py-2 text-sm text-muted-foreground bg-background/40">
                    Single Workshop Slot
                  </div>
                </div>
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
