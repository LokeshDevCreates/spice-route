import type { Dish, Testimonial, GalleryImage, DiningExperience } from "@/types";

export const dishes: Dish[] = [
  {
    id: "1",
    name: "Butter Chicken",
    description:
      "Tender tandoor-roasted chicken simmered in a velvety tomato-cream sauce with aromatic spices. Our signature dish crafted over 24 hours.",
    price: "₹1,850",
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80",
    badge: "Chef's Favourite",
    spiceLevel: 2,
    isVegetarian: false,
  },
  {
    id: "2",
    name: "Hyderabadi Biryani",
    description:
      "Royal Dum-cooked Basmati rice layered with succulent meat, saffron milk, caramelized onions, and secret spice blends from the Nizams' kitchens.",
    price: "₹2,100",
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    badge: "Award Winning",
    spiceLevel: 2,
    isVegetarian: false,
  },
  {
    id: "3",
    name: "Paneer Tikka",
    description:
      "Marinated cottage cheese cubes in yogurt and spices, char-grilled in our clay tandoor. Served with mint chutney and fresh naan.",
    price: "₹1,450",
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80",
    badge: "Vegetarian Delight",
    spiceLevel: 1,
    isVegetarian: true,
  },
  {
    id: "4",
    name: "Tandoori Platter",
    description:
      "A regal selection of tandoor-kissed meats — seekh kebab, chicken tikka, and lamb chops — accompanied by mint raita and charred lemon.",
    price: "₹2,800",
    category: "Platters",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    badge: "Signature Platter",
    spiceLevel: 2,
    isVegetarian: false,
  },
  {
    id: "5",
    name: "Gulab Jamun Cheesecake",
    description:
      "A modern Indian fusion dessert — classic New York cheesecake infused with rose water, saffron, and topped with warm gulab jamun.",
    price: "₹850",
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    badge: "Chef's Creation",
    isVegetarian: true,
  },
  {
    id: "6",
    name: "Dal Makhani",
    description:
      "Black lentils slow-cooked overnight with tomatoes, cream, and butter. Finished with a whisper of fenugreek and served with ghee-brushed roti.",
    price: "₹1,200",
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
    spiceLevel: 1,
    isVegetarian: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    role: "Food Blogger & Critic",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    review:
      "Spice Route has redefined Indian fine dining for me. Every dish is a masterpiece — the Hyderabadi Biryani transported me straight to the Nizam's palace. The ambience is intoxicatingly beautiful.",
    date: "December 2024",
  },
  {
    id: "2",
    name: "James Whitfield",
    role: "Travel Writer, London",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
    review:
      "Having dined at Michelin-starred restaurants across three continents, Spice Route stands among my finest experiences. The Butter Chicken alone is worth the journey from London.",
    date: "January 2025",
  },
  {
    id: "3",
    name: "Ananya Krishnan",
    role: "Chef & Culinary Consultant",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    rating: 5,
    review:
      "As a chef myself, I rarely get impressed. But Chef Rajan's interpretation of Indian classics with modern techniques is nothing short of genius. The Tandoori Platter was perfectly executed.",
    date: "November 2024",
  },
  {
    id: "4",
    name: "Rahul Mehta",
    role: "CEO, Tech Ventures",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
    review:
      "We hosted our company's annual gala at Spice Route and it was absolutely flawless. The private dining experience, the curated menu, the impeccable service — our clients were truly blown away.",
    date: "October 2024",
  },
  {
    id: "5",
    name: "Sophie Laurent",
    role: "Michelin Guide Inspector",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    review:
      "The fusion desserts at Spice Route deserve special recognition. The Gulab Jamun Cheesecake is one of the most creative and delicious desserts I've encountered in my decade of food criticism.",
    date: "December 2024",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Elegant restaurant interior with warm golden lighting and ornate decor",
    category: "interior",
    width: 800,
    height: 600,
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80",
    alt: "Beautifully plated butter chicken with garnish",
    category: "food",
    width: 800,
    height: 900,
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80",
    alt: "Executive chef plating a signature dish",
    category: "chef",
    width: 800,
    height: 700,
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Intimate dining setup with candles and fresh flowers",
    category: "interior",
    width: 800,
    height: 600,
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    alt: "Fragrant Hyderabadi Biryani served in traditional copper dum pot",
    category: "food",
    width: 800,
    height: 800,
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80",
    alt: "Golden paneer tikka skewers fresh from the tandoor",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    alt: "Artisan Indian dessert with rose petals and gold leaf",
    category: "food",
    width: 800,
    height: 700,
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    alt: "Rooftop dining terrace under the stars",
    category: "interior",
    width: 800,
    height: 900,
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
    alt: "Master chef in action at the open kitchen",
    category: "chef",
    width: 800,
    height: 600,
  },
];

export const diningExperiences: DiningExperience[] = [
  {
    id: "1",
    title: "The Main Dining Hall",
    description:
      "An opulent space for 80 guests with live sitar music evenings every Friday and Saturday.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    icon: "🏛️",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "2",
    title: "Rooftop Terrace",
    description:
      "Dine under the stars on our panoramic rooftop terrace with city skyline views.",
    image:
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    icon: "🌙",
  },
  {
    id: "3",
    title: "Private Dining Suites",
    description:
      "Intimate suites for 8-20 guests. Perfect for proposals, celebrations, and corporate events.",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    icon: "🕯️",
  },
  {
    id: "4",
    title: "Live Music Evenings",
    description:
      "Classical Indian instrumental performances every evening, setting the perfect mood.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
    icon: "🎵",
  },
  {
    id: "5",
    title: "The Chef's Table",
    description:
      "An exclusive 6-course tasting menu experience with personalized attention from our Executive Chef.",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80",
    icon: "👨‍🍳",
    colSpan: 2,
    rowSpan: 1,
  },
];
