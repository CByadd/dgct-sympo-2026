import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Swords } from "lucide-react";
import qrCode from "@/assets/qr.png";
import { Button } from "@/components/ui/button";
import { REGISTER_URL } from "@/lib/links";

const Registration = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="register" className="py-24 bg-radial-dark" ref={ref}>
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">Register</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Join The <span className="text-primary text-glow-red">Corps</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Scan the QR code to register instantly, or tap the button below to open the
              registration form. Limited slots are available for each event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href={REGISTER_URL} target="_blank" rel="noreferrer">
                  <Swords className="mr-2" />
                  Register Now
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={REGISTER_URL} target="_blank" rel="noreferrer">
                  Open Form
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="relative rounded-2xl border border-white/10 bg-card/60 backdrop-blur-xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <div className="absolute -top-6 left-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-primary">
              QR Scan
            </div>
            <img
              src={qrCode}
              alt="Registration QR code"
              className="mx-auto w-full max-w-[260px] rounded-xl bg-white p-3"
            />
            <p className="text-center text-sm text-muted-foreground mt-4">
              Scan with your phone camera to jump to the registration form.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
