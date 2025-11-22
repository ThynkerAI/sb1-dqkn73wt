import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '../components/ui/drawer';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Alert, AlertDescription } from '../components/ui/alert';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { PRODUCTS, OLD_SLUG_REDIRECTS, generateOrderId } from '../data/products-new';
import { ArrowLeft, Info, Upload, ShoppingCart } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useCheckout } from '../contexts/CheckoutContext';

type OrderStep = 'form' | 'payment' | 'confirmation';

export function ProductDetail() {
  const { slug } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { addToCart } = useCheckout();
  const [quantity, setQuantity] = useState(1);

  let product = PRODUCTS.find(p => p.slug === slug);

  if (!product && slug && OLD_SLUG_REDIRECTS[slug]) {
    const newSlug = OLD_SLUG_REDIRECTS[slug];
    navigate(`/product/${newSlug}`, { replace: true });
    return null;
  }

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product?.variants[0]?.id || ''
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderStep, setOrderStep] = useState<OrderStep>('form');
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    quantity: 1,
    name: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    zip: '',
    notes: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>Product Not Found</h1>
          <Button asChild>
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];

  const uniqueConcentrations = useMemo(() => {
    const seen = new Set<string>();
    return product!.variants.filter(v => {
      if (seen.has(v.concentration_label)) return false;
      seen.add(v.concentration_label);
      return true;
    });
  }, [product]);

  const [selectedConcentration, setSelectedConcentration] = useState(
    uniqueConcentrations[0]?.concentration_label || ''
  );

  const availableVialSizes = useMemo(() => {
    return product!.variants.filter(v => v.concentration_label === selectedConcentration);
  }, [product, selectedConcentration]);

  const [selectedVialSize, setSelectedVialSize] = useState(
    availableVialSizes[0]?.vial_ml.toString() || ''
  );

  useMemo(() => {
    const variant = product!.variants.find(
      v => v.concentration_label === selectedConcentration && v.vial_ml.toString() === selectedVialSize
    );
    if (variant) {
      setSelectedVariantId(variant.id);
    }
  }, [selectedConcentration, selectedVialSize, product]);

  const formatPrice = (price: number | null | undefined) => {
    if (!price) return null;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const handleGenerateOrder = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const newOrderId = generateOrderId();
    setOrderId(newOrderId);
    setOrderStep('payment');

    console.log('Order Created:', {
      orderId: newOrderId,
      product: product.name,
      variant: `${selectedVariant.concentration_label} • ${selectedVariant.vial_ml}mL`,
      ...formData,
    });

    toast({
      title: "Order Created",
      description: `Your order number is ${newOrderId}`,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      toast({
        title: "Receipt Uploaded",
        description: "Your payment receipt has been received.",
      });
    }
  };

  const handleConfirmPayment = () => {
    if (!selectedFile) {
      toast({
        title: "Receipt Required",
        description: "Please upload your payment receipt.",
        variant: "destructive",
      });
      return;
    }

    console.log('Payment Confirmed:', {
      orderId,
      receipt: selectedFile.name,
    });

    setOrderStep('confirmation');
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => {
      setOrderStep('form');
      setFormData({
        quantity: 1,
        name: '',
        email: '',
        phone: '',
        city: '',
        state: '',
        zip: '',
        notes: '',
      });
      setSelectedFile(null);
      setOrderId('');
    }, 300);
  };

  const galleryImages = [product.hero_image, ...(product.gallery || [])].filter(Boolean);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6 text-[#0A66C2]">
          <Link to="/shop">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
              {product.hero_image ? (
                <img src={product.hero_image} alt={product.name} className="w-full h-full object-contain p-8" />
              ) : (
                <div className="w-32 h-48 bg-gradient-to-b from-gray-200 to-gray-300 rounded-xl shadow-lg"></div>
              )}
            </div>
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.slice(0, 4).map((img, idx) => (
                  <div key={idx} className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-contain p-2" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {product.category === 'blend' && (
              <Badge className="bg-[#0A66C2] hover:bg-[#0A66C2]/90 mb-4">Blend</Badge>
            )}
            <h1 className="text-4xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
              {product.name}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map(tag => (
                <Badge key={tag} variant="outline" className="capitalize">
                  {tag.replace('-', ' ')}
                </Badge>
              ))}
            </div>

            {uniqueConcentrations.length > 1 && (
              <div className="mb-6">
                <Label className="text-sm font-semibold mb-3 block">Concentration</Label>
                <RadioGroup value={selectedConcentration} onValueChange={setSelectedConcentration}>
                  <div className="grid grid-cols-1 gap-3">
                    {uniqueConcentrations.map((variant) => (
                      <div key={variant.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={variant.concentration_label} id={`conc-${variant.id}`} />
                        <Label htmlFor={`conc-${variant.id}`} className="cursor-pointer">
                          {variant.concentration_label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {availableVialSizes.length > 1 && (
              <div className="mb-6">
                <Label className="text-sm font-semibold mb-3 block">Vial Size</Label>
                <RadioGroup value={selectedVialSize} onValueChange={setSelectedVialSize}>
                  <div className="grid grid-cols-2 gap-3">
                    {availableVialSizes.map((variant) => (
                      <div key={variant.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={variant.vial_ml.toString()} id={`size-${variant.id}`} />
                        <Label htmlFor={`size-${variant.id}`} className="cursor-pointer">
                          {variant.vial_ml} mL
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {selectedVariant.dosage_instructions && (
              <Card className="mb-6 rounded-2xl border-[#0A66C2]/20">
                <CardContent className="p-4">
                  <h4 className="text-sm font-semibold mb-2" style={{ color: '#0B1B2B' }}>
                    Usage (client-provided)
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {selectedVariant.dosage_instructions}
                  </p>
                </CardContent>
              </Card>
            )}

            <Card className="mb-6 rounded-2xl" style={{ backgroundColor: '#F3F4F6' }}>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3" style={{ color: '#0B1B2B' }}>About This Product</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  This peptide is provided for research and educational purposes. For detailed information about
                  proper handling, storage, and reconstitution, please refer to our Learn section or contact our support team.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {selectedVariant.price_usd && (
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold" style={{ color: '#0B1B2B' }}>
                    {formatPrice(selectedVariant.price_usd)}
                  </span>
                </div>
              )}

              {product.compliance_note && (
                <Alert className="border-[#0A66C2]">
                  <Info className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    {product.compliance_note}
                  </AlertDescription>
                </Alert>
              )}

              {product.category === 'metabolic' && !product.compliance_note && (
                <Alert className="border-[#0A66C2]">
                  <Info className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    Metabolic support peptides require careful consideration. Please consult with a healthcare
                    professional before ordering.
                  </AlertDescription>
                </Alert>
              )}

              <Alert className="border-gray-300 bg-gray-50">
                <Info className="h-4 w-4" />
                <AlertDescription className="text-xs text-gray-600">
                  <strong>Disclaimer:</strong> For educational purposes only; not medical advice. Consult a licensed healthcare professional. Buyer responsible for local laws. 18+.
                </AlertDescription>
              </Alert>

              <div className="flex items-center gap-3 mb-4">
                <Label className="text-sm font-semibold">Quantity:</Label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1 border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white py-6"
                  onClick={() => {
                    if (selectedVariant.price_usd) {
                      addToCart({
                        productId: product.id,
                        productName: product.name,
                        variantId: selectedVariant.id,
                        variantLabel: selectedVariant.concentration_label,
                        price: selectedVariant.price_usd,
                        quantity: quantity,
                        image: product.hero_image
                      });
                      toast({
                        title: 'Added to cart',
                        description: `${quantity}x ${product.name} (${selectedVariant.concentration_label})`,
                      });
                    }
                  }}
                  disabled={!selectedVariant.price_usd}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  className="flex-1 bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white py-6"
                  onClick={() => {
                    if (selectedVariant.price_usd) {
                      addToCart({
                        productId: product.id,
                        productName: product.name,
                        variantId: selectedVariant.id,
                        variantLabel: selectedVariant.concentration_label,
                        price: selectedVariant.price_usd,
                        quantity: quantity,
                        image: product.hero_image
                      });
                      navigate('/checkout');
                    }
                  }}
                  disabled={!selectedVariant.price_usd}
                >
                  Buy Now
                </Button>
              </div>

              {!selectedVariant.price_usd && (
                <p className="text-xs text-gray-500 text-center">
                  We'll confirm pricing and availability by email before you pay
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Drawer open={drawerOpen} onOpenChange={handleCloseDrawer}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader>
            <DrawerTitle className="text-2xl" style={{ color: '#0B1B2B' }}>
              {orderStep === 'form' && 'Order Information'}
              {orderStep === 'payment' && `Order ${orderId} - Payment`}
              {orderStep === 'confirmation' && 'Order Confirmed'}
            </DrawerTitle>
          </DrawerHeader>

          <div className="overflow-y-auto px-6 pb-6">
            {orderStep === 'form' && (
              <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-1"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="mt-1"
                      maxLength={2}
                    />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP</Label>
                    <Input
                      id="zip"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <Button
                  size="lg"
                  className="w-full bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white"
                  onClick={handleGenerateOrder}
                >
                  Generate Order
                </Button>
              </div>
            )}

            {orderStep === 'payment' && (
              <div className="space-y-6 max-w-2xl mx-auto">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Your order has been created. Please complete payment via Zelle or Venmo and upload your receipt.
                  </AlertDescription>
                </Alert>

                <Card className="rounded-2xl" style={{ backgroundColor: '#F3F4F6' }}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Order Summary</h3>
                    <p className="text-sm text-gray-600 mb-1">Order #: {orderId}</p>
                    <p className="text-sm text-gray-600 mb-1">Product: {product.name}</p>
                    <p className="text-sm text-gray-600 mb-1">
                      Variant: {selectedVariant.concentration_label} • {selectedVariant.vial_ml} mL
                    </p>
                    <p className="text-sm text-gray-600">Quantity: {formData.quantity}</p>
                    {selectedVariant.price_usd && (
                      <p className="text-sm font-semibold text-gray-800 mt-2">
                        Total: {formatPrice((selectedVariant.price_usd || 0) * formData.quantity)}
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Tabs defaultValue="zelle" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="zelle">Zelle</TabsTrigger>
                    <TabsTrigger value="venmo">Venmo</TabsTrigger>
                  </TabsList>
                  <TabsContent value="zelle" className="space-y-4 mt-6">
                    <Card className="rounded-2xl">
                      <CardContent className="p-6">
                        <h4 className="font-semibold mb-4">Pay with Zelle</h4>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-gray-600">Send to:</span>
                            <p className="font-medium">payments@herolabs.com</p>
                          </div>
                          <div>
                            <span className="text-gray-600">Memo:</span>
                            <p className="font-medium">Include your Order # {orderId}</p>
                          </div>
                          <div className="mt-4 p-4 bg-gray-100 rounded-xl text-center">
                            <p className="text-xs text-gray-500 mb-2">QR Code</p>
                            <div className="w-32 h-32 bg-white mx-auto rounded-lg border-2 border-gray-300 flex items-center justify-center">
                              <span className="text-xs text-gray-400">QR Placeholder</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="venmo" className="space-y-4 mt-6">
                    <Card className="rounded-2xl">
                      <CardContent className="p-6">
                        <h4 className="font-semibold mb-4">Pay with Venmo</h4>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-gray-600">Send to:</span>
                            <p className="font-medium">@HeroLabs</p>
                          </div>
                          <div>
                            <span className="text-gray-600">Note:</span>
                            <p className="font-medium">Include your Order # {orderId}</p>
                          </div>
                          <div className="mt-4 p-4 bg-gray-100 rounded-xl text-center">
                            <p className="text-xs text-gray-500 mb-2">QR Code</p>
                            <div className="w-32 h-32 bg-white mx-auto rounded-lg border-2 border-gray-300 flex items-center justify-center">
                              <span className="text-xs text-gray-400">QR Placeholder</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>

                <div className="space-y-3">
                  <Label htmlFor="receipt">Upload Payment Receipt *</Label>
                  <div className="border-2 border-dashed rounded-xl p-8 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-3 text-gray-400" />
                    <Input
                      id="receipt"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="max-w-xs mx-auto"
                    />
                    {selectedFile && (
                      <p className="text-sm text-green-600 mt-2">
                        Selected: {selectedFile.name}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white"
                  onClick={handleConfirmPayment}
                >
                  I've Paid
                </Button>
              </div>
            )}

            {orderStep === 'confirmation' && (
              <div className="space-y-6 max-w-2xl mx-auto text-center py-8">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold" style={{ color: '#0B1B2B' }}>
                  Order Confirmed
                </h3>
                <p className="text-gray-600">
                  Thank you for your order! We've received your payment receipt.
                </p>
                <Card className="rounded-2xl" style={{ backgroundColor: '#F3F4F6' }}>
                  <CardContent className="p-6 text-left">
                    <h4 className="font-semibold mb-3">Order Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-gray-600">Order #:</span> <span className="font-medium">{orderId}</span></p>
                      <p><span className="text-gray-600">Product:</span> <span className="font-medium">{product.name}</span></p>
                      <p><span className="text-gray-600">Variant:</span> <span className="font-medium">{selectedVariant.concentration_label} • {selectedVariant.vial_ml} mL</span></p>
                      <p><span className="text-gray-600">Quantity:</span> <span className="font-medium">{formData.quantity}</span></p>
                      <p><span className="text-gray-600">Email:</span> <span className="font-medium">{formData.email}</span></p>
                    </div>
                  </CardContent>
                </Card>
                <p className="text-sm text-gray-600">
                  A confirmation email has been sent to {formData.email} with your order details and next steps.
                </p>
                <Button
                  size="lg"
                  className="bg-[#0A66C2] hover:bg-[#0A66C2]/90 text-white"
                  onClick={handleCloseDrawer}
                >
                  Close
                </Button>
              </div>
            )}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
