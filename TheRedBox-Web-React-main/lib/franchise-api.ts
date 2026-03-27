import { API_BASE_URL } from "@/lib/api-config";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface CareerFormData {
  full_name: string;
  email: string;
  phone: string;
  city: string;
  message: string;
}

export interface FranchiseCreateFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  business_experience: string;
  investment_range: string;
  message: string;
  profile_image?: File;
}

// Helper function to get Bearer token
function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const token = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    console.log('[v0] Using Bearer token for authentication');
  }

  return headers;
}

// Submit Contact Form
export async function submitContactForm(data: ContactFormData): Promise<void> {
  const url = `${API_BASE_URL}/api/contact/public/create/`;
  console.log('[v0] Submitting contact form to:', url);
  console.log('[v0] Contact form data:', data);

  const response = await fetch(url, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    console.error('[v0] Contact form error:', error);
    throw new Error(error.message || `Failed to submit contact form: ${response.status}`);
  }

  const result = await response.json();
  console.log('[v0] Contact form submitted successfully:', result);
}

// Submit Career/Join Franchise Form
export async function submitCareerForm(data: CareerFormData): Promise<void> {
  const url = `${API_BASE_URL}/api/franchise/career/`;
  console.log('[v0] Submitting career form to:', url);
  console.log('[v0] Career form data:', data);

  const response = await fetch(url, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    console.error('[v0] Career form error:', error);
    throw new Error(error.message || `Failed to submit career form: ${response.status}`);
  }

  const result = await response.json();
  console.log('[v0] Career form submitted successfully:', result);
}

// Submit Franchise Creation Form (with file upload support)
export async function submitFranchiseCreateForm(
  data: FranchiseCreateFormData
): Promise<void> {
  const url = `${API_BASE_URL}/api/franchise/public/create/`;
  console.log('[v0] Submitting franchise form to:', url);

  // Create FormData to handle file upload
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('email', data.email);
  formData.append('phone', data.phone);
  formData.append('location', data.location);
  formData.append('business_experience', data.business_experience);
  formData.append('investment_range', data.investment_range);
  formData.append('message', data.message);

  if (data.profile_image) {
    formData.append('profile_image', data.profile_image);
  }

  console.log('[v0] Franchise form data:', {
    name: data.name,
    email: data.email,
    phone: data.phone,
    location: data.location,
    business_experience: data.business_experience,
    investment_range: data.investment_range,
    message: data.message,
    hasImage: !!data.profile_image,
  });

  // For FormData with file upload, we need to get headers and add token if available
  const headers: HeadersInit = {};
  const token = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    console.log('[v0] Using Bearer token for franchise form');
  }
  // Note: Don't set Content-Type for FormData, browser will set it with boundary

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    console.error('[v0] Franchise form error:', error);
    throw new Error(error.message || `Failed to submit franchise form: ${response.status}`);
  }

  const result = await response.json();
  console.log('[v0] Franchise form submitted successfully:', result);
}
