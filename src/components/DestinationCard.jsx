import ReactStars from 'react-rating-stars-component';
import './DestinationCard.css';

export default function DestinationCard({ destination }) {
  const { title, location, description, price, rating, image, duration, popular } = destination;

  return (
    <article className="dest-card">
      {/* Image */}
      <div className="card-img-wrap">
        <img src={image} alt={title} className="card-img" />
        {popular && <span className="badge-popular">🔥 Populaire</span>}
        <span className="badge-rating">★ {rating}.0</span>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-location">📍 {location}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>

        {/* Stars */}
        <div className="card-stars">
          <ReactStars
            count={5}
            value={rating}
            edit={false}
            size={18}
            activeColor="#f6ad55"
            color="#e2e8f0"
          />
        </div>

        {/* Footer */}
        <div className="card-footer">
          <div className="card-meta">
            <span className="meta-duration">⏱ {duration} jours</span>
          </div>
          <div className="card-price-block">
            <span className="price-from">à partir de</span>
            <span className="price-value">${price.toLocaleString()}</span>
          </div>
        </div>

        <button className="btn-explore">🌐 Explorer</button>
      </div>
    </article>
  );
}
