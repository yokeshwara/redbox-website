import { API_ROOT } from "@/lib/api-config";

export interface CmsBanner {
  id: string;
  title: string;
  subtitle?: string;
  image_url?: string | null;
  button_text?: string;
  button_link?: string;
  status?: string;
}

export interface CmsFeaturedDish {
  id: string;
  name: string;
  category: string;
  description?: string;
  price?: string;
  image_url?: string | null;
}

export interface CmsTestimonial {
  id: string;
  name: string;
  review: string;
  rating?: number;
  image_url?: string | null;
}

export interface CmsHomepageSection {
  id: string;
  title: string;
  section_type: string;
  description?: string;
  is_visible: boolean;
}

async function fetchCmsData<T>(endpoint: string): Promise<T[]> {
  try {
    const response = await fetch(`${API_ROOT}/cms/${endpoint}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const result = await response.json();
    const data = result?.data;

    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.results)) {
      return data.results;
    }

    return [];
  } catch {
    return [];
  }
}

export async function getHomepageCmsData() {
  const [sections, banners, featuredDishes, testimonials] = await Promise.all([
    fetchCmsData<CmsHomepageSection>("sections"),
    fetchCmsData<CmsBanner>("banners"),
    fetchCmsData<CmsFeaturedDish>("featured-dishes"),
    fetchCmsData<CmsTestimonial>("testimonials"),
  ]);

  return { sections, banners, featuredDishes, testimonials };
}
