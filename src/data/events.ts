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
    staffCoordinators: string[];
    studentCoordinators: string[];
    eventCriteria?: string[];
  };
}

export const events: Event[] = [
  {
    id: "paper-presentation",
    icon: Code,
    title: "Paper Presentation",
    desc: "Showcase your ideas and research with confidence!",
    color: "primary",
    category: "technical",
    poster: heroBg,
    posterPalette: ["#6d1111", "#ef4444", "#f59e0b"],
    details: {
      fullDescription: "The Project Demo is a major technical event conducted as part of the Technical Symposium by the Department of Computer Science and Engineering. Participants can demonstrate idea from any technical domain related to real-world applications or emerging technologies, highlighting their technical knowledge, creativity, and problem-solving skills",
      rules: [
        "Online Registration Will be Given First Preferences",
        "Teams of Maximum 4 members",
        "Slide should 6 - 10",
        "Maximum time limit to present is 5 minutes",
        "Participants should report to the venue before 15 minutes"
        
      ],
      prizes: [
        "1st Place: $5000 + Tech gadgets",
        "2nd Place: $3000 + Internship opportunities",
        "3rd Place: $1000 + Certificates"
      ],
      schedule: "Starts at 9 AM on Day 1, ends at 9 AM on Day 3",
      requirements: [
        // "Laptop with development environment",
        // "Basic coding knowledge",
       "Topic Must be Related to Computer Science or Emerging Technologies",
        "Participant should have their Presentation Copy in an USB Drive and also keep a back up copy"
      ],
      staffCoordinators: [
        "Mr.A.S.Althaf Ahammed, AP/CSE"
      ],
      studentCoordinators: [
        "Anandhakrishnan G - IV YR",
        "Vaishnavi S - III YR"
      ]
    }
  },
  {
    id: "razzle-dazzle",
    icon: Palette,
    title: "Razzle Dazzle",
    desc: "Unleash your talent and steal the spotlight!",
    color: "accent",
    category: "non-technical",
    poster: heroBgP,
    posterPalette: ["#0f766e", "#06b6d4", "#f59e0b"],
    details: {
      fullDescription: "A vibrant platform for music, dance, drama, and creative performances. Express yourself, entertain the crowd, and light up the stage with your energy and originality.",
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
      ],
      staffCoordinators: [
        "Mr.R.Jaikumar, AP/Phy"
      ],
      studentCoordinators: [
        "Gokulnath M - III YR",
        "Goutham R - II YR"
      ]
    }
  },
  {
    id: "project Demo",
    icon: Gamepad2,
    title: "Project Demo",
    desc: "Turn ideas into reality!",
    color: "primary",
    category: "technical",
    poster: heroBgZ,
    posterPalette: ["#7f1d1d", "#dc2626", "#ea580c"],
    details: {
      fullDescription: "The Project Demo is a major technical event organized as part of the symposium to encourage students to present their innovative ideas through practical implementation. This event provides a valuable platform for participants to demonstrate their technical knowledge, creativity, and problem-solving abilities by showcasing a working prototype, model, or live demo",
      rules: [
        "Online Registration Will be Given First Preferences",
        "Team size: 2-4 members",
        "Prototype demonstration required",
        "Each Team will be given 5-10 minutes for Demo Explanation",
        "Projects must be related to Computer Science or Emerging Technologies",
        
      ],
      prizes: [
        "Champion Trophy + Gaming setup",
        "Runner-up: Gaming accessories",
        "Participation certificates"
      ],
      schedule: "Ongoing throughout the symposium",
      requirements: [
        "Laptop with necessary software / Demo",
        "Prototype is compulsory",
      
      ],
      staffCoordinators: [
        "Mr.T.Subramani, AP/CSE"
      ],
      studentCoordinators: [
        "Kamaleshwarr R - IV YR",
        "Nithiyanila S - III YR"
      ]
    }
  },
  {
    id: "puzzle-festa",
    icon: Mic,
    title: "Puzzle Festa",
    desc: "Crack the code and solve the mystery!",
    color: "accent",
    category: "non-technical",
    poster: novitasLogo,
    posterPalette: ["#6b21a8", "#db2777", "#f59e0b"],
    details: {
      fullDescription: "A fun-filled challenge packed with brain teasers, riddles, and logical puzzles. This event sharpens your problem-solving skills while keeping the excitement alive at every level.",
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
      ],
      staffCoordinators: [
        "Ms.Ramya, AP/CSE"
      ],
      studentCoordinators: [
        "Chandra Mohan R - III YR",
        "Srinivash R.T - II YR",
        "Ummai Kulsam A - IV YR"
      ]
    }
  },
  {
    id: "bug-hunt",
    icon: Brain,
    title: "Bug Hunt",
    desc: "Find it. Fix it. Conquer it.",
    color: "primary",
    category: "technical",
    poster: heroBgP,
    posterPalette: ["#0f172a", "#2563eb", "#22d3ee"],
    details: {
      fullDescription: "Bug Hunt is an exciting technical event designed to test participants' knowledge of Java and Python programming. This event challenges students to identify coding errors and predict program outputs within a limited time.",
      rules: [
        "Team size: 1-2 members",
        "Two rounds will be conducted",
        "Only shortlisted participants from Round 1 can proceed to Round 2",
        "Mobile phone and internet usage are strictly prohibited",
        "A time limit will be given for each round"
      ],
      eventCriteria: [
        "Round 1: Participants will be given code snippets in Java & Python with bugs. They have to find the syntax errors and logical mistakes",
        "Round 2: Participants will be given code snippets in Java and Python, analyze the code, and predict the output"
      ],
      prizes: [
        "Winners: Trophy + Gift cards",
        "Consolation prizes for participants"
      ],
      schedule: "Evening session on Day 2",
      requirements: [
        "Knowledge of Python and Java programming",
        "Code snippets will be provided to the participants"
      ],
      staffCoordinators: [
        "Ms.T.Kirubhavathi, AP/CSE"
      ],
      studentCoordinators: [
        "Nandhini R - IV YR",
        "Divya Darshini V - III YR"
      ]
    }
  },
  {
    id: "beyond-belief",
    icon: Music,
    title: "Beyond Belief",
    desc: "Expect the unexpected!",
    color: "accent",
    category: "non-technical",
    poster: heroBg,
    posterPalette: ["#5b21b6", "#d946ef", "#f97316"],
    details: {
      fullDescription: "Can you spot the real story? Face off against unbelievable truths and convincing lies, make your choice each round, and stay in the game to win!",
      rules: [
        "Two members per team",
        "Two stories per round — one true, one fake",
        "Trust your instincts and make your choice",
        
      ],
      prizes: [
        "Best Performance: Trophy + Recognition",
        "Best Cosplay: Costume accessories",
        "Audience Choice: Special award"
      ],
      schedule: "Throughout the event, peak during evenings",
      requirements: [
        "Participants must choose between two news stories each round. Correct answers move you closer to winning.",
        "Final survivors compete for the prize"
      ],
      staffCoordinators: [
        "Dr.C.Vinothkumar, AP/Maths"
      ],
      studentCoordinators: [
        "Madhu Mithra M - III YR"
      ]
    }
  },
  {
    id: "tech-quiz",
    icon: Brain,
    title: "Tech Quiz",
    desc: "Think fast, think smart!",
    color: "primary",
    category: "technical",
    poster: heroBgP,
    posterPalette: ["#0f172a", "#2563eb", "#22d3ee"],
    details: {
      fullDescription: "A high-energy quiz covering technology, science, current trends, and logical reasoning. Multiple rounds test your knowledge, speed, and accuracy as you compete for the top spot.",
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
      ],
      staffCoordinators: [
        "Ms.S.Kalaivani, AP/CSE"
      ],
      studentCoordinators: [
        "Nishalini S - III YR",
        "Sri Sandhiya N - IV YR"
      ]
    }
  },
  {
    id: "workshop",
    icon: Code,
    title: "Workshop on BlockChain",
    desc: "Hands-on deep dive with guided expert sessions.",
    color: "secondary",
    category: "workshop",
    poster: heroBgZ,
    posterPalette: ["#0f766e", "#06b6d4", "#14b8a6"],
    details: {
      fullDescription: "Get practical, step-by-step guidance from experts. Bring your laptop and follow along as we build and ship together. Ideal for beginners and intermediate participants. Resource Person: Nishant V S (Software Engineer, 4 Years, Innoppl IT Services Pvt Ltd, Chennai). Workshop Topic: BlockChain.",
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
      ],
      staffCoordinators: [
        "Ms.S.Sathya, AP/CSE",
        "Ms.Rakshanadevi, AP/CSE (Registration)"
      ],
      studentCoordinators: [
        "Vishnu Shri M - IV YR",
        "Jayashree M - III YR"
      ]
    }
  }
];

