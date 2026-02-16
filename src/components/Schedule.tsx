import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const schedule = [
  {
    day: "10.00 AM to 12.30 PM",
    title: "Workshop (Blockchain)",
    events: ["AC Seminar Hall (Second Floor)"],
  },
  {
    day: "9.30 AM to 12.00 PM",
    title: "Paper Presentation",
    events: ["Seminar Hall-I (Second Floor)"],
  },
  {
    day: "9.30 AM to 11.00 PM",
    title: "Project Demo",
    events: ["Seminar Hall-II (Second Floor)"],
  },
  {
    day: "10.00 AM to 11.30 PM",
    title: "Bug Hunt",
    events: ["CISCO Lab (Ground Floor)"],
  },
  {
    day: "10.00 AM to 11.30 PM",
    title: "Tech Quiz",
    events: ["III A Class Room (Second Floor)"],
  },
  {
    day: "11.00 AM to 12.30 PM",
    title: "Razzle Dazzle",
    events: ["III B Class Room (Second Floor)"],
  },
  {
    day: "11.00 AM to 12.30 PM",
    title: "Puzzle Festa",
    events: ["II B Class Room (Second Floor)"],
  },
  {
    day: "11.00 AM to 12.30 PM",
    title: "Beyond Belief",
    events: ["II A Class Room (Second Floor)"],
  },
  {
    day: "11.00 PM to 12.30 PM",
    title: "Lunch Distribution (I & II CSE students)",
    events: ["I CSE A Class Room (Third Floor)"],
  },
  {
    day: "11.00 PM to 12.30 PM",
    title: "Lunch Distribution (III & IV CSE students)",
    events: ["I CSE B Class Room (Third Floor)"],
  },
  {
    day: "2.00 PM to 3.00 PM",
    title: "Prize and Certificate",
    events: ["Seminar Hall-I (Second Floor)"],
  },
];

const Schedule = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="schedule" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-2">Schedule</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The <span className="text-secondary text-glow-teal">Battle</span> Timeline
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          {schedule.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 * i, duration: 0.7 }}
              className={`relative mb-12 pl-12 md:pl-0 ${
                i % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary animate-pulse-glow" />

              <div className="bg-card border border-border rounded-lg p-6 glow-border-teal">
                <p className="text-xs text-secondary tracking-widest uppercase mb-1">{day.day}</p>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{day.title}</h3>
                <ul className="space-y-2">
                  {day.events.map((event) => (
                    <li key={event} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {event}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
