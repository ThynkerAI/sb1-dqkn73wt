import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Learn } from './pages/Learn';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { Policies } from './pages/Policies';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <AnnouncementBanner />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
