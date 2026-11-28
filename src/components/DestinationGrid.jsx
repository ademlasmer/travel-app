import DestinationCard from './DestinationCard';
import './DestinationGrid.css';

export default function DestinationGrid({ destinations }) {
  if (destinations.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🗺️</span>
        <h3>Aucune destination trouvée</h3>
        <p>Essayez de modifier vos filtres ou votre recherche.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="result-count">{destinations.length} destination{destinations.length > 1 ? 's' : ''} trouvée{destinations.length > 1 ? 's' : ''}</p>
      <div className="destination-grid">
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} destination={dest} />
        ))}
      </div>
    </div>
  );
}
