import React, { useState } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const citiesData = [
  {
    name: "Mumbai",
    locations: [
      { name: "Andheri", img: "/images/mumbai-andheri.jpg", type: "Sale" },
      { name: "Versova", img: "/images/mumbai-versova.jpg", type: "Rent" },
      {
        name: "Jogeshwari",
        img: "/images/mumbai-jogeshwari.jpg",
        type: "Sale",
      },
      { name: "Bandra", img: "/images/mumbai-bandra.jpg", type: "Rent" },
      { name: "Palghar", img: "/images/mumbai-palghar.jpg", type: "Sale" },
    ],
  },
  {
    name: "Delhi",
    locations: [
      { name: "Connaught Place", img: "/images/delhi-cp.jpg", type: "Sale" },
      { name: "Karol Bagh", img: "/images/delhi-karolbagh.jpg", type: "Rent" },
      { name: "Rohini", img: "/images/delhi-rohini.jpg", type: "Sale" },
      { name: "Saket", img: "/images/delhi-saket.jpg", type: "Rent" },
    ],
  },
  {
    name: "Gujarat",
    locations: [
      { name: "Ahmedabad", img: "/images/guj-ahmedabad.jpg", type: "Sale" },
      { name: "Surat", img: "/images/guj-surat.jpg", type: "Rent" },
      { name: "Vadodara", img: "/images/guj-vadodara.jpg", type: "Sale" },
      { name: "Rajkot", img: "/images/guj-rajkot.jpg", type: "Rent" },
    ],
  },
];

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

const Home = () => {
  // State to open gallery modal and start index for slider
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  // State for city details modal
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  // Gallery slider settings
  const gallerySliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: galleryStartIndex,
    arrows: true,
  };

  // Property slider settings
  const propertySliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // Example property images
  const propertyImages = [
    "/images/house1.jpg",
    "/images/house2.jpg",
    "/images/house3.jpg",
    "/images/house4.jpg",
    "/images/house5.jpg",
    "/images/house6.jpg",
    "/images/house7.jpg",
  ];

  const featuredProperties = [
    { img: "/images/f1.jpg", title: "Luxury Villa", price: "$250,000" },
    { img: "/images/f2.jpg", title: "Modern Apartment", price: "$120,000" },
    { img: "/images/f3.jpg", title: "Beach House", price: "$300,000" },
    { img: "/images/f4.jpg", title: "Mountain Cabin", price: "$200,000" },
    { img: "/images/f5.jpg", title: "Urban Loft", price: "$150,000" },
    { img: "/images/f6.jpg", title: "Classic Mansion", price: "$500,000" },
  ];

  const testimonials = [
    {
      name: "Amit Sharma",
      review: "Apex made my dream home a reality!",
      img: "/images/client1.jpg",
    },
    {
      name: "Priya Verma",
      review: "Professional and quick service.",
      img: "/images/client2.jpg",
    },
    {
      name: "Rahul Mehta",
      review: "Best real estate experience ever!",
      img: "/images/client3.jpg",
    },
  ];

  // Open gallery modal on image click
  const openGallerySlider = (index) => {
    setGalleryStartIndex(index);
    setGalleryModalOpen(true);
  };

  // Open city modal on button click
  const openCityModal = (city) => {
    setSelectedCity(city);
    setCityModalOpen(true);
  };

  return (
    <div className="bg-pink-50 text-gray-800 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-200 to-pink-400 text-white pt-40 pb-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold"
        >
          Welcome to <span className="text-pink-900">Apex Real Estate</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg"
        >
          Your dream home awaits. Explore our best properties today.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 px-6 py-3 bg-white text-pink-600 font-bold rounded shadow-lg hover:bg-pink-100"
        >
          Book Now
        </motion.button>
      </section>

      {/* Property Slider */}
      <section className="py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Our Top Listings
        </h2>
        <Slider {...propertySliderSettings}>
          {propertyImages.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-2"
            >
              <img
                src={img}
                alt="Property"
                className="rounded-lg shadow-lg w-full h-60 object-cover"
              />
            </motion.div>
          ))}
        </Slider>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Apex</h2>
        <div className="grid md:grid-cols-3 gap-6 px-6">
          {[
            {
              title: "Trusted Agents",
              desc: "Experienced professionals for your needs.",
            },
            {
              title: "Best Prices",
              desc: "Get the best deals on every property.",
            },
            {
              title: "Quick Process",
              desc: "Fast and hassle-free buying experience.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-pink-100 p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cities & Locations Section */}
      <section className="cities-section py-12">
        <div className="container mx-auto px-6">
          {citiesData.map((city, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold mb-6">{city.name}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {city.locations.map((loc, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden"
                  >
                    <img
                      src={loc.img}
                      alt={loc.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4 text-center">
                      <h5 className="font-bold">{loc.name}</h5>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-4">
                <button
                  onClick={() => openCityModal(city)}
                  className="px-6 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 font-semibold"
                >
                  View {city.name} Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12 px-6 bg-pink-50">
        <h2 className="text-3xl font-bold text-center mb-8">
          Featured Properties
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProperties.map((property, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={property.img}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">{property.title}</h3>
                <p className="text-pink-600 font-semibold">{property.price}</p>
                <button className="mt-4 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-pink-100 p-6 rounded-lg shadow-lg text-center"
            >
              <img
                src={test.img}
                alt={test.name}
                className="w-16 h-16 rounded-full mx-auto mb-4"
              />
              <p>"{test.review}"</p>
              <h4 className="mt-2 font-bold">{test.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Image Gallery */}
      <section className="gallery-section py-12 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-6">Image Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="rounded-lg shadow-lg w-full h-40 object-cover cursor-pointer"
                  onClick={() => openGallerySlider(i)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-pink-200 to-pink-400 text-white py-12 text-center">
        <h2 className="text-3xl font-bold">Ready to Find Your Dream Home?</h2>
        <p className="mt-2">Contact us today and let's make it happen!</p>
        <button className="mt-4 px-6 py-3 bg-white text-pink-600 font-bold rounded shadow-lg hover:bg-pink-100">
          Book Now
        </button>
      </section>

      {/* Modal for Gallery Slider */}
      {galleryModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setGalleryModalOpen(false)}
        >
          <div
            className="bg-white rounded p-4 relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-xl font-bold hover:text-pink-600"
              onClick={() => setGalleryModalOpen(false)}
            >
              &times;
            </button>
            <Slider {...gallerySliderSettings}>
              {galleryImages.map((img, i) => (
                <div key={i}>
                  <img
                    src={img}
                    alt={`Gallery ${i}`}
                    className="w-full max-h-[500px] object-contain rounded"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      )}

      {/* Modal for City Details */}
      {cityModalOpen && selectedCity && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 overflow-auto p-4"
          onClick={() => setCityModalOpen(false)}
        >
          <motion.div
            className="bg-white rounded-lg max-w-4xl w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute top-3 right-3 text-xl font-bold hover:text-pink-600"
              onClick={() => setCityModalOpen(false)}
            >
              &times;
            </button>
            <h2 className="text-3xl font-bold mb-6 text-center">
              {selectedCity.name} Locations
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {selectedCity.locations.map((loc, i) => (
                <div
                  key={i}
                  className="border rounded-lg overflow-hidden shadow-lg"
                >
                  <img
                    src={loc.img}
                    alt={loc.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-xl mb-2">{loc.name}</h3>
                    <button
                      className={`px-4 py-2 rounded text-white font-semibold ${
                        loc.type === "Rent"
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {loc.type}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Home;
