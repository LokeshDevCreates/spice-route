export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  badge?: string;
  spiceLevel?: 1 | 2 | 3;
  isVegetarian?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "food" | "interior" | "chef" | "events";
  width: number;
  height: number;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  occasion?: string;
  specialRequests?: string;
}

export interface DiningExperience {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  colSpan?: number;
  rowSpan?: number;
}
