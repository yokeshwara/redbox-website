import { dedupeBranches, extractIframeSrc, normalizeBranch, resolveAssetUrl } from "@/lib/branch-utils";
import { API_ROOT } from "@/lib/api-config";
import type { Branch } from "./branches-data";

export interface ApiBranch {
  id: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  operating_hours?: string;
  latitude?: number;
  longitude?: number;
  banner_image?: string;
  banner_image_url?: string;
  gallery?: Array<{
    id: string;
    image?: string;
    image_url?: string;
  }>;
  maps_iframe?: string;
  reviews?: Array<{
    id: string;
    customer_name: string;
    rating: number;
    review_text: string;
    display_on_website?: boolean;
    created_at?: string;
  }>;
  facilities?: Array<{
    id: string;
    name: string;
    description?: string;
    icon?: string;
    icon_url?: string;
  }>;
  rating?: number;
  reviews_count?: number;
  cuisine_type?: string;
  restaurant_type?: string;
}

export async function fetchBranches(): Promise<Branch[]> {
  try {
    console.log('[v0] Starting API call to fetch branches...');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      console.log('[v0] API request timeout - aborting');
      controller.abort();
    }, 15000); // 15 second timeout

    const response = await fetch(`${API_ROOT}/branches/list?page=1&page_size=200`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    console.log('[v0] API response status:', response.status);

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log('[v0] API Response received:', data);

    // Extract results array from the API response
    const resultArray = data.data?.results || data.results || [];
    console.log('[v0] Extracted results:', resultArray.length, 'branches');

    if (resultArray.length === 0) {
      console.warn('[v0] API returned empty results array');
      return [];
    }

    // Transform API response to match Branch interface
    const branches = dedupeBranches(resultArray).map((apiBranch: any) =>
      normalizeBranch({
        id: apiBranch.id,
        name: apiBranch.name,
        address: apiBranch.address,
        city: apiBranch.city,
        phone: apiBranch.phone,
        email: apiBranch.email,
        hours: apiBranch.operating_hours,
        latitude: Number(apiBranch.latitude || 0),
        longitude: Number(apiBranch.longitude || 0),
        deliveryTime: apiBranch.delivery_time,
        image: resolveAssetUrl(apiBranch.banner_image_url || apiBranch.banner_image),
        locationImage: resolveAssetUrl(apiBranch.banner_image_url || apiBranch.banner_image),
        images: apiBranch.gallery?.map((g: any) => resolveAssetUrl(g.image_url || g.image)).filter(Boolean),
        mapEmbedUrl: extractIframeSrc(apiBranch.maps_iframe),
        facilities: apiBranch.facilities || [],
        reviewsData: Array.isArray(apiBranch.reviews)
          ? apiBranch.reviews.filter((review: any) => review.display_on_website !== false)
          : [],
        cuisineType: apiBranch.cuisine_type,
        restaurantType: apiBranch.restaurant_type,
        overallRating: Number(apiBranch.rating || 0),
        reviewsCount: Number(apiBranch.reviews_count || apiBranch.reviews?.length || 0),
      })
    );

    console.log('[v0] Successfully transformed', branches.length, 'branches');
    return branches;
  } catch (error) {
    console.error('[v0] Error fetching branches:', error);
    return [];
  }
}
