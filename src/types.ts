export interface Job {
  id: string;
  title: string;
  brand: string;
  property: string;
  location: string;
  address: string;
  department: string;
  type: string;
  posted: string;
  shortDescription: string;
  description: string[];
  responsibilities: string[];
  qualifications: string[];
  skills: string[];
  benefits: string[];
}

export interface Room {
  id: string;
  name: string;
  category: 'room' | 'suite';
  image: string;
  size: string;
  occupancy: number;
  bed: string;
  view: string;
  amenities: string[];
  description: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  description: string;
  chef?: string;
  cuisine: string;
  phone: string;
  dressCode: string;
  hours: {
    days: string;
    times: string[];
  }[];
  image: string;
}

export interface EventVenue {
  id: string;
  name: string;
  capacity: number;
  size: string;
  description: string;
  image: string;
}

export interface Attraction {
  id: string;
  name: string;
  address: string;
  distance?: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
}
