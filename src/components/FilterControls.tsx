import React from 'react';

interface FilterControlsProps {
  minBedrooms: number | null;
  sortBy: 'price-asc' | 'price-desc' | null;
  onMinBedroomsChange: (value: number | null) => void;
  onSortChange: (value: 'price-asc' | 'price-desc' | null) => void;
}

export const FilterControls = React.memo<FilterControlsProps>(({
  minBedrooms,
  sortBy,
  onMinBedroomsChange,
  onSortChange
}) => {
  return (
    <div className="filter-controls">
      <div className="filter-group">
        <label htmlFor="bedrooms-filter" className="filter-label">
          Min Bedrooms:
        </label>
        <select
          id="bedrooms-filter"
          value={minBedrooms || ''}
          onChange={(e) => onMinBedroomsChange(e.target.value ? parseInt(e.target.value) : null)}
          className="filter-select"
        >
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-filter" className="filter-label">
          Sort by Price:
        </label>
        <select
          id="sort-filter"
          value={sortBy || ''}
          onChange={(e) => onSortChange(e.target.value ? e.target.value as 'price-asc' | 'price-desc' : null)}
          className="filter-select"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
});

FilterControls.displayName = 'FilterControls';
