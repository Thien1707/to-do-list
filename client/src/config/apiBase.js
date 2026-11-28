import axios from 'axios';

/**
 * Gốc backend không gồm /api (vd https://xxx.onrender.com).
 * Dev: để trống → request same-origin /api/... (Vite proxy hoặc Vercel rewrite).
 */
export function getBackendOrigin() {
  let root = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
  if (root.endsWith('/api')) root = root.slice(0, -4);
  return root;
}

/** Luôn trả path đầy đủ /api/... để tránh lỗi ghép URL của axios. */
export function toApiPath(url) {
  if (!url) return url;
  if (url.startsWith('/api/') || url === '/api') return url;
  if (url.startsWith('/')) return `/api${url}`;
  return `/api/${url}`;
}

export function getUploadsBaseURL() {
  const origin = getBackendOrigin();
  return origin ? `${origin}/uploads` : '/uploads';
}

// In-flight GET request deduplication map to prevent redundant concurrent roundtrips
const pendingGetRequests = new Map();

// Short memory cache for idempotent / slow-changing lookups
const memoryCache = new Map();
const CACHE_TTL_MS = 10000; // 10 seconds

export function clearApiCache() {
  memoryCache.clear();
}

export function createApiClient() {
  const origin = getBackendOrigin();
  const instance = axios.create({
    baseURL: origin || undefined,
    withCredentials: true,
    timeout: 10000, // 10s: Thời gian chờ tối đa
  });

  instance.interceptors.request.use((config) => {
    if (config.url) config.url = toApiPath(config.url);
    return config;
  });

  // Tối ưu hóa phản hồi: Tránh gửi nhiều request trùng lặp đồng thời (In-flight deduplication)
  const originalGet = instance.get.bind(instance);
  instance.get = (url, config = {}) => {
    if (config.responseType || config.skipCache) {
      return originalGet(url, config);
    }

    const fullPath = toApiPath(url);
    const cacheKey = `${fullPath}?${JSON.stringify(config.params || {})}`;

    // 1. Kiểm tra bộ nhớ đệm tạm thời cho các API tĩnh (categories, stats)
    const cached = memoryCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return Promise.resolve(cached.response);
    }

    // 2. Tái sử dụng Promise nếu cùng 1 request đang được gửi đi cùng thời điểm
    if (pendingGetRequests.has(cacheKey)) {
      return pendingGetRequests.get(cacheKey);
    }

    const requestPromise = originalGet(url, config)
      .then((response) => {
        if (fullPath.includes('/categories') || fullPath.includes('/stats')) {
          memoryCache.set(cacheKey, { timestamp: Date.now(), response });
        }
        return response;
      })
      .finally(() => {
        pendingGetRequests.delete(cacheKey);
      });

    pendingGetRequests.set(cacheKey, requestPromise);
    return requestPromise;
  };

  // Khi có hành động thay đổi dữ liệu (POST, PUT, DELETE, PATCH), tự động xóa cache để dữ liệu luôn tươi mới
  ['post', 'put', 'delete', 'patch'].forEach((method) => {
    const originalMethod = instance[method].bind(instance);
    instance[method] = (...args) => {
      memoryCache.clear();
      return originalMethod(...args);
    };
  });

  return instance;
}

/** @deprecated dùng createApiClient — giữ export cho refresh token thủ công */
export function getApiBaseURL() {
  const origin = getBackendOrigin();
  return origin ? `${origin}/api` : '/api';
}
