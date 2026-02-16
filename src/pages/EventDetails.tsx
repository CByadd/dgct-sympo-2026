import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Trophy, Users, CheckCircle } from "lucide-react";
import { events } from "@/data/events";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { REGISTER_URL } from "@/lib/links";

type Rgb = { r: number; g: number; b: number };
type PosterPalette = {
  primary: string;
  secondary: string;
  accent: string;
  dark: string;
};

const toRgbString = ({ r, g, b }: Rgb) => `rgb(${r} ${g} ${b})`;

const mixRgb = (a: Rgb, b: Rgb, amount: number): Rgb => ({
  r: Math.round(a.r + (b.r - a.r) * amount),
  g: Math.round(a.g + (b.g - a.g) * amount),
  b: Math.round(a.b + (b.b - a.b) * amount),
});

const rgbFromHex = (hex: string): Rgb => {
  const clean = hex.replace("#", "");
  const normalized = clean.length === 3
    ? clean.split("").map((ch) => ch + ch).join("")
    : clean;

  const value = parseInt(normalized, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

const saturationScore = ({ r, g, b }: Rgb) => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max - min;
};

const luminanceScore = ({ r, g, b }: Rgb) => (0.299 * r) + (0.587 * g) + (0.114 * b);

const extractPosterPalette = (src: string, fallback: [string, string, string]) =>
  new Promise<PosterPalette>((resolve) => {
    const fallbackPrimary = rgbFromHex(fallback[0]);
    const fallbackSecondary = rgbFromHex(fallback[1]);
    const fallbackAccent = rgbFromHex(fallback[2]);
    const fallbackDark = mixRgb(fallbackPrimary, { r: 8, g: 10, b: 18 }, 0.7);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 40;
      canvas.height = 40;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve({
          primary: toRgbString(fallbackPrimary),
          secondary: toRgbString(fallbackSecondary),
          accent: toRgbString(fallbackAccent),
          dark: toRgbString(fallbackDark),
        });
        return;
      }

      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let count = 0;
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let mostSaturated: Rgb | null = null;
      let darkest: Rgb | null = null;

      for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3];
        if (alpha < 24) {
          continue;
        }

        const pixel: Rgb = { r: data[i], g: data[i + 1], b: data[i + 2] };
        sumR += pixel.r;
        sumG += pixel.g;
        sumB += pixel.b;
        count += 1;

        if (!mostSaturated || saturationScore(pixel) > saturationScore(mostSaturated)) {
          mostSaturated = pixel;
        }
        if (!darkest || luminanceScore(pixel) < luminanceScore(darkest)) {
          darkest = pixel;
        }
      }

      if (count === 0) {
        resolve({
          primary: toRgbString(fallbackPrimary),
          secondary: toRgbString(fallbackSecondary),
          accent: toRgbString(fallbackAccent),
          dark: toRgbString(fallbackDark),
        });
        return;
      }

      const average: Rgb = {
        r: Math.round(sumR / count),
        g: Math.round(sumG / count),
        b: Math.round(sumB / count),
      };

      const primary = mostSaturated ?? average;
      const secondary = mixRgb(primary, average, 0.45);
      const accent = mixRgb(primary, { r: 255, g: 171, b: 64 }, 0.35);
      const darkBase = darkest ?? average;
      const dark = mixRgb(darkBase, { r: 8, g: 10, b: 18 }, 0.72);

      resolve({
        primary: toRgbString(primary),
        secondary: toRgbString(secondary),
        accent: toRgbString(accent),
        dark: toRgbString(dark),
      });
    };

    image.onerror = () => {
      resolve({
        primary: toRgbString(fallbackPrimary),
        secondary: toRgbString(fallbackSecondary),
        accent: toRgbString(fallbackAccent),
        dark: toRgbString(fallbackDark),
      });
    };

    image.src = src;
  });

