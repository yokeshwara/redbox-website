export interface DeliveryLinks {
  swiggy?: string;
  zomato?: string;
  whatsapp?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  hours: string;
  latitude: number;
  longitude: number;
  deliveryApps: string[];
  deliveryLinks: DeliveryLinks;
  deliveryTime: string;
  image: string;
  locationImage: string;
  images: string[];
  mapUrl: string;
  mapEmbedUrl?: string;
  facilities?: Array<{
    id?: string;
    name: string;
    description?: string;
    icon?: string;
    icon_url?: string;
  }>;
  reviewsData?: Array<{
    id?: string;
    customer_name: string;
    rating: number;
    review_text: string;
    display_on_website?: boolean;
    created_at?: string;
  }>;
  cuisineType?: string;
  restaurantType?: string;
  overallRating?: number;
  reviewsCount?: number;
}

export const branches: Branch[] = [
  {
    id: "anna-nagar",
    name: "RedBox Anna Nagar",
    address: "1st Floor, Anna Nagar",
    city: "Chennai",
    phone: "3457887543",
    email: "kirthi@gmail.com",
    hours: "",
    latitude: 0,
    longitude: 0,
    deliveryApps: ["Swiggy", "Zomato", "WhatsApp"],
    deliveryLinks: {
      swiggy: "https://www.swiggy.com/search?query=RedBox%20Anna%20Nagar%20Chennai",
      zomato: "https://www.zomato.com/search?query=RedBox%20Anna%20Nagar%20Chennai",
      whatsapp: "https://wa.me/919876543210?text=I%20would%20like%20to%20order%20from%20RedBox%20Anna%20Nagar",
    },
    deliveryTime: "30-45 mins",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/branch%20details%20page%20image-p0KDZ9bFw4q6BiXpylot1JEZKCiMnn.webp",
    locationImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lication-image.jfif-04QfaLJAJAAsUkIsOSngDUKMP2xmu2.jpeg",
    images: [],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1st%20Floor%2C%20Anna%20Nagar%2C%20Chennai",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.3894823370757!2d72.82765771531693!3d19.076092487202267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf27e6d9b7cd%3A0x9e9e9e9e9e9e9e9e!2sRedbox%20Restaurant!5e0!3m2!1sen!2sin!4v1234567890",
  },
];
