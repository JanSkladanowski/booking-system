/**
 * Axios HTTP client — configured for the Booking System API.
 * Uses httpOnly cookies for auth (withCredentials: true).
 */
import axios, { type AxiosInstance } from 'axios'

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  withCredentials: true,             // Send httpOnly cookies with every request
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000,
})

// ── Request interceptor ───────────────────────────────────────────────────────
apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
)

// ── Response interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // 401 → attempt token refresh, then retry
    // (implemented when auth endpoints are available)
    return Promise.reject(error)
  },
)

export default apiClient
