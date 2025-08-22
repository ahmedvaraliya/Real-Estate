import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import { CATEGORIES } from "../data/properties";

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const titleGradient = "bg-gradient-to-r from-pink-500 to-fuchsia-600 bg-clip-text text-transparent";

export default function Properties() {
  const apartments = useMemo(() => CATEGORIES.Apartment, []);
  const villas = useMemo(() => CATEGORIES.Villa, []);
  const plots = useMemo(() => CATEGORIES.Plot, []);
  const farmhouses = useMemo(() => CATEGORIES.Farmhouse, []);

  const [liked, setLiked] = useState(new Set());
  const toggleLike = (id) =>
    setLiked((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-dark-900">
      {/* <Navbar /> */}

      <motion.main initial="hidden" animate="show" className="flex-grow">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 dark:from-dark-800 dark:to-dark-700 py-16 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h1 variants={sectionFade} className="text-4xl md:text-5xl font-extrabold mb-4">
                Curated <span className="underline decoration-white/40">Properties</span> For You
              </motion.h1>
              <motion.p variants={sectionFade} className="text-lg text-white/90 max-w-2xl">
                Apartments, Villas, Plots & Farmhouses across India — handpicked listings with visuals & details.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Apartments */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 variants={sectionFade} className={`text-2xl md:text-3xl font-bold mb-6 ${titleGradient}`}>
              Apartments
            </motion.h2>
            <motion.div variants={sectionFade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {apartments.map((p) => (
                <PropertyCard key={p.id} property={p} liked={liked.has(p.id)} onToggleLike={toggleLike} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Villas */}
        <section className="py-6 md:py-12 bg-white/60 dark:bg-dark-800/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 variants={sectionFade} className={`text-2xl md:text-3xl font-bold mb-6 ${titleGradient}`}>
              Villas
            </motion.h2>
            <motion.div variants={sectionFade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {villas.map((p) => (
                <PropertyCard key={p.id} property={p} liked={liked.has(p.id)} onToggleLike={toggleLike} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Plots */}
        <section className="py-6 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 variants={sectionFade} className={`text-2xl md:text-3xl font-bold mb-6 ${titleGradient}`}>
              Plots
            </motion.h2>
            <motion.div variants={sectionFade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {plots.map((p) => (
                <PropertyCard key={p.id} property={p} liked={liked.has(p.id)} onToggleLike={toggleLike} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Farmhouses */}
        <section className="py-6 md:py-12 bg-white/60 dark:bg-dark-800/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 variants={sectionFade} className={`text-2xl md:text-3xl font-bold mb-6 ${titleGradient}`}>
              Farmhouses
            </motion.h2>
            <motion.div variants={sectionFade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {farmhouses.map((p) => (
                <PropertyCard key={p.id} property={p} liked={liked.has(p.id)} onToggleLike={toggleLike} />
              ))}
            </motion.div>
          </div>
        </section>
      </motion.main>

      <Footer />
    </div>
  );
}
