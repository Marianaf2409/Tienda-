import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import ContactPage from './components/ContactPage'; 
import './App.css';

function App() {
  return (
    <Router>
      <header>
        <h1>KeyStore</h1>
        <nav>
          <Link to="/">Productos</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/contacto" element={<ContactPage />} />
        </Routes>
      </main>

      <footer>
        <p>&copy; 2025 KeyStore. Todos los derechos reservados.</p>
      </footer>
    </Router>
  );
}

export default App;

