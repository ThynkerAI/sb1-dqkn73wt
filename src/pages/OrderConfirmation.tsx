import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckout } from '@/contexts/CheckoutContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Mail, Phone } from 'lucide-react';

export default function OrderConfirmation() {
  const { orderId, orderDetails, clearCart, setCurrentStep } = useCheckout();
  const navigate = useNavigate();

  useEffect(() => {
    if (!orderId || !orderDetails) {
      navigate('/shop');
    }
  }, [orderId, orderDetails, navigate]);

  const handleNewOrder = () => {
    clearCart();
    setCurrentStep(1);
    navigate('/shop');
  };

  if (!orderId || !orderDetails) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card className="border-gray-200">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl md:text-3xl text-gray-900">
              Order Received!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center pb-6 border-b">
              <p className="text-gray-600 mb-2">Your Order ID</p>
              <p className="text-2xl font-mono font-bold text-[#E11D2E]">{orderId}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Payment Under Review</h3>
              <p className="text-sm text-gray-700">
                Thank you! We've received your order and payment proof. You'll receive a
                confirmation email at <strong>{orderDetails.email}</strong> once your
                payment has been verified.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">What Happens Next?</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Our team will verify your payment (usually within 24 hours)</li>
                <li>You'll receive an email confirmation once verified</li>
                <li>Your order will be prepared and shipped</li>
                <li>You'll receive tracking information via email</li>
              </ol>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <h3 className="font-semibold text-gray-900">Order Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Name</p>
                  <p className="font-medium text-gray-900">{orderDetails.fullName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{orderDetails.email}</p>
                </div>
                <div>
                  <p className="text-gray-600">Phone</p>
                  <p className="font-medium text-gray-900">{orderDetails.phone}</p>
                </div>
                <div>
                  <p className="text-gray-600">Shipping Address</p>
                  <p className="font-medium text-gray-900">
                    {orderDetails.shippingAddress.street}
                    <br />
                    {orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state}{' '}
                    {orderDetails.shippingAddress.zipCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Need Help?</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-[#E11D2E]" />
                  <span>Email: </span>
                  <a
                    href="mailto:heroperformance1@gmail.com"
                    className="text-[#0A66C2] hover:underline"
                  >
                    heroperformance1@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Phone className="w-4 h-4 text-[#E11D2E]" />
                  <span>Phone: </span>
                  <a href="tel:+15555551212" className="text-[#0A66C2] hover:underline">
                    +1 (555) 555-1212
                  </a>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Please reference your Order ID (<strong>{orderId}</strong>) in all
                communications.
              </p>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleNewOrder}
                className="w-full bg-[#E11D2E] hover:bg-[#c01827]"
                size="lg"
              >
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}