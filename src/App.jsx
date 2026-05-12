import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BookRoom from './pages/BookRoom';
import GhostDetector from './pages/GhostDetector';
import Analytics from './pages/Analytics';
import AIInsights from './pages/AIInsights';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/book" element={<BookRoom />} />
          <Route path="/ghost" element={<GhostDetector />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ai" element={<AIInsights />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
