// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Home, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* <Navbar /> */}

      {/* HERO */}
      <header className="relative">
        <div
          className="bg-[url('https://images.unsplash.com/photo-1505691723518-36a5ac3b2d52?auto=format&fit=crop&w=1600&q=80')] 
                     bg-cover bg-center h-[12rem] md:h-[24rem] lg:h-[36rem] filter"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.3))",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 dark:to-black/60" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 -mt-[7rem] md:-mt-[10rem] relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl p-6 md:p-10 backdrop-blur-sm border border-white/30 dark:border-dark-700"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                  About{" "}
                  <span className="text-pink-600 dark:text-pink-400">
                    PropertyDekho
                  </span>
                </h1>
                <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">
                  We create spaces people love. From curated city apartments to
                  exclusive beachfront villas, our portfolio blends quality,
                  transparency and service — making buying & renting
                  hassle-free.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-full shadow"
                  >
                    Contact Us
                  </Link>

                  <a
                    href="#our-story"
                    className="inline-flex items-center gap-2 border border-gray-200 dark:border-dark-600 px-4 py-2 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-700 transition"
                  >
                    Learn Our Story
                  </a>
                </div>
              </div>

              <div className="hidden md:flex flex-col items-end gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 grid place-items-center rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">Trusted</div>
                    <div className="text-gray-500 dark:text-gray-400 text-xs">
                      Since 2010
                    </div>
                  </div>
                </div>

                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20 space-y-16">
        {/* Our Story */}
        <section
          id="our-story"
          className="grid md:grid-cols-2 gap-10 items-center"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1400&q=80"
              alt="Our Story"
              className="rounded-2xl shadow-xl object-cover w-full h-80 md:h-[420px]"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              PropertyDekho began with a simple idea — make finding a home
              transparent, fast, and delightful. Over a decade, we've helped
              thousands of families move into spaces that match their lifestyle.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              We partner with vetted developers, maintain strict quality checks
              and support customers through the entire purchase or rental
              journey — from viewing to paperwork.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-900/20 grid place-items-center text-pink-600">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">Quality Properties</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Vetted listings & transparent pricing
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-900/20 grid place-items-center text-pink-600">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">Customer First</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Dedicated advisors & support
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Vision / Mission */}
        <section className="grid md:grid-cols-2 gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white dark:bg-dark-800 rounded-2xl shadow p-6"
          >
            <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              To be India's most trusted real estate partner, building
              communities and unlocking value for homeowners, buyers and
              investors.
            </p>
            <div className="mt-4 flex gap-3 flex-wrap">
              <span className="text-xs px-3 py-1 rounded-full bg-pink-50 text-pink-600">
                Sustainable
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-pink-50 text-pink-600">
                Transparent
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-pink-50 text-pink-600">
                Customer-Obsessed
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white dark:bg-dark-800 rounded-2xl shadow p-6"
          >
            <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Deliver delightful property experiences by combining technology,
              deep local expertise and exceptional service — making property
              decisions easier and faster.
            </p>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="mt-8 bg-gradient-to-r from-pink-50 to-fuchsia-50 dark:from-dark-800 dark:to-dark-700 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">
                Find your perfect home with us
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Our advisors are ready to help — book a consultation or request
                a site visit today.
              </p>
            </div>

            <div className="flex gap-3 items-center">
              <Link
                to="/properties"
                className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-full shadow"
              >
                Browse Properties
              </Link>
              <Link
                to="/contact"
                className="border border-gray-200 dark:border-dark-600 px-5 py-3 rounded-full"
              >
                Request Callback
              </Link>
            </div>
          </div>
        </section>

        {/* Footer mini-contact */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-5 h-5 text-pink-600" />
              <div>
                <div className="font-semibold">Office</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Bandra West, Mumbai
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-pink-600" />
              <div className="text-sm">+91 98765 43210</div>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-pink-600" />
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  support@propertydekho.in
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              We reply within 24 hours on business days.
            </div>
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow flex flex-col justify-between">
            <div>
              <div className="font-semibold mb-2">Awards</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Best Realty 2022 — Customer Choice
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-400">
              © {new Date().getFullYear()} PropertyDekho
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
