import { useParams, Link, Navigate } from 'react-router-dom';
import { useProperty } from '@/hooks/useProperty';

export function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const propertyId = parseInt(id || '');
  const { property, loading, error, retry } = useProperty(propertyId);

  if (loading) {
    return (
      <div className="property-details-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="property-details-container">
        <div className="error-state">
          <h2>Error Loading Property</h2>
          <p>{error}</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={retry}
              className="error-retry-button"
              type="button"
            >
              Try Again
            </button>
            <Link to="/" className="back-button">← Back to Properties</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="property-details-container">
      <div className="property-details-header">
        <Link to="/" className="back-button">← Back to Properties</Link>
        <h1>Property Details</h1>
      </div>

      <div className="property-details-content">
        <div className="property-image-section">
          <img 
            src={property.image} 
            alt={property.title}
            className="property-details-image"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/600x400?text=No+Image';
            }}
          />
        </div>

        <div className="property-info-section">
          <h2 className="property-details-title">{property.title}</h2>
          
          <div className="property-price-large">
            ${property.price.toLocaleString()}
          </div>

          <div className="property-details-grid">
            <div className="detail-item">
              <span className="detail-label">Bedrooms</span>
              <span className="detail-value">{property.bedrooms}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Location</span>
              <span className="detail-value">{property.location}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Property ID</span>
              <span className="detail-value">#{property.id}</span>
            </div>
          </div>

          <div className="property-description">
            <h3>About this property</h3>
            <p>
              This beautiful {property.bedrooms}-bedroom property is located in {property.location}. 
              With modern amenities and excellent location access, this property offers great value 
              for both living and investment purposes. The property features contemporary design 
              and is situated in a desirable neighborhood.
            </p>
          </div>

          <div className="contact-section">
            <h3>Interested in this property?</h3>
            <p>Contact our real estate team to schedule a viewing or get more information.</p>
            <div className="contact-buttons">
              <button className="contact-button primary">Schedule Viewing</button>
              <button className="contact-button secondary">Get More Info</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
