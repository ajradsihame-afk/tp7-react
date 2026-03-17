import React from "react";
import DataLoader from "./DataLoader";
import Button from "./Button";
import Counter from "./Counter";
import Greeting from "./Greeting";
import JSXDemo from "./JSXDemo";

function App() {
  return (
    <main style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1 style={{ color: "#2c3e50" }}>
        Application React complète
      </h1>

      {/* Tes composants */}
      <Greeting name="Sihame" />
      <JSXDemo />
      <Button />
      <Counter />

      {/* DataLoader */}
      <DataLoader
        render={(items) => (
          <section>
            <h2>Liste des éléments :</h2>
            <ol>
              {items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </section>
        )}
      />

    </main>
  );
}

export default App;