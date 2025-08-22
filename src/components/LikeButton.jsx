import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const burst = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1.6, opacity: 0.15, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { scale: 0, opacity: 0, transition: { duration: 0.2 } },
};

export default function LikeButton({ liked = false, onToggle }) {
  const [flash, setFlash] = useState(false);
  const tapTimer = useRef(null);

  const handleClick = () => {
    // single tap toggle
    onToggle?.();
    setFlash(true);
    setTimeout(() => setFlash(false), 250);
  };

  const handleDoubleTap = () => {
    // force like on double tap
    if (!liked) onToggle?.();
    setFlash(true);
    setTimeout(() => setFlash(false), 250);
  };

  // simple double-tap detector
  const onPointerDown = () => {
    const now = Date.now();
    if (tapTimer.current && now - tapTimer.current < 300) {
      handleDoubleTap();
      tapTimer.current = null;
    } else {
      tapTimer.current = now;
      setTimeout(() => (tapTimer.current = null), 350);
    }
  };

  return (
    <div className="relative inline-flex items-center" onPointerDown={onPointerDown}>
      <AnimatePresence>{flash && <motion.span className="absolute inset-0 rounded-full bg-pink-500" {...burst} />}</AnimatePresence>
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.08 }}
        onClick={handleClick}
        aria-label={liked ? "Unlike" : "Like"}
        className={`p-2 rounded-full bg-white/90 dark:bg-dark-700 shadow transition ${
          liked ? "text-pink-600" : "text-gray-600 dark:text-gray-300"
        }`}
      >
        <motion.span
          initial={false}
          animate={{ scale: liked ? 1.2 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="grid place-items-center"
        >
          <Heart className={`w-5 h-5 ${liked ? "fill-pink-600" : ""}`} />
        </motion.span>
      </motion.button>
    </div>
  );
}
