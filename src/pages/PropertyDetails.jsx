import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bed, Bath, Ruler, MapPin, ArrowLeft } from "lucide-react";
import GallerySlider from "../components/GallerySlider";
import LikeButton from "../components/LikeButton";
import { getPropertyById, INR } from "../data/properties";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = getPropertyById(id);

  const [liked, setLiked] = React.useState(false);

  if (!property) {
    return (
      <div className="min-h-[70vh] grid place-items-center text-center">
        <div>
          <p className="text-2xl font-semibold">Property not found</p>
          <Link to="/properties" className="text-pink-600 hover:underline mt-2 inline-block">
            ← Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const { title, location, gallery, image, bedrooms, bathrooms, area, discountedPrice, price, amenities, description } =
    property;

  const images = gallery?.length ? gallery : [image].filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-pink-600">
            <ArrowLeft className="w-4 h-4" /> Back to Properties
          </Link>

          <LikeButton liked={liked} onToggle={() => setLiked((v) => !v)} />
        </div>

        {/* Title + Location + Price */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
          <div className="flex items-center text-gray-600 dark:text-gray-300 mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{location}</span>
          </div>
          <div className="mt-3">
            {price && <span className="text-gray-500 dark:text-gray-400 line-through mr-2">{INR(price)}</span>}
            {discountedPrice && (
              <span className="text-2xl font-extrabold text-pink-600 dark:text-pink-400">{INR(discountedPrice)}</span>
            )}
          </div>
        </div>

        {/* Gallery */}
        <GallerySlider images={images} />

        {/* Quick facts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow">
            <div className="text-xs text-gray-500">Bedrooms</div>
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Bed className="w-5 h-5" /> {bedrooms || 0}
            </div>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow">
            <div className="text-xs text-gray-500">Bathrooms</div>
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Bath className="w-5 h-5" /> {bathrooms || 0}
            </div>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow">
            <div className="text-xs text-gray-500">Area</div>
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Ruler className="w-5 h-5" /> {area}
            </div>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow">
            <div className="text-xs text-gray-500">Type</div>
            <div className="text-lg font-semibold">{property.type}</div>
          </div>
        </div>

        {/* Description + Amenities */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="md:col-span-2 bg-white dark:bg-dark-800 rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-3">About this property</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{description}</p>
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {(amenities || []).map((a, i) => (
                <span key={i} className="text-xs px-3 py-1 rounded-full bg-pink-50 text-pink-600 dark:bg-dark-700 dark:text-pink-300">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Map + Contact */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white dark:bg-dark-800 rounded-xl p-4 shadow">
            <h3 className="text-lg font-semibold mb-3">Location</h3>
            <div className="rounded-lg overflow-hidden">
              <iframe
                title="map"
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`}
              />
            </div>
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-xl p-6 shadow flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Interested in this property?</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Share your contact and our advisor will assist you with site visit and loan options.
              </p>
            </div>
            <div className="mt-4 grid gap-3">
              <input
                placeholder="Your Name"
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-dark-600 bg-white dark:bg-dark-700"
              />
              <input
                placeholder="Phone / Email"
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-dark-600 bg-white dark:bg-dark-700"
              />
              <button className="bg-pink-600 hover:bg-pink-700 text-white py-2.5 rounded-lg transition">
                Request Callback
              </button>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link to="/properties" className="text-pink-600 hover:underline">
            ← Back to Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
