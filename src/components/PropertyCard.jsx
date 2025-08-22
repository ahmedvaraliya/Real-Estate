import React from "react";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import LikeButton from "./LikeButton";
import { INR } from "../data/properties";

export default function PropertyCard({ property, liked = false, onToggleLike }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-dark-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative">
        <img src={property.image} alt={property.title} className="w-full h-64 object-cover" />
        {property.featured && (
          <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            Featured
          </div>
        )}
        <div className="absolute top-4 right-4">
          <LikeButton liked={liked} onToggle={() => onToggleLike?.(property.id)} />
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{property.title}</h3>
          <span className="bg-pink-100 dark:bg-dark-700 text-pink-600 dark:text-pink-400 text-xs px-2 py-1 rounded">
            {property.type}
          </span>
        </div>

        <div className="flex items-center text-gray-600 dark:text-gray-400 mt-2 mb-3">
          <MapPin className="w-4 h-4 mr-1 shrink-0" />
          <span className="text-sm truncate">{property.location}</span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
          {property.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            {property.price && (
              <span className="text-gray-500 dark:text-gray-400 line-through mr-2">
                {INR(property.price)}
              </span>
            )}
            {property.discountedPrice && (
              <span className="text-xl font-bold text-pink-600 dark:text-pink-400">
                {INR(property.discountedPrice)}
              </span>
            )}
          </div>
          {property.area && <span className="text-gray-600 dark:text-gray-300">{property.area}</span>}
        </div>

        <div className="flex justify-between border-t border-gray-200 dark:border-dark-600 pt-4">
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Bed className="w-5 h-5 mr-1" />
            <span>{property.bedrooms || 0}</span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Bath className="w-5 h-5 mr-1" />
            <span>{property.bathrooms || 0}</span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Ruler className="w-5 h-5 mr-1" />
            <span>{property.area || "-"}</span>
          </div>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="mt-5 block w-full text-center bg-pink-500 hover:bg-pink-600 text-white py-2.5 px-4 rounded-lg transition-colors"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
