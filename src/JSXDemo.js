import React from "react";

// Composant qui illustre l'utilisation de JSX et des attributs React
function JSXExample() {

  // Élément JSX avec style et classe
  const titleElement = <h1 className="main-title" style={{ color: "#34495e" }}>Bonjour JSX</h1>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>

      {/* Affichage du titre */}
      {titleElement}

      {/* Label associé au champ de saisie */}
      <label htmlFor="username" style={{ display: "block", marginTop: "10px" }}>
        Entrez votre nom :
      </label>

      {/* Champ de saisie */}
      <input id="username" placeholder="Votre nom ici" style={{ padding: "5px", marginTop: "5px" }} />

    </div>
  );
}

// Export du composant
export default JSXExample;