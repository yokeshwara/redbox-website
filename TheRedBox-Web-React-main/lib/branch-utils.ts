import type { Branch, DeliveryLinks } from "@/lib/branches-data";

type BranchLike = Pick<
  Branch,
  "name" | "city" | "address" | "phone" | "email"
> & {
  hours?: string;
  latitude?: number;
  longitude?: number;
  deliveryTime?: string;
  image?: string;
  locationImage?: string;
  images?: string[];
  mapEmbedUrl?: string;
  mapUrl?: string;
  deliveryLinks?: DeliveryLinks;
  deliveryApps?: string[];
  facilities?: Branch["facilities"];
  reviewsData?: Branch["reviewsData"];
  cuisineType?: string;
  restaurantType?: string;
  overallRating?: number;
  reviewsCount?: number;
};

const DEFAULT_WHATSAPP_NUMBER = "919876543210";
const CLOUDINARY_BASE_URL = "https://res.cloudinary.com/dzdeqpivt/";
const DEFAULT_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/branch%20details%20page%20image-p0KDZ9bFw4q6BiXpylot1JEZKCiMnn.webp";
const DEFAULT_LOCATION_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lication-image.jfif-04QfaLJAJAAsUkIsOSngDUKMP2xmu2.jpeg";

export function buildMapsSearchUrl(address: string, city?: string) {
  const query = [address, city].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function resolveAssetUrl(value?: string | null) {
  if (!value) {
    return "";
  }

  if (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("data:")) {
    return value;
  }

  const normalized = value.startsWith("/") ? value.slice(1) : value;
  return `${CLOUDINARY_BASE_URL}${normalized}`;
}

export function extractIframeSrc(iframeHtml?: string) {
  if (!iframeHtml) {
    return undefined;
  }

  const match = iframeHtml.match(/src="([^"]+)"/i);
  return match?.[1];
}

export function buildDeliveryLinks(branch: Pick<BranchLike, "name" | "city">): DeliveryLinks {
  const query = encodeURIComponent(`${branch.name} ${branch.city}`.trim());

  return {
    swiggy: `https://www.swiggy.com/search?query=${query}`,
    zomato: `https://www.zomato.com/search?query=${query}`,
    whatsapp: `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `I would like to order from ${branch.name}`
    )}`,
  };
}

function sanitizeApps(deliveryLinks: DeliveryLinks) {
  return (["Swiggy", "Zomato", "WhatsApp"] as const).filter((app) => {
    if (app === "Swiggy") return Boolean(deliveryLinks.swiggy);
    if (app === "Zomato") return Boolean(deliveryLinks.zomato);
    return Boolean(deliveryLinks.whatsapp);
  });
}

function slugifyBranchId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeBranch(input: BranchLike & { id?: string | number }): Branch {
  const mapUrl = input.mapUrl || buildMapsSearchUrl(input.address, input.city);
  const derivedLinks = {
    ...buildDeliveryLinks(input),
    ...input.deliveryLinks,
  };

  return {
    id: String(input.id ?? slugifyBranchId(`${input.name}-${input.city}`)),
    name: input.name,
    address: input.address,
    city: input.city,
    phone: input.phone,
    email: input.email,
    hours: input.hours || "",
    latitude: input.latitude || 0,
    longitude: input.longitude || 0,
    deliveryApps: input.deliveryApps?.length ? input.deliveryApps : sanitizeApps(derivedLinks),
    deliveryLinks: derivedLinks,
    deliveryTime: input.deliveryTime || "30-45 mins",
    image: input.image || DEFAULT_IMAGE,
    locationImage: input.locationImage || input.image || DEFAULT_LOCATION_IMAGE,
    images: input.images?.length ? input.images : [],
    mapUrl,
    mapEmbedUrl: input.mapEmbedUrl,
    facilities: input.facilities || [],
    reviewsData: input.reviewsData || [],
    cuisineType: input.cuisineType,
    restaurantType: input.restaurantType,
    overallRating: input.overallRating,
    reviewsCount: input.reviewsCount,
  };
}

export function dedupeBranches<T extends BranchLike & { id?: string | number }>(items: T[]) {
  const unique = new Map<string, T>();

  for (const item of items) {
    const key = `${item.name}|${item.city}|${item.address}`.toLowerCase();
    if (!unique.has(key)) {
      unique.set(key, item);
    }
  }

  return Array.from(unique.values());
}
