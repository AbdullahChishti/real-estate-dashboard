import React from 'react';
import { Link } from 'react-router-dom';
import type { Property } from '@/types/Property';
import { formatCurrency, formatLocation, formatBedrooms } from '@/utils/formatters';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard = React.memo<PropertyCardProps>(({ property }) => {
  const imageAlt = `Property: ${property.title} in ${property.location}`;
  const cardTitle = `${property.title} - ${formatCurrency(property.price)}`;

  return (
    <Link
      to={`/property/${property.id}`}
      className="property-card-link"
      aria-label={`View details for ${cardTitle}`}
    >
      <article className="property-card">
        <div className="property-image-container">
          <img
            src={property.image}
            alt={imageAlt}
            className="property-image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x200?text=No+Image';
              e.currentTarget.alt = 'Property image not available';
            }}
          />
        </div>
        <div className="property-content">
          <h3 className="property-title" title={property.title}>
            {property.title}
          </h3>
          <div
            className="property-price"
            aria-label={`Price: ${formatCurrency(property.price)}`}
          >
            {formatCurrency(property.price)}
          </div>
          <div className="property-details">
            <span
              className="property-bedrooms"
              aria-label={formatBedrooms(property.bedrooms)}
            >
              {formatBedrooms(property.bedrooms)}
            </span>
            <span
              className="property-location"
              aria-label={`Location: ${formatLocation(property.location)}`}
            >
              {formatLocation(property.location)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
});

PropertyCard.displayName = 'PropertyCard';
