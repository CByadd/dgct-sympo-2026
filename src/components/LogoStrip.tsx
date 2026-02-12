import novitasLogo from "@/assets/novitas.png";
import heroLogo from "@/assets/hero-bg.png";
import qrLogo from "@/assets/qr.png";

const LogoStrip = () => {
  return (
    <section className="relative py-10 md:py-14">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-card/30 to-background" />
      <div className="container mx-auto px-4 relative">
        <div className="rounded-2xl border border-white/10 bg-card/40 backdrop-blur-xl px-6 py-6 md:py-8">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-accent mb-6">
            Associate With
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {[novitasLogo, heroLogo, qrLogo].map((logo, i) => (
              <div
                key={logo}
                className="flex items-center justify-center h-20 w-20 md:h-24 md:w-24 rounded-full border border-white/10 bg-black/20 p-2"
              >
                <img
                  src={logo}
                  alt={`Logo ${i + 1}`}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;
