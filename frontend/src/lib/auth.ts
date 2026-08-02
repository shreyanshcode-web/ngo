const TOKEN_KEY = "triveni_admin_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  const token = getToken();
  if (!token) return false;

  // Simple JWT expiry check (optional)
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      removeToken();
      return false;
    }
    return true;
  } catch {
    return true; // If we can't decode, still consider authenticated
  }
}

export function logout(): void {
  removeToken();
  window.location.href = "/admin/login";
}
