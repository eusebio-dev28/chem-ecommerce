import React, { useEffect, useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Head";
import Navbar from "./components/Navbar";
import ProdutosList from "./components/produtosList";


function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((response) => response.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.error("Erro ao carregar os produtos:", error));
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Header />
          <div className="page-inner-content">
            <div className="section-title">
              <h2>Produtos</h2>
              <div className="underline"></div>
            </div>

            <div className="main-content">
              <ProdutosList products={products} />
            </div>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
