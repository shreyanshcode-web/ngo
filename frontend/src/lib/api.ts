import { getToken } from "./auth";

const RENDER_BACKEND_URL = "https://triveni-sansthan-api.onrender.com";

function resolveBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://localhost:5000";
    }
    return RENDER_BACKEND_URL;
  }
  return process.env.NODE_ENV === "development"
    ? "http://localhost:5000"
    : RENDER_BACKEND_URL;
}

const BASE_URL = resolveBaseUrl();

export const apiUrl = (endpoint: string) => `${BASE_URL}${endpoint}`;

interface ApiOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

async function request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  const token = getToken();
  const authHeaders: Record<string, string> = {};
  if (token) {
    authHeaders["Authorization"] = `Bearer ${token}`;
  }

  const fetchOptions: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...headers,
    },
  };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  const res = await fetch(apiUrl(endpoint), fetchOptions);

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  return res.json();
}

export function apiGet<T>(endpoint: string) {
  return request<T>(endpoint, { method: "GET" });
}

export function apiPost<T>(endpoint: string, body: unknown) {
  return request<T>(endpoint, { method: "POST", body });
}

export function apiDelete<T>(endpoint: string) {
  return request<T>(endpoint, { method: "DELETE" });
}
