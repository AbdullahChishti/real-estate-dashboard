import { useState, useEffect, useCallback } from 'react';
import type { Property } from '@/types/Property';
import { fetchProperties, PropertyServiceError } from '@/services/propertyService';

export const useProperties = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const loadProperties = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProperties();
      setProperties(data);
      setRetryCount(0); // Reset retry count on success
    } catch (err) {
      const errorMessage = err instanceof PropertyServiceError
        ? err.message
        : 'An unexpected error occurred while loading properties';

      setError(errorMessage);
      console.error('Failed to load properties:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const retry = useCallback(() => {
    setRetryCount(prev => prev + 1);
    loadProperties();
  }, [loadProperties]);

  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  return {
    properties,
    loading,
    error,
    retry,
    retryCount,
    refetch: loadProperties
  };
};
