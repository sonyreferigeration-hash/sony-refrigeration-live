import { envConfig } from '../config/env';

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/**
 * Modular HTTP API client for future Node.js / Express backend integration.
 * Explicitly prevents silent faking when backend is disabled or unconfigured.
 */
async function request(method, path, body = null, customHeaders = {}) {
  if (!envConfig.backendEnabled) {
    throw new ApiError('Backend API integration is disabled (VITE_BACKEND_ENABLED=false).', {
      code: 'BACKEND_DISABLED',
    });
  }

  if (!envConfig.apiBaseUrl) {
    throw new ApiError('Backend API URL is missing. Set VITE_API_BASE_URL in your .env file.', {
      code: 'API_NOT_CONFIGURED',
    });
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), envConfig.apiTimeoutMs);

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${envConfig.apiBaseUrl}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...customHeaders,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : await response.text().catch(() => null);

    if (!response.ok) {
      const serverMsg =
        (data && typeof data === 'object' && (data.message || data.error)) ||
        `Server responded with HTTP ${response.status}`;
      throw new ApiError(serverMsg, {
        status: response.status,
        code: 'HTTP_ERROR',
        details: data,
      });
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (err.name === 'AbortError') {
      throw new ApiError('Request timed out while contacting the service server.', {
        code: 'TIMEOUT',
      });
    }
    throw new ApiError('Unable to reach the backend service. Please send your enquiry via WhatsApp or phone call.', {
      code: 'NETWORK_ERROR',
      details: err.message,
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export const apiClient = {
  get: (path, headers) => request('GET', path, null, headers),
  post: (path, body, headers) => request('POST', path, body, headers),
  put: (path, body, headers) => request('PUT', path, body, headers),
  delete: (path, headers) => request('DELETE', path, null, headers),
};
