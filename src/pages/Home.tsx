import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { PRODUCTS } from '../data/products-new';

export function Home() {
  const coreProductSlugs = ['nad-plus', 'sermorelin', 'wolverine', 'glow'];
  const coreProducts = coreProductSlugs.map(slug =>
    PRODUCTS.find(p => p.slug === slug)
  ).filter(Boolean) as typeof PRODUCTS;

  const categoryTagMap: Record<string, string> = {
    'nad-plus': 'Energy / Recovery',
    'sermorelin': 'Hormone Support',
    'wolverine': 'Performance',
    'glow': 'Aesthetic / Skin'
  };

  const allPeptides = PRODUCTS.filter(p => p.category === 'peptide').slice(0, 8);

  const getProductPrice = (product: typeof PRODUCTS[0]) => {
    const pricedVariants = product.variants.filter(v => v.price_usd);
    if (pricedVariants.length === 0) return null;

    const prices = pricedVariants.map(v => v.price_usd!);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    if (minPrice === maxPrice) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(minPrice);
    }

    return `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(minPrice)} - ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(maxPrice)}`;
  };

  const scrollToFeatured = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('core-products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const howItWorks = [
    { step: '1', title: 'Choose Product', description: 'Browse our catalog and select the peptide or blend for your needs' },
    { step: '2', title: 'Submit Order', description: 'Complete the order form with your information and quantity' },
    { step: '3', title: 'Pay via Zelle/Venmo', description: 'Receive confirmation email with payment instructions and Order #' },
    { step: '4', title: 'Receive Confirmation', description: 'Upload payment receipt and get order confirmation' },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative py-20 md:py-32 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight" style={{ color: '#0B1B2B' }}>
              Clinically-inspired Peptides,<br />Delivered Simply.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Explore premium peptides and blends with a straightforward order process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                onClick={scrollToFeatured}
                className="bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white px-8 text-base"
              >
                Shop Peptides
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-[#0B1B2B] hover:bg-white/50 px-8 text-base"
              >
                <Link to="/shop">Browse All</Link>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" style={{ color: '#0A66C2' }} />
                <span>Secure order form</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" style={{ color: '#0A66C2' }} />
                <span>Verified payment</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" style={{ color: '#0A66C2' }} />
                <span>Fast support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="core-products" className="py-20 px-4 bg-white scroll-mt-16">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
              Top Sellers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our most trusted peptides and blends for targeted health optimization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {coreProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`}>
                <Card className="h-full transition-all duration-300 hover:shadow-2xl rounded-3xl bg-white border-2 border-gray-100 hover:border-[#E11D2E]/30 overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                      {product.hero_image ? (
                        <img
                          src={product.hero_image}
                          alt={product.name}
                          className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-32 h-48 bg-gradient-to-b from-gray-200 to-gray-300 rounded-lg shadow-md"></div>
                      )}
                      {product.category === 'blend' && (
                        <Badge className="absolute top-4 left-4 bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                          Blend
                        </Badge>
                      )}
                    </div>
                    <div className="p-8">
                      <div className="mb-3">
                        <Badge variant="outline" className="text-xs font-medium" style={{ color: '#E11D2E', borderColor: '#E11D2E' }}>
                          {categoryTagMap[product.slug]}
                        </Badge>
                      </div>
                      <h3 className="font-bold text-2xl mb-3" style={{ color: '#0B1B2B' }}>
                        {product.name}
                      </h3>
                      {product.variants.length > 1 && (
                        <p className="text-sm text-gray-500 mb-4">{product.variants.length} concentrations available</p>
                      )}
                      {getProductPrice(product) && (
                        <div className="mb-6">
                          <p className="text-2xl font-bold" style={{ color: '#0B1B2B' }}>
                            {getProductPrice(product)}
                          </p>
                        </div>
                      )}
                      <Button className="w-full bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white text-base py-6 group-hover:shadow-lg transition-shadow">
                        View Product
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#0B1B2B' }}>
                Browse All Peptides
              </h2>
              <p className="text-gray-600">Explore our complete catalog of individual peptides</p>
            </div>
            <Button asChild variant="ghost" className="text-[#0A66C2] hover:text-[#E11D2E]">
              <Link to="/shop">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allPeptides.map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`}>
                <Card className="h-full transition-all duration-200 hover:shadow-lg rounded-xl bg-white">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                      {product.hero_image ? (
                        <img src={product.hero_image} alt={product.name} className="w-full h-full object-contain p-2" />
                      ) : (
                        <div className="w-16 h-24 bg-gradient-to-b from-gray-200 to-gray-300 rounded-md shadow-sm"></div>
                      )}
                    </div>
                    <h3 className="font-semibold text-sm mb-2" style={{ color: '#0B1B2B' }}>
                      {product.name}
                    </h3>
                    {getProductPrice(product) && (
                      <p className="text-sm font-bold" style={{ color: '#0B1B2B' }}>
                        {getProductPrice(product)}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild size="lg" className="bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
              <Link to="/shop">View Complete Catalog</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: '#0B1B2B' }}>
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white"
                  style={{ backgroundColor: '#E11D2E' }}
                >
                  {item.step}
                </div>
                <h3 className="font-semibold text-lg mb-2" style={{ color: '#0B1B2B' }}>
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl">
          <Card className="rounded-2xl border-2" style={{ borderColor: '#0A66C2' }}>
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B1B2B' }}>
                Learn About Peptides
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Understand the difference between individual peptides and synergistic blends, and discover which option may be right for your protocol.
              </p>
              <Button asChild className="bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white">
                <Link to="/learn">Learn More</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-8 px-4 bg-white border-t">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            The information provided is for educational purposes only and is not intended to diagnose, treat, cure, or prevent any disease. These products are not intended to replace professional medical advice. Consult with a licensed healthcare professional before use.
          </p>
        </div>
      </section>
    </div>
  );
}
