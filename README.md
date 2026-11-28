# 🌍 Travel Destinations App — TP4 React Hooks

Application de destinations touristiques interactive construite avec React.

## Fonctionnalités

- 🗺️ **Affichage des destinations** : 8 destinations sous forme de Cards avec image, titre, description, prix, durée et rating
- 🔍 **Recherche par titre** : filtre dynamique en temps réel
- ⭐ **Filtre par rating** : Tous / 3★+ / 4★+ / 5★ seulement
- ➕ **Ajout d'une destination** : formulaire dans une **React-Bootstrap Modal** avec validation
- 🌟 **React Rating Stars** : composant d'étoiles interactif

## Lancer le projet

```bash
npm install
npm start
```

L'application démarre sur [http://localhost:3000](http://localhost:3000)

## Déploiement GitHub + Vercel

```bash
git init
git add .
git commit -m "Travel Destinations App TP4"
git remote add origin https://github.com/TON_USER/travel-app.git
git push -u origin main
```
Puis sur [vercel.com](https://vercel.com) : *New Project → importer le repo → Deploy*

## Structure du projet

```
src/
├── App.jsx                    # État global + données + logique de filtrage
├── App.css
├── index.js
├── index.css
└── components/
    ├── Navbar.jsx             # Navigation + bouton Add
    ├── Navbar.css
    ├── Hero.jsx               # Bannière avec statistiques
    ├── Hero.css
    ├── FilterBar.jsx          # Recherche + filtre rating + bouton Add
    ├── FilterBar.css
    ├── DestinationGrid.jsx    # Grille de cards filtrées
    ├── DestinationGrid.css
    ├── DestinationCard.jsx    # Card individuelle avec ReactStars
    ├── DestinationCard.css
    ├── AddDestinationModal.jsx # Modal React-Bootstrap + formulaire contrôlé
    └── AddDestinationModal.css
```

## Packages utilisés

| Package | Usage |
|---|---|
| `react-bootstrap` | Composants UI (Modal, Form, Button, Row, Col) |
| `bootstrap` | Styles CSS de base |
| `react-rating-stars-component` | Affichage et saisie du rating en étoiles |
