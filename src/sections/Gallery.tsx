import { motion } from "framer-motion";
import Container from "../components/Container";
import type { ThemeProps } from "../types/theme";

const galleryImages = [
  { src: "/gallery1.webp", label: "Minimalist Interface Study" },
  { src: "/mobile-product.webp", label: "Mobile Product Concept" },
  { src: "/gallery3.jpg", label: "Typography & Grid Exploration" },
  { src: "/gallery4.webp", label: "Visual Design Study" },
];

function Gallery({ darkMode }: ThemeProps) {
  const cardSurface = darkMode
    ? "bg-[#1A1A1A] bento-card-dark text-white"
    : "bg-[#DCDCDC] bento-card-light text-[#111111]";
  const subText = darkMode ? "text-white/60" : "text-black/60";

  return (
    <section id="gallery" className="py-3 sm:py-5">
      <Container>
        <div className="rounded-[38px] bg-[#0B0B0B] p-2.5 sm:rounded-[44px] sm:p-3.5">
          <div
            className={`mb-2.5 flex flex-col justify-between gap-4 rounded-[28px] p-7 sm:mb-3 sm:flex-row sm:items-end sm:p-10 ${cardSurface}`}
          >
            <div>
              <p className={`text-xs font-medium ${subText}`}>Visual Archive</p>
              <h2 className="font-mono-display mt-2 text-2xl font-bold uppercase tracking-wide sm:text-4xl">
                UI &amp; DESIGN GALLERY
              </h2>
            </div>

            <p className={`max-w-md text-sm leading-7 ${subText}`}>
              Selected interface concepts, visual experiments, and development
              snapshots.
            </p>
          </div>

          <div className="overflow-x-auto pb-1 scrollbar-hide">
            <div className="flex w-max gap-2.5 sm:gap-3">
              {galleryImages.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className={`group relative overflow-hidden rounded-[28px] p-3 ${cardSurface}`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-[340px] w-[270px] rounded-[20px] object-cover transition duration-700 group-hover:scale-105 sm:h-[400px] sm:w-[340px]"
                  />
                  <p className="font-mono-display mt-3 px-2 text-xs uppercase tracking-wider">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Gallery;