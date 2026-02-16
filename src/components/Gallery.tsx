import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import imageOne from "@/assets/1 (1).jpeg";
import imageTwo from "@/assets/1 (2).jpeg";
import videoOne from "@/assets/1 (1).mp4";
import videoTwo from "@/assets/1 (2).mp4";
import videoThree from "@/assets/1 (3).mp4";

const galleryItems = [
  {
    id: "video-1",
    title: "Team Energy",
    type: "video",
    src: videoThree,
    className: "md:col-span-3 md:row-span-2",
  },
  {
    id: "image-1",
    title: "Cosplay Focus",
    type: "image",
    src: imageOne,
    className: "md:col-span-3",
  },
  {
    id: "video-2",
    title: "Stage Moments",
    type: "video",
    src: videoTwo,
    className: "md:col-span-2",
  },
  {
    id: "image-2",
    title: "Creative Sparks",
    type: "image",
    src: imageTwo,
    className: "md:col-span-2",
  },
  {
    id: "video-3",
    title: "Arena Highlights",
    type: "video",
    src: videoOne,
    className: "md:col-span-2",
  },
];

const Gallery = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-2">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Memories of <span className="text-accent text-glow-flame">Battle</span>
          </h2>
          <div className="katana-line w-48 mx-auto" />
        </motion.div>

        <div className="grid gap-4 md:grid-cols-6 auto-rows-[180px] md:auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 backdrop-blur-xl ${item.className}`}
            >
              {item.type === "video" ? (
                <video
                  className="h-full w-full object-cover"
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  className="h-full w-full object-cover"
                  src={item.src}
                  alt={item.title}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-sm md:text-base font-bold text-white/90">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
