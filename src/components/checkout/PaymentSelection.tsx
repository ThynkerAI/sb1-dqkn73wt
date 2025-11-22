import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckout } from '@/contexts/CheckoutContext';
import { copyToClipboard, formatCurrency } from '@/lib/orderUtils';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Copy, Check, Loader2 } from 'lucide-react';

export function PaymentSelection() {
  const { orderId, orderDetails, cart, getCartTotal, setCurrentStep } = useCheckout();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<'Zelle' | 'Venmo' | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getCartTotal();
  const shippingCost = subtotal >= 400 ? 0 : 35;
  const total = subtotal + shippingCost;
  const memo = orderId || '';

  const handleCopy = async (text: string, field: string) => {
    try {
      await copyToClipboard(text);
      setCopiedField(field);
      toast({
        title: 'Copied!',
        description: `${field} copied to clipboard`,
      });
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      toast({
        title: 'Copy failed',
        description: 'Please copy manually',
        variant: 'destructive',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload a PNG, JPG, or PDF file',
          variant: 'destructive',
        });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please upload a file smaller than 10MB',
          variant: 'destructive',
        });
        return;
      }
      setProofFile(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedMethod) {
      toast({
        title: 'Select payment method',
        description: 'Please choose Zelle or Venmo',
        variant: 'destructive',
      });
      return;
    }
    if (!proofFile) {
      toast({
        title: 'Upload required',
        description: 'Please upload proof of payment',
        variant: 'destructive',
      });
      return;
    }
    if (!confirmed) {
      toast({
        title: 'Confirmation required',
        description: 'Please confirm you have sent the payment',
        variant: 'destructive',
      });
      return;
    }

    if (!orderDetails) {
      toast({
        title: 'Missing order details',
        description: 'Please go back and complete the order form',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      let proofUrl = '';

      try {
        const fileExt = proofFile.name.split('.').pop();
        const fileName = `${orderId}-${Date.now()}.${fileExt}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('order-proofs')
          .upload(fileName, proofFile);

        if (uploadError) {
          console.error('Upload error:', uploadError);
        } else if (uploadData) {
          const { data: urlData } = supabase.storage
            .from('order-proofs')
            .getPublicUrl(uploadData.path);
          proofUrl = urlData.publicUrl;
        }
      } catch (uploadErr) {
        console.error('Error uploading file:', uploadErr);
      }

      const orderData = {
        order_id: orderId,
        customer_name: orderDetails.fullName,
        customer_email: orderDetails.email,
        customer_phone: orderDetails.phone,
        customer_date_of_birth: orderDetails.dateOfBirth,
        shipping_address: orderDetails.shippingAddress,
        notes: orderDetails.notes || null,
        cart_items: cart,
        subtotal: subtotal,
        shipping_cost: shippingCost,
        tax: 0,
        total: total,
        payment_method: selectedMethod,
        payment_memo: memo,
        proof_of_payment_url: proofUrl || null,
        status: 'Pending Verification'
      };

      const { error: insertError } = await supabase
        .from('orders')
        .insert([orderData]);

      if (insertError) {
        throw insertError;
      }

      try {
        await fetch('https://hook.us2.make.com/00mbf6k8orh94fy5dij889j4fwxjezhv', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData),
        });
      } catch (webhookError) {
        console.error('Webhook error:', webhookError);
      }

      navigate('/order-confirmation');
    } catch (error) {
      console.error('Error submitting order:', error);
      toast({
        title: 'Submission failed',
        description: 'There was an error submitting your order. Please try again.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
    }
  };

  const venmoAppLink = `venmo://paycharge?txn=pay&recipients=Hero-Performance&amount=${total}&note=${encodeURIComponent(memo)}`;
  const venmoWebLink = `https://venmo.com/?txn=pay&recipients=Hero-Performance&amount=${total}&note=${encodeURIComponent(memo)}`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Payment Method</h2>
        <p className="text-gray-600">Select how you'd like to pay for your order</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          className={`cursor-pointer transition-all ${
            selectedMethod === 'Zelle'
              ? 'border-[#6D1ED4] ring-2 ring-[#6D1ED4]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => setSelectedMethod('Zelle')}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#6D1ED4] rounded-full flex items-center justify-center text-white font-bold">
                Z
              </div>
              Pay with Zelle
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedMethod === 'Zelle' && (
              <>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Pay to:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy('MICHAEL', 'Name');
                        }}
                      >
                        {copiedField === 'Name' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-medium">MICHAEL</p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Email:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy('heroperformance1@gmail.com', 'Email');
                        }}
                      >
                        {copiedField === 'Email' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-medium break-all">
                      heroperformance1@gmail.com
                    </p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Amount:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(total.toString(), 'Amount');
                        }}
                      >
                        {copiedField === 'Amount' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-bold text-lg">
                      {formatCurrency(total)}
                    </p>
                  </div>

                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Memo (Required):</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(memo, 'Memo');
                        }}
                      >
                        {copiedField === 'Memo' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-mono font-bold">{memo}</p>
                  </div>
                </div>

                <div className="pt-3 border-t">
                  <p className="text-xs text-gray-600">
                    <strong>Note:</strong> If your bank app doesn't support QR scanning,
                    search for "MICHAEL" or enter the email manually.
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer transition-all ${
            selectedMethod === 'Venmo'
              ? 'border-[#0A66C2] ring-2 ring-[#0A66C2]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => setSelectedMethod('Venmo')}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0A66C2] rounded-full flex items-center justify-center text-white font-bold">
                V
              </div>
              Pay with Venmo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedMethod === 'Venmo' && (
              <>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Venmo Handle:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy('@Hero-Performance', 'Handle');
                        }}
                      >
                        {copiedField === 'Handle' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-medium">@Hero-Performance</p>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Amount:</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(total.toString(), 'Amount');
                        }}
                      >
                        {copiedField === 'Amount' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-bold text-lg">
                      {formatCurrency(total)}
                    </p>
                  </div>

                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-gray-700">Memo (Required):</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(memo, 'Memo');
                        }}
                      >
                        {copiedField === 'Memo' ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-900 font-mono font-bold">{memo}</p>
                  </div>
                </div>

                <div className="pt-3 border-t space-y-2">
                  <Button
                    type="button"
                    className="w-full bg-[#0A66C2] hover:bg-[#094d91]"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.location.href = venmoAppLink;
                    }}
                  >
                    Open in Venmo App
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(venmoWebLink, '_blank');
                    }}
                  >
                    Pay via Browser
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {selectedMethod && (
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Upload Proof of Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="proof" className="block mb-2">
                Screenshot or Receipt (PNG, JPG, or PDF)
              </Label>
              <input
                id="proof"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:text-sm file:font-semibold
                  file:bg-gray-100 file:text-gray-700
                  hover:file:bg-gray-200
                  cursor-pointer"
              />
              {proofFile && (
                <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  {proofFile.name} selected
                </p>
              )}
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="confirm"
                checked={confirmed}
                onCheckedChange={(checked) => setConfirmed(checked === true)}
              />
              <Label
                htmlFor="confirm"
                className="text-sm font-normal cursor-pointer leading-tight"
              >
                I confirm that I have sent the payment via {selectedMethod}
              </Label>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!proofFile || !confirmed || isSubmitting}
              className="w-full bg-[#E11D2E] hover:bg-[#c01827] text-white"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting Order...
                </>
              ) : (
                'Complete My Order'
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-start">
        <Button
          type="button"
          variant="outline"
          onClick={() => setCurrentStep(1)}
        >
          Back to Order Details
        </Button>
      </div>
    </div>
  );
}