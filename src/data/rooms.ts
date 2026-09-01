import { Room } from "../types";

export const ROOMS: Room[] = [
  {
    id: "guest-room",
    name: "Guest Room",
    category: "room",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
    size: "36m²",
    occupancy: 2,
    bed: "1 King or 2 Double",
    view: "City View",
    amenities: ["Workspace", "High-speed Wi-Fi", "Coffee/tea maker", "Luxury bedding"],
    description: "Experience modern luxury in our thoughtfully designed guest rooms featuring contemporary décor and calming Aotearoa-inspired touches."
  },
  {
    id: "executive-room",
    name: "Executive Room",
    category: "room",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
    size: "38m²",
    occupancy: 2,
    bed: "1 King",
    view: "City or Harbour View",
    amenities: ["Executive Lounge Access", "Workspace", "High-speed Wi-Fi", "Premium bath amenities"],
    description: "Elevate your stay with our Executive Rooms, offering stunning views and exclusive access to the Executive Lounge for complimentary breakfast and evening hors d'oeuvres."
  },
  {
    id: "deluxe-city-view-room",
    name: "Deluxe City View Room",
    category: "room",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop",
    size: "38m²",
    occupancy: 2,
    bed: "1 King or 2 Double",
    view: "Premium City View",
    amenities: ["Corner room", "High-speed Wi-Fi", "Espresso machine", "Luxury bedding"],
    description: "Take in sweeping views of the Auckland skyline from our Deluxe City View Rooms, featuring abundant natural light and premium corner positioning for a truly memorable stay."
  },
  {
    id: "family-connecting-room",
    name: "Family Connecting Room",
    category: "room",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2070&auto=format&fit=crop",
    size: "72m²",
    occupancy: 4,
    bed: "1 King and 2 Double",
    view: "City View",
    amenities: ["Connecting doors", "Two bathrooms", "Spacious layout", "Child-friendly amenities"],
    description: "Perfect for family getaways, our guaranteed connecting rooms provide the ideal balance of togetherness and privacy, offering expansive space and tailored amenities for all ages."
  }
];

export const SUITES: Room[] = [
  {
    id: "ambassador-suite",
    name: "Ambassador Suite",
    category: "suite",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    size: "97sqm / 1044sqft",
    occupancy: 3,
    bed: "1 King",
    view: "City View",
    amenities: ["Executive Lounge Access", "Open-plan living", "Dining area", "Fitness equipment"],
    description: "Discover elevated living in the Ambassador Suite, featuring expansive open-plan spaces, natural textures, and thoughtful wellness touches for a truly restorative stay."
  },
  {
    id: "governor-suite",
    name: "Governor Suite",
    category: "suite",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    size: "171m²",
    occupancy: 4,
    bed: "1 King, 1 Queen",
    view: "Panoramic City View",
    amenities: ["2 Bedrooms", "Fully equipped kitchen", "Expansive living areas", "Executive Lounge Access"],
    description: "The pinnacle of luxury in Auckland. Our Governor Suite offers unparalleled space, panoramic city views, and extraordinary amenities for the most discerning travelers."
  }
];
