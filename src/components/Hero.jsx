import './Hero.css';

export default function Hero({ totalCount }) {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">🗺️ Explorez le monde</p>
        <h1 className="hero-title">
          <span className="hero-featured">Featured</span> Destinations
        </h1>
        <p className="hero-sub">
          Découvrez notre sélection des destinations les plus époustouflantes du monde.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">{totalCount}</span>
            <span className="stat-label">Destinations</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">50+</span>
            <span className="stat-label">Pays</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">10k+</span>
            <span className="stat-label">Voyageurs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
