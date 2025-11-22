import { Link } from 'react-router-dom';
import { BeakerIcon } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t" style={{ backgroundColor: '#0B1B2B' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <BeakerIcon className="h-6 w-6" style={{ color: '#E11D2E' }} />
              <span className="text-xl font-bold text-white">Hero</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Clinically-inspired peptides, delivered simply.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shop?category=peptide" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Peptides
                </Link>
              </li>
              <li>
                <Link to="/shop?category=blend" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Blends
                </Link>
              </li>
              <li>
                <Link to="/shop?category=metabolic" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Metabolic Support (GLP-1)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Learn</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/learn" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  What Are Peptides?
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Storage & Handling
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Sourcing & Quality
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Policies
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-gray-400 hover:text-[#E11D2E] transition-colors">
                  Terms & Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Hero Labs. For educational purposes only. Not intended to diagnose, treat, cure, or prevent disease.
          </p>
        </div>
      </div>
    </footer>
  );
}
