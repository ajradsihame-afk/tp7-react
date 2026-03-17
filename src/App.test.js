// Import des outils nécessaires pour tester les composants React
import { render, screen } from '@testing-library/react';

// Import du composant à tester (nom inchangé ici)
import App from './App';

// Définition d’un test avec une description personnalisée
test('vérifie que le titre principal est affiché correctement', () => {
  
  // On rend le composant App dans un environnement de test virtuel
  render(<App />);

  // On cherche un élément contenant le texte du titre
  const heading = screen.getByText('TP JSX et Composition');

  // On vérifie que cet élément existe bien dans le document
  expect(heading).toBeInTheDocument();
});