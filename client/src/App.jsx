import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Landing from './pages/Landing.jsx';
import Checker from './pages/Checker.jsx';
import './styles/index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <Routes><Route path="/" element={<Landing />} />
          <Route path="/check" element={<Checker />} />
          <Route path="*" element={<Landing />} />
        </Routes><Footer />
      </div>
    </BrowserRouter>
  );
}
