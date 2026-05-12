import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Rights from './pages/Rights';
import Reports from './pages/Reports';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/direitos" element={<Rights />} />
          <Route path="/denunciar" element={<Reports />} />
        </Routes>
      </Layout>
    </Router>
  );
}
