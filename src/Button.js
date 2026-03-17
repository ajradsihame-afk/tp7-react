// Composant Button qui affiche un bouton personnalisé
function CustomButton({ label }) {
  
  return (
    // Élément bouton HTML
    <button
      style={{
        padding: "10px 15px",
        backgroundColor: "#3498db",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      {/* Texte du bouton reçu en prop */}
      {label}
    </button>
  );
}

// Export du composant pour pouvoir l'utiliser ailleurs
export default CustomButton;