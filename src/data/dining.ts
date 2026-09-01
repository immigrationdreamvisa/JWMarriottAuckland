import { Restaurant } from "../types";
import { HOTEL_INFO } from "./hotel";

export const RESTAURANTS: Restaurant[] = [
  {
    id: "trivet",
    name: "TRIVET",
    category: "International",
    description: "Signature restaurant celebrating Aotearoa's multicultural spirit through global techniques and local ingredients.",
    chef: "Chef Wallace",
    cuisine: "Polynesian-inspired / International / New Zealand produce",
    phone: HOTEL_INFO.contacts.trivet,
    dressCode: "Smart Casual",
    image: "https://images.unsplash.com/photo-1414235077428-338988a2e8c0?w=1200&q=85&auto=format&fit=crop",
    hours: [
      {
        days: "Monday–Thursday & Sunday",
        times: ["6:30 AM–10:30 AM", "12:00 PM–3:00 PM", "5:00 PM–9:00 PM"]
      },
      {
        days: "Friday–Saturday",
        times: ["6:30 AM–10:30 AM", "12:00 PM–3:00 PM", "5:00 PM–10:00 PM"]
      }
    ]
  },
  {
    id: "forum-bar",
    name: "FORUM BAR",
    category: "Lobby Bar",
    description: "Elegant lobby bar serving barista-crafted coffee and artisanal bites by day, and handcrafted cocktails and fine wines by evening.",
    cuisine: "Light Bites & Cocktails",
    phone: HOTEL_INFO.contacts.forum,
    dressCode: "Smart Casual",
    image: "https://images.unsplash.com/photo-1574096079513-d8259312b78a?w=1200&q=85&auto=format&fit=crop",
    hours: [
      {
        days: "Every day",
        times: ["7:00 AM–11:00 PM"]
      }
    ]
  },
  {
    id: "kureta",
    name: "KURETA",
    category: "Japanese",
    description: "An authentic and elevated Teppan dining experience.",
    cuisine: "Japanese Teppan",
    phone: HOTEL_INFO.contacts.kureta,
    dressCode: "Smart Casual",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&q=85&auto=format&fit=crop",
    hours: [
      {
        days: "Tuesday–Saturday",
        times: ["5:30 PM–10:00 PM"]
      }
    ]
  }
];
