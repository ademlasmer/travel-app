import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import DestinationGrid from './components/DestinationGrid';
import AddDestinationModal from './components/AddDestinationModal';
import './App.css';

// ── Données initiales ─────────────────────────────────────────────────────────
const INITIAL_DESTINATIONS = [
  {
    id: 1,
    title: 'Santorini, Grèce',
    location: 'Grèce',
    description: 'Couchers de soleil époustouflants et maisons blanches dominant la mer Égée.',
    price: 1299,
    duration: 7,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
    popular: true,
  },
  {
    id: 2,
    title: 'Bali, Indonésie',
    location: 'Indonésie',
    description: 'Paradis tropical avec temples anciens, rizières en terrasses et plages immaculées.',
    price: 899,
    duration: 10,
    rating: 4,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    popular: false,
  },
  {
    id: 3,
    title: 'Machu Picchu, Pérou',
    location: 'Pérou',
    description: 'Citadelle inca mystérieuse nichée dans les montagnes des Andes.',
    price: 1599,
    duration: 5,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&q=80',
    popular: true,
  },
  {
    id: 4,
    title: 'Tokyo, Japon',
    location: 'Japon',
    description: 'Métropole vibrante alliant tradition japonaise et innovation ultramoderne.',
    price: 1199,
    duration: 8,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    popular: false,
  },
  {
    id: 5,
    title: 'Maldives',
    location: 'Maldives',
    description: 'Atolls cristallins et villas sur pilotis pour une évasion de luxe absolue.',
    price: 2490,
    duration: 6,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80',
    popular: true,
  },
  {
    id: 6,
    title: 'Patagonie, Argentine',
    location: 'Argentine',
    description: 'Glaciers grandioses, lacs turquoise et paysages sauvages à couper le souffle.',
    price: 1850,
    duration: 12,
    rating: 4,
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
    popular: false,
  },
  {
    id: 7,
    title: 'Marrakech, Maroc',
    location: 'Maroc',
    description: 'Médina envoûtante, souks colorés et jardins secrets en plein désert.',
    price: 650,
    duration: 5,
    rating: 4,
    image: 'https://images.unsplash.com/photo-1517488629431-6427e0ee1e5f?w=600&q=80',
    popular: false,
  },
  {
    id: 8,
    title: 'Kyoto, Japon',
    location: 'Japon',
    description: "Ancienne capitale impériale avec mille temples et cerisiers en fleurs.",
    price: 1399,
    duration: 7,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    popular: true,
  },
];

export default function App() {
  const [destinations, setDestinations] = useState(INITIAL_DESTINATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // ── Filtrage combiné ─────────────────────────────────────────────────────────
  const filtered = destinations.filter((d) => {
    const matchSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRating = d.rating >= minRating;
    return matchSearch && matchRating;
  });

  // ── Ajout d'une destination ──────────────────────────────────────────────────
  const handleAdd = (newDest) => {
    setDestinations((prev) => [
      ...prev,
      { ...newDest, id: Date.now(), popular: false },
    ]);
    setShowModal(false);
  };

  return (
    <div className="app">
      <Navbar onOpenModal={() => setShowModal(true)} />

      <Hero totalCount={filtered.length} />

      <main className="main-container">
        <FilterBar
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          minRating={minRating}
          onRatingChange={setMinRating}
          onOpenModal={() => setShowModal(true)}
        />

        <DestinationGrid destinations={filtered} />
      </main>

      <AddDestinationModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
