// Import du hook useState pour gérer l'état
import { useState } from 'react';

// Composant renommé pour plus d'originalité
function ClickCounter() {

  // Initialisation de l'état du compteur à 0
  const [value, setValue] = useState(0);

  // Fonction pour augmenter le compteur
  const increment = () => {
    setValue(prev => prev + 1);
  };

  // Fonction pour diminuer le compteur
  const decrement = () => {
    setValue(prev => prev - 1);
  };

  // Fonction pour réinitialiser
  const reset = () => {
    setValue(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>

      {/* Titre */}
      <h2>Gestion du compteur</h2>

      {/* Affichage de la valeur actuelle */}
      <p style={{ fontSize: "20px" }}>
        Valeur actuelle : {value}
      </p>

      {/* Boutons d'action */}
      <div>
        {/* Bouton pour décrémenter */}
        <button onClick={decrement}>-</button>

        {/* Bouton pour incrémenter */}
        <button onClick={increment} style={{ margin: "0 10px" }}>
          +
        </button>

        {/* Bouton pour réinitialiser */}
        <button onClick={reset}>
          Reset
        </button>
      </div>

    </div>
  );
}

// Export du composant
export default ClickCounter;