import './FilterBar.css';

const RATING_OPTIONS = [
  { value: 0, label: 'Tous' },
  { value: 3, label: '3★+' },
  { value: 4, label: '4★+' },
  { value: 5, label: '5★ seulement' },
];

export default function FilterBar({ searchQuery, onSearch, minRating, onRatingChange, onOpenModal }) {
  return (
    <div className="filter-bar">
      <div className="filter-left">
        {/* Search */}
        <div className="search-wrap">
          <span className="search-ic">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher une destination..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => onSearch('')}>✕</button>
          )}
        </div>

        {/* Rating filter */}
        <div className="rating-filter">
          <span className="filter-label">Rating :</span>
          <div className="rating-options">
            {RATING_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`rating-btn ${minRating === opt.value ? 'active' : ''}`}
                onClick={() => onRatingChange(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add button */}
      <button className="btn-add" onClick={onOpenModal}>
        ＋ Ajouter une destination
      </button>
    </div>
  );
}
