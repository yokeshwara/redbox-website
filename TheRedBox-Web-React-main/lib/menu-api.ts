import { API_BASE_URL } from "@/lib/api-config";

export interface MediaItem {
  url: string;
  title?: string;
  alt?: string;
  thumbnail?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  category_id?: string;
  food_type?: 'veg' | 'non-veg';
  image?: string;
  images?: MediaItem[];
  videos?: MediaItem[];
  spicy?: number;
  rating?: number;
  reviews?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse {
  success: boolean;
  data: MenuItem[];
  message?: string;
}

interface FetchOptions {
  category?: string;
  food_type?: string;
  search?: string;
}

/**
 * Fetch menu items from the API with optional filters
 * @param category - Category UUID to filter by
 * @param food_type - Food type filter (veg, non-veg)
 * @param search - Search term to filter items
 */
export async function fetchMenuItems(
  category?: string,
  food_type?: string,
  search?: string
): Promise<MenuItem[]> {
  try {
    const params = new URLSearchParams();

    if (category) {
      params.append('category', category);
    }

    if (food_type) {
      // Convert from UI format (Veg/Non-Veg) to API format if needed
      const apiFormat = food_type === 'Veg' ? 'veg' : food_type === 'Non-Veg' ? 'non-veg' : food_type;
      params.append('food_type', apiFormat);
    }

    if (search) {
      params.append('search', search);
    }

    const url = `${API_BASE_URL}/api/menu/public-view/?${params.toString()}`;
    console.log('[v0] Fetching from URL:', url);

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add Bearer token if available
    const token = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      console.log('[v0] Using Bearer token for authentication');
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('[v0] API Response:', data);

    // Handle different response formats
    let items: any[] = [];
    
    if (Array.isArray(data)) {
      items = data;
    } else if (data.data?.results && Array.isArray(data.data.results)) {
      // Handle nested data.data.results structure
      items = data.data.results;
    } else if (data.data && Array.isArray(data.data)) {
      items = data.data;
    } else if (data.results && Array.isArray(data.results)) {
      items = data.results;
    }

    console.log('[v0] Parsed items count:', items.length);

    // Normalize the data to match MenuItem interface
    return items.map((item: any) => {
      // Convert food_type format: "non_veg" -> "non-veg", "veg" -> "veg"
      const foodType = item.food_type?.replace('_', '-') || 'veg';
      
      // Parse price - handle string prices like "150.00"
      const price = typeof item.base_price === 'string' 
        ? parseFloat(item.base_price) 
        : (item.base_price || item.price || 0);

      // Parse rating
      const rating = typeof item.rating === 'string' 
        ? parseFloat(item.rating) 
        : item.rating;

      // Normalize images - use image_url or media_images
      const images: MediaItem[] = [];
      if (item.image_url) {
        images.push({ url: item.image_url });
      }
      if (Array.isArray(item.media_images) && item.media_images.length > 0) {
        images.push(...item.media_images.map((url: string) => ({ url })));
      }

      // Normalize videos - use media_videos
      const videos: MediaItem[] = [];
      if (Array.isArray(item.media_videos) && item.media_videos.length > 0) {
        videos.push(...item.media_videos.map((url: string) => ({ url })));
      }

      return {
        id: item.id,
        name: item.name,
        description: item.description,
        price,
        category: item.category,
        food_type: foodType as 'veg' | 'non-veg',
        image: item.image_url,
        images,
        videos,
        rating,
        spicy: 0, // API doesn't provide spice level
      } as MenuItem;
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch menu items';
    console.error('[v0] Menu API Error:', errorMessage);
    throw new Error(errorMessage);
  }
}

/**
 * Fetch available categories
 */
export async function fetchCategories(): Promise<string[]> {
  try {
    const url = `${API_BASE_URL}/api/categories/`;
    console.log('[v0] Fetching categories from:', url);

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add Bearer token if available
    const token = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      console.warn('[v0] Categories API not available, returning empty list');
      return ['All'];
    }

    const data = await response.json();
    console.log('[v0] Categories Response:', data);

    let categories: any[] = [];
    
    if (Array.isArray(data)) {
      categories = data;
    } else if (data.data && Array.isArray(data.data)) {
      categories = data.data;
    } else if (data.results && Array.isArray(data.results)) {
      categories = data.results;
    }

    // Extract category names/IDs - adjust based on your API response
    const categoryNames = categories.map((cat: any) => cat.name || cat.title || String(cat));
    
    return ['All', ...categoryNames];
  } catch (error) {
    console.warn('[v0] Failed to fetch categories:', error);
    return ['All'];
  }
}

/**
 * Fetch a single menu item by ID
 */
export async function fetchMenuItemById(id: string): Promise<MenuItem | null> {
  try {
    const url = `${API_BASE_URL}/api/menu/${id}/`;
    console.log('[v0] Fetching item from:', url);

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add Bearer token if available
    const token = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch item: ${response.status}`);
    }

    const data = await response.json();
    console.log('[v0] Item Response:', data);

    const item = data.data ? data.data : data;

    return {
      ...item,
      images: item.images || (item.image ? [{ url: item.image }] : []),
      videos: item.videos || [],
    };
  } catch (error) {
    console.error('[v0] Menu Item API Error:', error);
    return null;
  }
}
