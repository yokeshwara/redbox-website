const DEFAULT_API_BASE_URL = "https://theredbox-admin-python-xxre.onrender.com";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || DEFAULT_API_BASE_URL;

export const API_ROOT = `${API_BASE_URL}/api`;
