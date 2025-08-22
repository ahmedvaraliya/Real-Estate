// src/data/properties.js
const makeImg = (q, w = 1200, h = 800) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const INR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

const apartments = [
  {
    id: 101,
    title: "Sea View Apartment, Mumbai",
    location: "Bandra West, Mumbai",
    price: 15500000,
    discountedPrice: 13900000,
    bedrooms: 3,
    bathrooms: 2,
    area: "1200 sq ft",
    type: "Apartment",
    featured: true,
    image: makeImg("photo-1560448204-e02f11c3d0e2"),
    description:
      "Premium 3BHK with Arabian Sea view, modular kitchen, Italian marble flooring, and society clubhouse access.",
    amenities: ["Sea View", "Clubhouse", "Gym", "Power Backup", "Security"],
    gallery: [
      makeImg("photo-1600585154154-85b2e5c2f1d1", 1400, 900),
      makeImg("photo-1600585153825-7b8b6a5d7a4f", 1400, 900),
      makeImg("photo-1554995207-c18c203602cb", 1400, 900),
      makeImg("photo-1494526585095-c41746248156", 1400, 900),
    ],
  },
  {
    id: 102,
    title: "Skyline Residences, Pune",
    location: "Koregaon Park, Pune",
    price: 12000000,
    discountedPrice: 10900000,
    bedrooms: 2,
    bathrooms: 2,
    area: "980 sq ft",
    type: "Apartment",
    featured: false,
    image: makeImg("photo-1501183638710-841dd1904471"),
    description: "Corner unit with balcony, great light and cross-ventilation. Close to cafes & parks.",
    amenities: ["Balcony", "CCTV", "Reserved Parking"],
    gallery: [
      makeImg("photo-1521783988139-893cecdca7a9"),
      makeImg("photo-1524758631624-e2822e304c36"),
      makeImg("photo-1505693416388-ac5ce068fe85"),
    ],
  },
  ...Array.from({ length: 12 }).map((_, i) => ({
    id: 150 + i,
    title: `Premium Apartment #${i + 1}`,
    location: ["Andheri, Mumbai", "Hinjawadi, Pune", "Indiranagar, Bengaluru", "Noida Sec 62"][i % 4],
    price: 9000000 + i * 180000,
    discountedPrice: 8500000 + i * 150000,
    bedrooms: [1, 2, 3][i % 3],
    bathrooms: [1, 2][i % 2],
    area: `${820 + i * 18} sq ft`,
    type: "Apartment",
    featured: i % 5 === 0,
    image: makeImg(["photo-1499951360447-b19be8fe80f5", "photo-1505691938895-1758d7feb511", "photo-1554995207-c18c203602cb"][i % 3]),
    description: "Smart layout with ample storage and balcony access.",
    amenities: ["Balcony", "Lift", "Power Backup"],
    gallery: [
      makeImg("photo-1505691938895-1758d7feb511"),
      makeImg("photo-1554995207-c18c203602cb"),
      makeImg("photo-1494526585095-c41746248156"),
    ],
  })),
];

const villas = [
  {
    id: 301,
    title: "Modern Villa, Whitefield",
    location: "Whitefield, Bengaluru",
    price: 28000000,
    discountedPrice: 25000000,
    bedrooms: 4,
    bathrooms: 3,
    area: "2400 sq ft",
    type: "Villa",
    featured: true,
    image: makeImg("photo-1600585154340-be6161a56a0c"),
    description: "Private garden, deck, and plunge pool with premium furnishing.",
    amenities: ["Private Garden", "Pool", "Deck", "Modular Kitchen", "Security"],
    gallery: [
      makeImg("photo-1600585154204-4b5e5c20f64b"),
      makeImg("photo-1600585154154-85b2e5c2f1d1"),
      makeImg("photo-1502673530728-f79b4cab31b1"),
    ],
  },
  {
    id: 302,
    title: "Goa Beachside Villa",
    location: "Candolim, Goa",
    price: 35000000,
    discountedPrice: 32900000,
    bedrooms: 4,
    bathrooms: 4,
    area: "3000 sq ft",
    type: "Villa",
    featured: true,
    image: makeImg("photo-1484154218962-a197022b5858"),
    description: "Walk to beach, boho interiors, and a scenic terrace.",
    amenities: ["Near Beach", "Terrace", "Staff Quarters"],
    gallery: [
      makeImg("photo-1507089947368-19c1da9775ae"),
      makeImg("photo-1521782462922-9318be1bb3a8"),
      makeImg("photo-1494526585095-c41746248156"),
    ],
  },
  ...Array.from({ length: 6 }).map((_, i) => ({
    id: 340 + i,
    title: `Signature Villa #${i + 1}`,
    location: ["Alibaug, MH", "ECR, Chennai", "Lonavala, MH", "Khandala, MH"][i % 4],
    price: 26000000 + i * 900000,
    discountedPrice: 24500000 + i * 800000,
    bedrooms: 4,
    bathrooms: 3,
    area: `${2300 + i * 120} sq ft`,
    type: "Villa",
    featured: i % 3 === 0,
    image: makeImg(["photo-1505691723518-36a5ac3b2d52", "photo-1484154218962-a197022b5858", "photo-1502673530728-f79b4cab31b1"][i % 3]),
    description: "Open-plan living with lawn & deck for parties.",
    amenities: ["Lawn", "Deck", "Gated Security"],
    gallery: [
      makeImg("photo-1521782462922-9318be1bb3a8"),
      makeImg("photo-1494526585095-c41746248156"),
    ],
  })),
];

