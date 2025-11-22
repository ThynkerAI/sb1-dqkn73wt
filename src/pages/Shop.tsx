import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { PRODUCTS } from '../data/products-new';
import { Search } from 'lucide-react';

export function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryParam ? [categoryParam] : []
  );
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    } else {
      setSelectedCategories([]);
    }
    setSearchQuery('');
    setSelectedTags([]);
  }, [categoryParam]);

  const categories = [
    { value: 'peptide', label: 'Peptides' },
    { value: 'blend', label: 'Blends' },
    { value: 'metabolic', label: 'Metabolic Support (GLP-1)' },
    { value: 'vitamin', label: 'Vitamins' },
  ];

  const allTags = [
    'recovery', 'cosmetic', 'cognitive', 'metabolic', 'sleep',
    'tanning', 'libido', 'gh-igf', 'immune', 'respiratory',
    'anti-inflammatory', 'hormonal', 'longevity', 'mitochondrial',
    'wellness', 'energy', 'antioxidant', 'glp1', 'muscle'
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }
      if (selectedTags.length > 0 && !selectedTags.some(tag => product.tags.includes(tag))) {
        return false;
      }
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery, selectedCategories, selectedTags]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const getVariantCount = (product: typeof PRODUCTS[0]) => {
    return product.variants.length;
  };

  const getPrimaryTag = (product: typeof PRODUCTS[0]) => {
    const tagPriority: Record<string, number> = {
      'recovery': 1,
      'gh-igf': 2,
      'cosmetic': 3,
      'cognitive': 4,
      'immune': 5,
      'respiratory': 6,
      'wellness': 7,
      'mitochondrial': 8,
      'metabolic': 9,
      'glp1': 10
    };

    const sorted = [...product.tags].sort((a, b) => {
      const aPriority = tagPriority[a] || 999;
      const bPriority = tagPriority[b] || 999;
      return aPriority - bPriority;
    });

    return sorted[0] || product.tags[0];
  };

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

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8" style={{ color: '#0B1B2B' }}>
          Product Catalog
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4" style={{ color: '#0B1B2B' }}>
                Search
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4" style={{ color: '#0B1B2B' }}>
                Category
              </h3>
              <div className="space-y-3">
                {categories.map(cat => (
                  <div key={cat.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`cat-${cat.value}`}
                      checked={selectedCategories.includes(cat.value)}
                      onCheckedChange={() => toggleCategory(cat.value)}
                    />
                    <Label
                      htmlFor={`cat-${cat.value}`}
                      className="text-sm cursor-pointer"
                    >
                      {cat.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4" style={{ color: '#0B1B2B' }}>
                Tags
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {allTags.map(tag => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      id={`tag-${tag}`}
                      checked={selectedTags.includes(tag)}
                      onCheckedChange={() => toggleTag(tag)}
                    />
                    <Label
                      htmlFor={`tag-${tag}`}
                      className="text-sm cursor-pointer capitalize"
                    >
                      {tag.replace('-', ' ')}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <Link key={product.id} to={`/product/${product.slug}`}>
                  <Card className="h-full transition-all duration-200 hover:shadow-lg rounded-2xl">
                    <CardContent className="p-6">
                      <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                        {product.hero_image ? (
                          <img src={product.hero_image} alt={product.name} className="w-full h-full object-contain p-4" />
                        ) : (
                          <div className="w-20 h-28 bg-gradient-to-b from-gray-200 to-gray-300 rounded-lg shadow-md"></div>
                        )}
                      </div>
                      <div className="space-y-2">
                        {product.category === 'blend' && (
                          <Badge className="bg-[#0A66C2] hover:bg-[#0A66C2]/90">Blend</Badge>
                        )}
                        <h3 className="font-semibold text-lg" style={{ color: '#0B1B2B' }}>
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs capitalize">
                            {getPrimaryTag(product).replace('-', ' ')}
                          </Badge>
                          {getVariantCount(product) > 1 && (
                            <span className="text-xs text-gray-500">
                              {getVariantCount(product)} variants available
                            </span>
                          )}
                        </div>
                        {getProductPrice(product) && (
                          <div className="pt-2">
                            <p className="text-lg font-bold" style={{ color: '#0B1B2B' }}>
                              {getProductPrice(product)}
                            </p>
                          </div>
                        )}
                        <Button className="w-full mt-4 bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white">
                          View Options
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products match your filters.</p>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategories([]);
                    setSelectedTags([]);
                  }}
                  className="mt-4 text-[#0A66C2]"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
