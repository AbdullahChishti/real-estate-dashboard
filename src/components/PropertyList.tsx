import { useState, useMemo } from 'react';
import { useProperties } from '@/hooks/useProperties';
import { PropertyCard } from '@/components/PropertyCard';
import { SearchBar } from '@/components/SearchBar';
import { FilterControls } from '@/components/FilterControls';

export function PropertyList() {
  const { properties, loading, error, retry } = useProperties();
  const [searchQuery, setSearchQuery] = useState('');
  const [minBedrooms, setMinBedrooms] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | null>(null);

  const filteredProperties = useMemo(() => {
    const result = properties.filter(property => {
      const matchesSearch = !searchQuery || 
        property.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBedrooms = !minBedrooms || property.bedrooms >= minBedrooms;
      return matchesSearch && matchesBedrooms;
    });

    if (sortBy) {
      result.sort((a, b) => sortBy === 'price-asc' ? a.price - b.price : b.price - a.price);
    }

    return result;
  }, [properties, searchQuery, minBedrooms, sortBy]);

  if (loading) {
    return (
      <div className="property-list-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading properties...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="property-list-container">
        <div className="error-state">
          <h2>Error Loading Properties</h2>
          <p>{error}</p>
          <button
            onClick={retry}
            className="error-retry-button"
            type="button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="property-list-container">
      <header className="property-list-header">
        <h1>Real Estate Listings</h1>
        <p>Discover your perfect property</p>
      </header>

      <div className="property-list-controls">
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
        />
        <FilterControls
          minBedrooms={minBedrooms}
          sortBy={sortBy}
          onMinBedroomsChange={setMinBedrooms}
          onSortChange={setSortBy}
        />
      </div>

      {filteredProperties.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏠</div>
          <h2>No properties found. Try adjusting your filters.</h2>
        </div>
      ) : (
        <>
          <div className="results-count">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
          </div>
          <div className="property-grid">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
