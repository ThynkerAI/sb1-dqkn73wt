import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { BeakerIcon, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export function Header() {
  const navLinks = [
    { label: 'Peptides', href: '/shop?category=peptide' },
    { label: 'Blends', href: '/shop?category=blend' },
    { label: 'Metabolic Support (GLP-1)', href: '/shop?category=metabolic' },
    { label: 'Learn', href: '/learn' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <BeakerIcon className="h-7 w-7" style={{ color: '#E11D2E' }} />
          <span className="text-2xl font-bold tracking-tight" style={{ color: '#0B1B2B' }}>
            Hero
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-medium transition-colors hover:text-[#E11D2E]"
              style={{ color: '#0B1B2B' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center space-x-3">
          <Button
            asChild
            variant="outline"
            className="border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
          >
            <Link to="/learn">How It Works</Link>
          </Button>
          <Button
            asChild
            className="bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white"
          >
            <Link to="/shop?category=peptide">Shop Peptides</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col space-y-4 mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-base font-medium transition-colors hover:text-[#E11D2E] py-2"
                  style={{ color: '#0B1B2B' }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                >
                  <Link to="/learn">How It Works</Link>
                </Button>
                <Button
                  asChild
                  className="w-full bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white"
                >
                  <Link to="/shop?category=peptide">Shop Peptides</Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