const EventDetails = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === eventId);

  const colorMap: Record<string, string> = {
    primary: "text-primary border-primary/30",
    secondary: "text-secondary border-secondary/30",
    accent: "text-accent border-accent/30",
  };

  const fallbackPalette = useMemo(() => {
    if (!event) {
      return {
        primary: "rgb(109 17 17)",
        secondary: "rgb(239 68 68)",
        accent: "rgb(245 158 11)",
        dark: "rgb(8 10 18)",
      };
    }

    const p1 = rgbFromHex(event.posterPalette[0]);
    const p2 = rgbFromHex(event.posterPalette[1]);
    const p3 = rgbFromHex(event.posterPalette[2]);
    return {
      primary: toRgbString(p1),
      secondary: toRgbString(p2),
      accent: toRgbString(p3),
      dark: "rgb(8 10 18)",
    };
  }, [event]);

  const [palette, setPalette] = useState<PosterPalette>(fallbackPalette);

  useEffect(() => {
    if (!event) {
      return;
    }

    let active = true;
    setPalette(fallbackPalette);

    extractPosterPalette(event.poster, event.posterPalette).then((nextPalette) => {
      if (active) {
        setPalette(nextPalette);
      }
    });

    return () => {
      active = false;
    };
  }, [event, fallbackPalette]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [eventId]);

  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 600], [0, 120]);
  const glowParallax = useTransform(scrollY, [0, 600], [0, 80]);

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Event Not Found</h1>
          <Button onClick={() => navigate("/")}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          className="absolute -left-24 top-8 h-[32rem] w-[32rem] rounded-full blur-[90px]"
          style={{ background: palette.primary, opacity: 0.35 }}
          animate={{ x: [0, 70, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.2, 0.95, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-7rem] top-1/3 h-[30rem] w-[30rem] rounded-full blur-[110px]"
          style={{ background: palette.secondary, opacity: 0.38 }}
          animate={{ x: [0, -80, 30, 0], y: [0, 50, -30, 0], scale: [1, 0.92, 1.18, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10rem] left-1/4 h-[34rem] w-[34rem] rounded-full blur-[120px]"
          style={{ background: palette.accent, opacity: 0.3 }}
          animate={{ x: [0, 40, -30, 0], y: [0, -40, 25, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-[55%] h-[22rem] w-[22rem] -translate-x-1/2 rounded-full blur-[80px]"
          style={{ background: palette.primary, opacity: 0.22 }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[130px]"
          style={{
            background: `linear-gradient(180deg, rgb(8 10 18 / 0.25), ${palette.dark})`,
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-60"
          style={{
            background: `linear-gradient(120deg, ${palette.primary}22, ${palette.secondary}10, ${palette.accent}22)`,
          }}
          animate={{ opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Navbar />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full min-h-[70vh] md:min-h-[85vh] flex items-end"
        >
          <motion.img
            src={event.poster}
            alt={`${event.title} poster`}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ y: heroParallax }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, rgb(0 0 0 / 0.15), rgb(0 0 0 / 0.7)), radial-gradient(circle at 30% 20%, ${palette.primary}55, transparent 55%), radial-gradient(circle at 80% 30%, ${palette.secondary}55, transparent 60%)`,
            }}
          />
          <motion.div
            className="absolute inset-0 blur-3xl"
            style={{ y: glowParallax }}
            animate={{ opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="h-full w-full"
              style={{
                background: `linear-gradient(130deg, ${palette.primary}25, transparent 55%), linear-gradient(230deg, ${palette.accent}20, transparent 60%)`,
              }}
            />
          </motion.div>
          <div className="relative w-full">
            <div className="container mx-auto px-4 pb-10 md:pb-14">
              <div className="max-w-4xl">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.7 }}
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm text-white/80 backdrop-blur"
                >
                  <event.icon className={colorMap[event.color]} size={20} />
                  Featured Event
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-5"
                >
                  {event.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7 }}
                  className="text-base sm:text-lg text-white/80 max-w-2xl mt-4"
                >
                  {event.desc}
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-20 md:py-24"
        >
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 hover:bg-card transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Events
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-12px_24px_rgba(0,0,0,0.45)]"
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">About the Event</h2>
              <p className="text-muted-foreground leading-relaxed">
                {event.details.fullDescription}
              </p>
            </motion.div>

            {/* <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-12px_24px_rgba(0,0,0,0.45)]"
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center">
                <Clock className="mr-2" size={24} />
                Schedule
              </h2>
              <p className="text-muted-foreground">
                {event.details.schedule}
              </p>
            </motion.div> */}
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-6 shadow-[0_18px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-10px_20px_rgba(0,0,0,0.4)]"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4 flex items-center">
                <CheckCircle className="mr-2 text-green-500" size={20} />
                {event.details.eventCriteria ? "Event Criteria" : "Rules"}
              </h3>
              <ul className="space-y-2">
                {(event.details.eventCriteria ?? event.details.rules).map((rule, index) => (
                  <li key={index} className="text-muted-foreground text-sm flex items-start">
                    <span className="text-primary mr-2">-</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-6 shadow-[0_18px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-10px_20px_rgba(0,0,0,0.4)]"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4 flex items-center">
                <Trophy className="mr-2 text-yellow-500" size={20} />
                Prizes
              </h3>
              <ul className="space-y-2">
                {event.details.prizes.map((prize, index) => (
                  <li key={index} className="text-muted-foreground text-sm flex items-start">
                    <span className="text-primary mr-2">-</span>
                    {prize}
                  </li>
                ))}
              </ul>
            </motion.div> */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-6 shadow-[0_18px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-10px_20px_rgba(0,0,0,0.4)]"
            >
              <h3 className="font-display text-xl font-bold text-foreground mb-4 flex items-center">
                <Users className="mr-2 text-blue-500" size={20} />
                Requirements
              </h3>
              <ul className="space-y-2">
                {event.details.requirements.map((req, index) => (
                  <li key={index} className="text-muted-foreground text-sm flex items-start">
                    <span className="text-primary mr-2">-</span>
                    {req}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="bg-card/75 backdrop-blur-2xl border border-white/15 rounded-xl p-8 mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-12px_24px_rgba(0,0,0,0.45)]"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center">
              <Trophy className="mr-2 text-amber-500" size={22} />
              Event Coordinators
            </h3>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-8">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Staff Coordinator</h4>
                <ul className="space-y-2">
                  {event.details.staffCoordinators.map((coordinator, index) => (
                    <li key={index} className="text-muted-foreground text-sm flex items-start">
                      <span className="text-primary mr-2">-</span>
                      {coordinator}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Student Coordinator</h4>
                <ul className="space-y-2">
                  {event.details.studentCoordinators.map((coordinator, index) => (
                    <li key={index} className="text-muted-foreground text-sm flex items-start">
                      <span className="text-primary mr-2">-</span>
                      {coordinator}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="text-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
            >
              <a href={REGISTER_URL} target="_blank" rel="noreferrer">
                Register Here
              </a>
            </Button>
          </motion.div>
        </div>
      </motion.div>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
