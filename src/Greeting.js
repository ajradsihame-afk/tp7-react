// Composant qui affiche un message de bienvenue personnalisé
function WelcomeMessage({ name }) {

  // On peut ajouter du style ou des effets ici si besoin
  const style = {
    color: "#2c3e50",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    margin: "20px 0"
  };

  return (
    // Affichage du message avec le nom passé en prop
    <h1 style={style}>
      Bonjour, {name} !
    </h1>
  );
}

// Export du composant pour l'utiliser ailleurs
export default WelcomeMessage;