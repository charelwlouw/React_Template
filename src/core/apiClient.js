import { useAuth } from "./authContext.jsx";
import { useMemo } from "react";

export const API_USER_URL = import.meta.env.VITE_API_USER_URL || "https://wapiuser-cvbtf9a2h5g3hrhm.southafricanorth-01.azurewebsites.net/api";
export const API_CUST_URL = import.meta.env.VITE_API_CUSTOMER_URL || "https://wapijobcard-akegemfpacgxc4h0.southafricanorth-01.azurewebsites.net/api";

export class ApiError extends Error {
  constructor(message, status, response) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.response = response;
  }
}

export function createApiClient(baseUrl, getToken) {
  async function request(path, options = {}) {
    const token = getToken ? getToken() : null;

    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const url = path.startsWith("http")
      ? path
      : baseUrl.replace(/\/$/, "") + path;

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: options.signal
      });

      if (!response.ok) {
        let errorMessage = "Request failed";
        let errorData = null;

        try {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            errorData = await response.json();
            errorMessage = errorData.message || errorData.error || JSON.stringify(errorData);
          } else {
            errorMessage = await response.text();
          }
        } catch (e) {
          errorMessage = `Request failed with status ${response.status}`;
        }

        if (response.status === 401) {
          throw new ApiError("Unauthorized. Please log in again.", 401, errorData);
        } else if (response.status === 403) {
          throw new ApiError("You don't have permission to perform this action.", 403, errorData);
        } else if (response.status === 404) {
          throw new ApiError("The requested resource was not found.", 404, errorData);
        } else if (response.status === 500) {
          throw new ApiError("Server error. Please try again later.", 500, errorData);
        } else if (response.status >= 400 && response.status < 500) {
          throw new ApiError(errorMessage || "Invalid request.", response.status, errorData);
        } else {
          throw new ApiError(errorMessage || "An unexpected error occurred.", response.status, errorData);
        }
      }

      if (response.status === 204) return null;

      return response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error.name === "AbortError") {
        throw new ApiError("Request was cancelled.", 0, null);
      }
      throw new ApiError(error.message || "Network error. Please check your connection.", 0, null);
    }
  }

  return {
    get: (path) => request(path, { method: "GET" }),
    post: (path, body) =>
      request(path, { method: "POST", body: JSON.stringify(body) }),
    put: (path, body) =>
      request(path, { method: "PUT", body: JSON.stringify(body) }),
    delete: (path) => request(path, { method: "DELETE" })
  };
}

export function useUserApi() {
  const { token } = useAuth();
  return useMemo(() => createApiClient(API_USER_URL, () => token), [token]);
}

export function useAreasApi() {
  const { token } = useAuth();
  return useMemo(() => createApiClient(API_CUST_URL, () => token), [token]);
}
