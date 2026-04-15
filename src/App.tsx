import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CompetitorDetail from './pages/CompetitorDetail';
import MarketingOps from './pages/MarketingOps';
import SuccessFailure from './pages/SuccessFailure';
import Insights from './pages/Insights';
import Analytics from './pages/Analytics';
import Login from './pages/Login';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="competitor/:id" element={<CompetitorDetail />} />
          <Route path="marketing-ops" element={<MarketingOps />} />
          <Route path="success-failure" element={<SuccessFailure />} />
          <Route path="insights" element={<Insights />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
