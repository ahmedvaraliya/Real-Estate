import React from "react";
import { motion } from "framer-motion";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Home,
  Building,
  MapPin,
  Phone,
  Mail,
  ArrowRight
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", icon: <Home className="w-4 h-4" />, path: "/" },
    { name: "Properties", icon: <Building className="w-4 h-4" />, path: "/properties" },
    { name: "Locations", icon: <MapPin className="w-4 h-4" />, path: "/locations" },
    { name: "Contact", icon: <Phone className="w-4 h-4" />, path: "/contact" }
  ];

  const contactInfo = [
    { icon: <Phone className="w-5 h-5" />, text: "+91 98765 43210" },
    { icon: <Mail className="w-5 h-5" />, text: "info@propertydekho.com" },
    { icon: <MapPin className="w-5 h-5" />, text: "Mumbai, India" }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gradient-to-b from-dark-800 to-dark-900 text-white pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center mr-3">
              <Home className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
              Real State
            </h3>
          </div>
          <p className="text-gray-300 mb-4">
            Your trusted partner in finding dream properties across India.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ 
                  y: -5,
                  scale: 1.1,
                  color: "#FF85A2"
                }}
                className="text-gray-400 hover:text-pink-500 transition-colors"
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-bold mb-6 relative pb-2 text-white">
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-pink-500 rounded-full"></span>
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link, index) => (
              <motion.li
                key={index}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a
                  href={link.path}
                  className="flex items-center text-gray-300 hover:text-pink-400 transition-colors"
                >
                  <span className="mr-2">{link.icon}</span>
                  {link.name}
                  <ArrowRight className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-bold mb-6 relative pb-2 text-white">
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-pink-500 rounded-full"></span>
            Contact Us
          </h4>
          <ul className="space-y-4">
            {contactInfo.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-start"
              >
                <span className="text-pink-400 mr-3 mt-0.5">{item.icon}</span>
                <span className="text-gray-300">{item.text}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-bold mb-6 relative pb-2 text-white">
            <span className="absolute bottom-0 left-0 w-12 h-1 bg-pink-500 rounded-full"></span>
            Newsletter
          </h4>
          <p className="text-gray-300 mb-4">
            Subscribe to get updates on new properties.
          </p>
          <form className="flex flex-col space-y-4">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-lg bg-dark-700 border border-dark-600 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 text-white outline-none transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-pink-500/20 transition-all"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: true }}
        className="mt-16 pt-6 border-t border-dark-700 text-center text-gray-400 text-sm"
      >
        <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-6">
          <span>&copy; {new Date().getFullYear()} Real State. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;