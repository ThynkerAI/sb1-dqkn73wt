import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckout } from '@/contexts/CheckoutContext';
import { OrderDetailsForm } from '@/components/checkout/OrderDetailsForm';
import { PaymentSelection } from '@/components/checkout/PaymentSelection';
import { OrderSummary } from '@/components/checkout/OrderSummary';

export default function Checkout() {
  const { cart, currentStep } = useCheckout();
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length === 0 && currentStep === 1) {
      navigate('/shop');
    }
  }, [cart, currentStep, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-[#E11D2E]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                currentStep >= 1 ? 'bg-[#E11D2E] text-white' : 'bg-gray-200'
              }`}>
                1
              </div>
              <span className="font-medium">Order Details</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200">
              <div className={`h-full transition-all ${currentStep >= 2 ? 'bg-[#E11D2E] w-full' : 'w-0'}`} />
            </div>
            <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-[#E11D2E]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                currentStep >= 2 ? 'bg-[#E11D2E] text-white' : 'bg-gray-200'
              }`}>
                2
              </div>
              <span className="font-medium">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {currentStep === 1 && <OrderDetailsForm />}
            {currentStep === 2 && <PaymentSelection />}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}