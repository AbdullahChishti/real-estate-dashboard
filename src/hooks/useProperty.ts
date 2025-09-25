import { useState, useEffect, useCallback } from 'react';
import type { Property } from '@/types/Property';
import { fetchPropertyById, PropertyServiceError } from '@/services/propertyService';

export const useProperty = (id: number) => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const loadProperty = useCallback(async () => {
    if (!id || id <= 0) {
      setError('Invalid property ID');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await fetchPropertyById(id);
      setProperty(data);
      setRetryCount(0); // Reset retry count on success
    } catch (err) {
      const errorMessage = err instanceof PropertyServiceError
        ? err.message
        : 'An unexpected error occurred while loading the property';

      setError(errorMessage);
      console.error(`Failed to load property ${id}:`, err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const retry = useCallback(() => {
    setRetryCount(prev => prev + 1);
    loadProperty();
  }, [loadProperty]);

  useEffect(() => {
    loadProperty();
  }, [loadProperty]);

  return {
    property,
    loading,
    error,
    retry,
    retryCount,
    refetch: loadProperty
  };
};
