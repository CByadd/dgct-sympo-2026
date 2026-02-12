import { Code, Mic, Gamepad2, Palette, Brain, Music } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import heroBgP from "@/assets/hero-bgp.jpg";
import heroBgZ from "@/assets/hero-bgz.jpg";
import novitasLogo from "@/assets/novitas.png";

export interface Event {
  id: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
  category: "technical" | "non-technical" | "workshop";
  poster: string;
  posterPalette: [string, string, string];
  details: {
    fullDescription: string;
    rules: string[];
    prizes: string[];
    schedule: string;
    requirements: string[];
  };
}

export const events: Event[] = [
  {
    id: "paper-presentation",
    icon: Code,
    title: "Paper Presentation",
    desc: "48-hour coding marathon. Build, ship, conquer.",
    color: "primary",
    category: "technical",
    poster: heroBg,
    posterPalette: ["#6d1111", "#ef4444", "#f59e0b"],
    details: {
      fullDescription: "Dive into an intense 48-hour coding challenge where innovation meets creativity. Teams will collaborate to build groundbreaking solutions to real-world problems. From ideation to deployment, unleash your potential and conquer the coding arena.",
      rules: [
        "Teams of 2-4 members",
        "All code must be original",
        "Judging based on innovation, functionality, and presentation",
        "No external APIs without permission"
      ],
      prizes: [
        "1st Place: $5000 + Tech gadgets",
        "2nd Place: $3000 + Internship opportunities",
        "3rd Place: $1000 + Certificates"
      ],
      schedule: "Starts at 9 AM on Day 1, ends at 9 AM on Day 3",
      requirements: [
        "Laptop with development environment",
        "Basic coding knowledge",
        "Idea submission before event"
      ]
    }
  },
  {
    id: "razzle-dazzle",
    icon: Palette,
    title: "Razzle Dazzle",
    desc: "Industry speakers share cutting-edge insights.",
    color: "accent",
    category: "non-technical",
    poster: heroBgP,
    posterPalette: ["#0f766e", "#06b6d4", "#f59e0b"],
    details: {
      fullDescription: "Join industry leaders and experts as they share their knowledge on the latest trends in technology. From AI advancements to blockchain innovations, these talks will inspire and educate attendees on the future of tech.",
      rules: [
        "Open to all attendees",
        "Q&A sessions after each talk",
        "Respectful engagement encouraged"
      ],
      prizes: [
        "Best Question Award: Tech merchandise",
        "Networking opportunities with speakers"
      ],
      schedule: "Throughout the event days, check schedule for timings",
      requirements: [
        "Registration for talks",
        "Interest in technology"
      ]
    }
  },
  {
    id: "project Demo",
    icon: Gamepad2,
    title: "Project Demo",
    desc: "Showcase your innovative projects.",
    color: "primary",
    category: "technical",
    poster: heroBgZ,
    posterPalette: ["#7f1d1d", "#dc2626", "#ea580c"],
    details: {
      fullDescription: "Enter the ultimate gaming battlefield! Compete in high-stakes esports tournaments or enjoy casual gaming sessions. From FPS showdowns to strategy games, there's something for every gamer.",
      rules: [
        "Fair play mandatory",
        "No cheating or exploits",
        "Team sizes vary by game",
        "Registration required for tournaments"
      ],
      prizes: [
        "Champion Trophy + Gaming setup",
        "Runner-up: Gaming accessories",
        "Participation certificates"
      ],
      schedule: "Ongoing throughout the symposium",
      requirements: [
        "Gaming device",
        "Basic gaming skills",
        "Event registration"
      ]
    }
  },
  {
    id: "ads-zap",
    icon: Mic,
    title: "ADS-ZAP",
    desc: "Live anime art competition with a twist.",
    color: "accent",
    category: "non-technical",
    poster: novitasLogo,
    posterPalette: ["#6b21a8", "#db2777", "#f59e0b"],
    details: {
      fullDescription: "Unleash your artistic side in this live anime-inspired art competition. Create stunning pieces on the spot, with unique twists to challenge your creativity. Judges will evaluate based on originality and execution.",
      rules: [
        "Time limit: 2 hours",
        "Anime theme mandatory",
        "All materials provided",
        "No digital assistance"
      ],
      prizes: [
        "Grand Prize: Art supplies kit + Exhibition",
        "2nd Place: Drawing tablet",
        "3rd Place: Art books"
      ],
      schedule: "Afternoon session on main event day",
      requirements: [
        "Artistic skills",
        "Registration in advance",
        "Bring your own inspiration"
      ]
    }
  },
  {
    id: "code-debugging",
    icon: Brain,
    title: "Code Debugging",
    desc: "Solve coding challenges and debug problems.",
    color: "primary",
    category: "technical",
    poster: heroBgP,
    posterPalette: ["#0f172a", "#2563eb", "#22d3ee"],
    details: {
      fullDescription: "Embark on a quest of knowledge! This quiz covers a wide range of topics from technology to pop culture. Teams compete in a battle of wits, with questions getting progressively harder.",
      rules: [
        "Teams of 3-5 members",
        "Multiple rounds",
        "Buzzer system for answers",
        "No external help allowed"
      ],
      prizes: [
        "Winners: Trophy + Gift cards",
        "Consolation prizes for participants"
      ],
      schedule: "Evening session on Day 2",
      requirements: [
        "General knowledge",
        "Team coordination",
        "Quick thinking"
      ]
    }
  },
  {
    id: "beyond-belief",
    icon: Music,
    title: "Beyond Belief",
    desc: "Performances, music, and anime cosplay.",
    color: "accent",
    category: "non-technical",
    poster: heroBg,
    posterPalette: ["#5b21b6", "#d946ef", "#f97316"],
    details: {
      fullDescription: "Celebrate diversity through performances, music, and cosplay! Showcase your talents in dance, singing, or anime-inspired costumes. It's a vibrant display of culture and creativity.",
      rules: [
        "Open categories for performances",
        "Cosplay judged on accuracy and presentation",
        "Respectful themes only",
        "Time limits per act"
      ],
      prizes: [
        "Best Performance: Trophy + Recognition",
        "Best Cosplay: Costume accessories",
        "Audience Choice: Special award"
      ],
      schedule: "Throughout the event, peak during evenings",
      requirements: [
        "Performance skills or costume",
        "Registration for participation",
        "Positive energy"
      ]
    }
  },
  {
    id: "tech-quiz",
    icon: Brain,
    title: "Tech Quiz",
    desc: "Test your knowledge across domains.",
    color: "primary",
    category: "technical",
    poster: heroBgP,
    posterPalette: ["#0f172a", "#2563eb", "#22d3ee"],
    details: {
      fullDescription: "Embark on a quest of knowledge! This quiz covers a wide range of topics from technology to pop culture. Teams compete in a battle of wits, with questions getting progressively harder.",
      rules: [
        "Teams of 3-5 members",
        "Multiple rounds",
        "Buzzer system for answers",
        "No external help allowed"
      ],
      prizes: [
        "Winners: Trophy + Gift cards",
        "Consolation prizes for participants"
      ],
      schedule: "Evening session on Day 2",
      requirements: [
        "General knowledge",
        "Team coordination",
        "Quick thinking"
      ]
    }
  },
  {
    id: "workshop",
    icon: Code,
    title: "Workshop",
    desc: "Hands-on deep dive with guided expert sessions.",
    color: "secondary",
    category: "workshop",
    poster: heroBgZ,
    posterPalette: ["#0f766e", "#06b6d4", "#14b8a6"],
    details: {
      fullDescription: "Get practical, step-by-step guidance from experts. Bring your laptop and follow along as we build and ship together. Ideal for beginners and intermediate participants.",
      rules: [
        "Bring your own laptop",
        "Basic setup instructions provided",
        "Limited seats",
        "Registration required"
      ],
      prizes: [
        "Certificates of completion",
        "Best project spotlight"
      ],
      schedule: "One full-day hands-on session",
      requirements: [
        "Laptop with Wi-Fi",
        "Interest in building projects"
      ]
    }
  }
];
