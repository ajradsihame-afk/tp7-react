// Import des outils de test React
import { render, screen, fireEvent } from '@testing-library/react';

// Import du composant compteur
import Counter from './Counter';

// Test pour vérifier le bon fonctionnement de l'incrémentation
test('le compteur augmente après interaction utilisateur', () => {

  // Rendu du composant dans l'environnement de test
  render(<Counter />);

  // Sélection du bouton d'incrémentation (le bouton "+")
  const incrementBtn = screen.getByRole('button', { name: '+' });

  // Simulation d'un clic utilisateur sur le bouton
  fireEvent.click(incrementBtn);

  // Vérification : la valeur du compteur doit être mise à jour à 1
  const updatedValue = screen.getByText(/Compteur\s*:\s*1/i);
  expect(updatedValue).toBeInTheDocument();

});