const plots = [
  {
    id: 401,
    title: "Corner Plot — Pune",
    location: "Wagholi, Pune",
    price: 6500000,
    discountedPrice: 6000000,
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: "2000 sq ft",
    featured: false,
    image: makeImg("photo-1528909514045-2fa4ac7a08ba"),
    description: "Gated township, 12m road, clear title.",
    amenities: ["Gated Society", "Wide Road"],
    gallery: [],
  },
  ...Array.from({ length: 5 }).map((_, i) => ({
    id: 420 + i,
    title: `Premium Plot #${i + 1}`,
    location: ["Yelahanka, Bengaluru", "Shamirpet, Hyderabad", "Dholera, Gujarat"][i % 3],
    price: 4800000 + i * 300000,
    discountedPrice: 4500000 + i * 250000,
    type: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    area: `${1800 + i * 120} sq ft`,
    featured: i % 2 === 0,
    image: makeImg(["photo-1528909514045-2fa4ac7a08ba", "photo-1597047084893-380b92700493", "photo-1501183638710-841dd1904471"][i % 3]),
    description: "Ready to register, compound & drainage done.",
    amenities: ["Compound", "Drainage"],
    gallery: [],
  })),
];

const farmhouses = [
  {
    id: 501,
    title: "Mango Grove Farmhouse",
    location: "Karjat, Maharashtra",
    price: 22000000,
    discountedPrice: 20500000,
    bedrooms: 3,
    bathrooms: 3,
    area: "5000 sq ft",
    type: "Farmhouse",
    featured: true,
    image: makeImg("photo-1505691938895-1758d7feb511"),
    description: "Fruit orchard, gazebo & plunge pool.",
    amenities: ["Orchard", "Gazebo", "Pool"],
    gallery: [
      makeImg("photo-1494526585095-c41746248156"),
      makeImg("photo-1521782462922-9318be1bb3a8"),
    ],
  },
  ...Array.from({ length: 5 }).map((_, i) => ({
    id: 520 + i,
    title: `Countryside Farmhouse #${i + 1}`,
    location: ["Wada", "Pali", "Sohna"][i % 3],
    price: 18000000 + i * 1200000,
    discountedPrice: 17000000 + i * 1100000,
    bedrooms: 3,
    bathrooms: 3,
    area: `${4800 + i * 200} sq ft`,
    type: "Farmhouse",
    featured: i % 2 === 0,
    image: makeImg(["photo-1502673530728-f79b4cab31b1", "photo-1505691723518-36a5ac3b2d52", "photo-1499951360447-b19be8fe80f5"][i % 3]),
    description: "Weekend retreat with deck & lawns.",
    amenities: ["Deck", "Lawn", "Caretaker Room"],
    gallery: [makeImg("photo-1521782462922-9318be1bb3a8")],
  })),
];

export const ALL_PROPERTIES = [...apartments, ...villas, ...plots, ...farmhouses];

export const CATEGORIES = {
  Apartment: apartments,
  Villa: villas,
  Plot: plots,
  Farmhouse: farmhouses,
};

export const getPropertyById = (id) => ALL_PROPERTIES.find((p) => String(p.id) === String(id));
