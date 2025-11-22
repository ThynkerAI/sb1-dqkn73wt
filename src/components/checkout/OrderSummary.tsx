import { useCheckout } from '@/contexts/CheckoutContext';
import { formatCurrency } from '@/lib/orderUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function OrderSummary() {
  const { cart, getCartTotal } = useCheckout();

  const subtotal = getCartTotal();
  const shipping = subtotal >= 400 ? 0 : 35;
  const tax = 0;
  const total = subtotal + shipping + tax;

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {cart.map((item) => (
            <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
              <div className="flex-1">
                <div className="font-medium text-gray-900">{item.productName}</div>
                <div className="text-gray-500">{item.variantLabel} × {item.quantity}</div>
              </div>
              <div className="font-medium text-gray-900">
                {formatCurrency(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            {shipping === 0 ? (
              <span className="font-medium text-green-600">FREE</span>
            ) : (
              <span className="font-medium">{formatCurrency(shipping)}</span>
            )}
          </div>
          {tax > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span className="font-medium">{formatCurrency(tax)}</span>
            </div>
          )}
        </div>

        <div className="border-t pt-3">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-xl font-bold text-[#E11D2E]">{formatCurrency(total)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}