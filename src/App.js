import { faBars, faSearch, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Head";

function App() {
  return (
    <Router>
      <div className="App">
        <div className="nav">
          <div className="inner-content">
            <h1 className="logo">
              CHEM<span>JIM</span>
            </h1>
            <nav className="nav-links">
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li><Link to="/produtos">Produtos</Link></li>
                <li><Link to="/about">Sobre</Link></li>
                <li>
                  <Link to="/contacto">Contacto</Link>
                </li>
                <li>
                  <Link to="/conta">conta</Link>
                </li>
              </ul>
            </nav>

            <div className="nav-actions">
              <div className="search-input-container">
                <input type="search" placeholder="Pesquisar..." />
                <FontAwesomeIcon icon={faSearch} className="search-icon" />
              </div>
              <button className="shoping-cart">
                <FontAwesomeIcon icon={faShoppingCart} />
                <div className="products-count">0</div>
              </button>

              <button className="menu-button">
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
          </div>
        </div>
        <Header />
      </div>
    </Router>
  );
}

export default App;
