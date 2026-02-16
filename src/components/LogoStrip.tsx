import novitasLogo from "@/assets/logo (3).png";
import heroLogo from "@/assets/logo (2).png";
import qrLogo from "@/assets/logo (1).png";

const LogoStrip = () => {
  const logos = [
    { src: novitasLogo, alt: "Novitas logo" },
    { src: heroLogo, alt: "Symposium crest" },
    { src: qrLogo, alt: "Registration QR" },
  ];

  return (
    <section className="relative py-10 md:py-14">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-card/20 to-background" />
      <div className="container mx-auto px-4 relative">
        <div className="rounded-2xl border border-white/10 bg-card/40 backdrop-blur-xl px-6 py-6 md:py-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 md:w-20 bg-border/60" />
            <p className="text-center text-xs tracking-[0.35em] uppercase text-accent">
              Association With
            </p>
            <div className="h-px w-12 md:w-20 bg-border/60" />
          </div>
        
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {logos.map((logo) => (
              <div
                key={logo.alt}
                className="group flex items-center justify-center rounded-2xl  p-5 transition-transform duration-300 hover:scale-[1.03] hover:border-white/20"
              >
                <div className="flex items-center justify-center h-24 w-24 md:h-28 md:w-28 rounded-full bg-white ring-1 ring-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-16 w-16 md:h-20 md:w-20 object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
            <div className="mb-6 rounded-xl border border-white/10 bg-background/30 px-4 py-4 text-center">
            <p className="text-xs tracking-[0.28em] uppercase text-secondary mb-3">
              Staff Coordinators
            </p>
            <p className="text-sm text-foreground">Ms.J.Maheswari AP/CSE</p>
            <p className="text-sm text-muted-foreground mb-2">Ph: 9150509038</p>
            <p className="text-sm text-foreground">Ms.P.Vimala AP/CSE</p>
            <p className="text-sm text-muted-foreground">Ph: 9789511939</p>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Three marks of the symposium, curated for official use.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;
