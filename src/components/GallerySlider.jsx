import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySlider({ images = [], initial = 0 }) {
  const safeImages = useMemo(() => (images?.length ? images : []), [images]);
  const [index, setIndex] = useState(Math.min(initial, safeImages.length - 1));
  const trackRef = useRef(null);

  const prev = () => setIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
  const next = () => setIndex((i) => (i + 1) % safeImages.length);

  return (
    <div className="w-full">
      {/* Main */}
      <div className="relative overflow-hidden rounded-2xl">
        <motion.div
          ref={trackRef}
          className="flex cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            const offset = info.offset.x;
            if (offset < -60) next();
            else if (offset > 60) prev();
          }}
          animate={{ x: -index * 100 + "%" }}
          transition={{ type: "spring", stiffness: 240, damping: 28 }}
          style={{ width: `${safeImages.length * 100}%` }}
        >
          {safeImages.map((src, i) => (
            <div key={i} className="w-full basis-full shrink-0">
              <img src={src} alt={`Image ${i + 1}`} className="w-full h-[420px] md:h-[520px] object-cover" />
            </div>
          ))}
        </motion.div>

        {/* Arrows */}
        {safeImages.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-dark-700 shadow"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-dark-700 shadow"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`relative rounded-xl overflow-hidden border ${
                index === i ? "border-pink-500" : "border-transparent"
              }`}
            >
              <img src={src} alt={`Thumb ${i + 1}`} className="w-24 h-16 object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
