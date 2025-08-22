import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const services = [
  {
    title: "Property Selling",
    description:
      "We help you sell your property faster with professional marketing and trusted buyers.",
    images: [
      "https://source.unsplash.com/800x400/?house",
      "https://source.unsplash.com/800x400/?villa",
      "https://source.unsplash.com/800x400/?apartment",
    ],
  },
  {
    title: "Property Buying",
    description:
      "Find your dream home with us. We bring the best properties available in your city.",
    images: [
      "https://source.unsplash.com/800x400/?real-estate",
      "https://source.unsplash.com/800x400/?luxury-home",
      "https://source.unsplash.com/800x400/?modern-house",
    ],
  },
  {
    title: "Property Renting",
    description:
      "Looking to rent? We offer affordable and luxury rental options in prime locations.",
    images: [
      "https://source.unsplash.com/800x400/?rent",
      "https://source.unsplash.com/800x400/?apartment,interior",
      "https://source.unsplash.com/800x400/?home,room",
    ],
  },
  {
    title: "Commercial Spaces",
    description:
      "Explore office spaces, shops, and commercial properties tailored to your business.",
    images: [
      "https://source.unsplash.com/800x400/?office",
      "https://source.unsplash.com/800x400/?building",
      "https://source.unsplash.com/800x400/?workspace",
    ],
  },
  {
    title: "Property Management",
    description:
      "We manage properties on your behalf – from tenants to maintenance.",
    images: [
      "https://source.unsplash.com/800x400/?management",
      "https://source.unsplash.com/800x400/?meeting",
      "https://source.unsplash.com/800x400/?apartment,people",
    ],
  },
  {
    title: "Legal Assistance",
    description:
      "Get end-to-end support for property registration, agreements, and legal formalities.",
    images: [
      "https://source.unsplash.com/800x400/?law",
      "https://source.unsplash.com/800x400/?document",
      "https://source.unsplash.com/800x400/?contract",
    ],
  },
];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 dark:from-dark-800 dark:to-dark-900 py-16 px-6 text-center">
      <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">
        Our Services
      </h2>

      {/* Service Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="relative group p-8 rounded-2xl shadow-lg bg-white dark:bg-dark-700 text-gray-800 dark:text-gray-200 cursor-pointer overflow-hidden"
            whileHover={{ scale: 1.05 }}
          >
            {/* Before/After hover animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 opacity-0 group-hover:opacity-20 transition-all duration-500"></div>

            <h3 className="text-2xl font-semibold mb-4 relative z-10">
              {service.title}
            </h3>
            <p className="text-sm opacity-80 relative z-10">
              {service.description.substring(0, 70)}...
            </p>

            <button
              onClick={() => setSelectedService(service)}
              className="mt-6 relative z-10 px-5 py-2 rounded-full bg-pink-500 text-white font-medium shadow-md hover:bg-pink-600 transition"
            >
              Learn More
            </button>
          </motion.div>
        ))}
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-dark-800 p-8 rounded-2xl w-[90%] md:w-[60%] max-h-[90vh] overflow-y-auto relative"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 text-gray-700 dark:text-gray-300 hover:text-red-500"
              >
                ✕
              </button>

              <motion.h3
                className="text-3xl font-bold mb-4 text-gray-900 dark:text-white"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {selectedService.title}
              </motion.h3>

              <motion.p
                className="text-gray-700 dark:text-gray-300 mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {selectedService.description}
              </motion.p>

              {/* Slider inside modal */}
              <Slider {...sliderSettings}>
                {selectedService.images.map((img, idx) => (
                  <div key={idx}>
                    <img
                      src={img}
                      alt="service"
                      className="rounded-xl w-full h-64 object-cover"
                    />
                  </div>
                ))}
              </Slider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServicesPage;
