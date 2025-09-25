import type { Property } from '../types/Property';

// Environment variables with fallback
const API_URL = import.meta.env['VITE_API_URL'] || 'https://s3.us-central-1.wasabisys.com/mashvisor-cdn/task-fe-listings.json';
const API_TIMEOUT = parseInt(import.meta.env['VITE_API_TIMEOUT'] || '10000'); // 10 seconds

// Enhanced cache with TTL (Time To Live)
interface CacheEntry {
  data: Property[];
  timestamp: number;
  ttl: number;
}

let propertiesCache: CacheEntry | null = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Enhanced error class for better error handling
export class PropertyServiceError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'PropertyServiceError';
  }
}

// Utility function to create AbortController with timeout
const createTimeoutController = (timeoutMs: number): AbortController => {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  // Clear timeout if request completes normally
  const originalSignal = controller.signal;
  originalSignal.addEventListener('abort', () => {
    clearTimeout(timeoutId);
  });

  return controller;
};

// Enhanced fetch with timeout and better error handling
const fetchWithTimeout = async (
  url: string,
  timeoutMs: number = API_TIMEOUT
): Promise<Response> => {
  const controller = createTimeoutController(timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
    });

    if (!response.ok) {
      throw new PropertyServiceError(
        `HTTP Error: ${response.status} ${response.statusText}`,
        response.status
      );
    }

    return response;
  } catch (error) {
    if (error instanceof PropertyServiceError) {
      throw error;
    }

    if (controller.signal.aborted) {
      throw new PropertyServiceError('Request timeout', 408, error);
    }

    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new PropertyServiceError('Network error: Unable to connect', 0, error);
    }

    throw new PropertyServiceError('Unknown error occurred', 0, error);
  }
};

// Validate property data structure
const validateProperty = (data: unknown): data is Property => {
  if (!data || typeof data !== 'object') return false;

  const obj = data as Record<string, unknown>;

  return (
    typeof obj['id'] === 'number' &&
    typeof obj['title'] === 'string' &&
    typeof obj['price'] === 'number' &&
    typeof obj['bedrooms'] === 'number' &&
    typeof obj['location'] === 'string' &&
    typeof obj['image'] === 'string'
  );
};

export const fetchProperties = async (): Promise<Property[]> => {
  // Check cache validity
  if (propertiesCache && Date.now() - propertiesCache.timestamp < propertiesCache.ttl) {
    return propertiesCache.data;
  }

  try {
    const response = await fetchWithTimeout(API_URL);
    const rawData = await response.json();

    // Validate response structure
    if (!Array.isArray(rawData)) {
      throw new PropertyServiceError('Invalid API response: Expected array');
    }

    // Validate each property
    const properties: Property[] = [];
    for (const item of rawData) {
      if (!validateProperty(item)) {
        console.warn('Invalid property data:', item);
        continue; // Skip invalid properties instead of failing completely
      }
      properties.push(item);
    }

    // Update cache
    propertiesCache = {
      data: properties,
      timestamp: Date.now(),
      ttl: CACHE_TTL,
    };

    return properties;
  } catch (error) {
    if (error instanceof PropertyServiceError) {
      throw error;
    }

    console.error('Error fetching properties:', error);
    throw new PropertyServiceError('Failed to fetch properties', 0, error);
  }
};

export const fetchPropertyById = async (id: number): Promise<Property | null> => {
  if (!id || id <= 0) {
    throw new PropertyServiceError('Invalid property ID');
  }

  try {
    const properties = await fetchProperties();
    const property = properties.find(p => p.id === id);

    if (!property) {
      throw new PropertyServiceError(`Property with ID ${id} not found`, 404);
    }

    return property;
  } catch (error) {
    if (error instanceof PropertyServiceError) {
      throw error;
    }

    console.error(`Error fetching property ${id}:`, error);
    throw new PropertyServiceError(`Failed to fetch property ${id}`, 0, error);
  }
};

// Utility function to clear cache (useful for testing or force refresh)
export const clearPropertiesCache = (): void => {
  propertiesCache = null;
};

// Utility function to get cache info (useful for debugging)
export const getCacheInfo = (): { cached: false } | { cached: true; age: number; ttl: number; itemCount: number } => {
  if (!propertiesCache) {
    return { cached: false };
  }

  return {
    cached: true,
    age: Date.now() - propertiesCache.timestamp,
    ttl: propertiesCache.ttl,
    itemCount: propertiesCache.data.length,
  };
};