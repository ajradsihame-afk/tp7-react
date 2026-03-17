// Composant qui fournit des données via le pattern "render props"
function DataProvider({ render }) {

  // Données simulées (peuvent venir d'une API plus tard)
  const users = ['Sihame', 'Sophia', 'Abla'];

  return (
    <div style={{ marginTop: "20px" }}>
      
      {/* 
        On appelle la fonction "render" passée en prop
        et on lui fournit les données à afficher
      */}
      {render(users)}

    </div>
  );
}

// Export du composant
export default DataProvider;