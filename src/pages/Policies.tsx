import { Card, CardContent } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export function Policies() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#0B1B2B' }}>
            Policies & Terms
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Important information about our products, policies, and your responsibilities as a purchaser.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl space-y-8">
          <Alert className="border-[#E11D2E] bg-red-50">
            <AlertTriangle className="h-5 w-5" style={{ color: '#E11D2E' }} />
            <AlertDescription className="text-sm leading-relaxed">
              <strong>Important Disclaimer:</strong> All products sold on this site are for research and
              educational purposes only. They are not intended to diagnose, treat, cure, or prevent any disease.
              These products are not for human consumption and are not intended to replace professional medical
              advice.
            </AlertDescription>
          </Alert>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Educational Purpose Disclaimer
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    The information and products provided by Hero and Hero Labs (collectively "Hero") are for
                    educational and research purposes only. Nothing on this website should be construed as
                    medical advice, diagnosis, treatment, cure, or prevention of any disease or health condition.
                  </p>
                  <p>
                    All peptide products sold are research-grade compounds intended for laboratory and educational
                    use only. They have not been evaluated by the FDA and are not intended for human consumption,
                    therapeutic use, or self-administration.
                  </p>
                  <p>
                    Hero makes no claims regarding the efficacy, safety, or therapeutic value of any products
                    sold. Any statements made are not intended to diagnose, treat, cure, or prevent any disease.
                  </p>
                  <p>
                    <strong>Always consult with a licensed healthcare professional</strong> before making any
                    decisions related to your health, wellness, or use of any peptide products.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Payment Terms
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Hero accepts payment via <strong>Zelle</strong> and <strong>Venmo</strong> only. These are
                    the sole payment methods available at this time.
                  </p>
                  <p>
                    <strong className="text-red-600">IMPORTANT: Do not send payment until you receive a
                    confirmation email from Hero.</strong>
                  </p>
                  <p>
                    After you submit an order form, you will receive an email confirmation containing:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Your unique Order Number (HERO-#####)</li>
                    <li>Final pricing for your order</li>
                    <li>Payment instructions for Zelle or Venmo</li>
                    <li>Next steps for completing your order</li>
                  </ul>
                  <p>
                    All prices are subject to availability and may vary based on current market conditions. Final
                    pricing will be confirmed via email before payment is requested.
                  </p>
                  <p>
                    When submitting payment, you <strong>must include your Order # in the memo or note
                    field</strong> to ensure proper processing of your order.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Order Processing & Fulfillment
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Orders are processed in the order they are received. After submitting your order form:
                  </p>
                  <ol className="list-decimal pl-6 space-y-2">
                    <li>
                      You will receive an email confirmation with your Order # and pricing (typically within
                      24-48 hours)
                    </li>
                    <li>
                      Complete payment via Zelle or Venmo following the instructions in your confirmation email
                    </li>
                    <li>Upload your payment receipt through the order system</li>
                    <li>Receive final confirmation once payment is verified</li>
                    <li>Your order will be prepared and shipped (typically 2-5 business days after payment)</li>
                  </ol>
                  <p>
                    Hero reserves the right to refuse any order at our sole discretion. In the event an order
                    cannot be fulfilled, you will be notified immediately and any payment received will be
                    refunded.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Age Requirement
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    You must be <strong>18 years of age or older</strong> to purchase products from Hero. By
                    submitting an order, you certify that you are at least 18 years old and are legally able to
                    enter into binding contracts.
                  </p>
                  <p>
                    Hero reserves the right to request age verification at any time. Orders placed by individuals
                    under 18 years of age will be cancelled and refunded.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Legal Compliance & Responsibility
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    <strong>Buyer Responsibility:</strong> As the purchaser, you are solely responsible for
                    ensuring that your purchase, possession, and use of peptide products comply with all
                    applicable federal, state, and local laws in your jurisdiction.
                  </p>
                  <p>
                    Laws regarding research peptides vary by location. It is your responsibility to research and
                    understand the regulations in your area before placing an order.
                  </p>
                  <p>
                    Hero does not provide legal advice and makes no representations regarding the legality of
                    purchasing, possessing, or using peptide products in any specific jurisdiction.
                  </p>
                  <p>
                    By placing an order, you acknowledge that you have researched and understand the applicable
                    laws in your jurisdiction and that your purchase is lawful.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Shipping Policy
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    All peptide products are shipped in temperature-controlled packaging with appropriate
                    insulation and cooling elements to maintain product integrity during transit.
                  </p>
                  <p>
                    Shipping times vary based on location but typically range from 2-7 business days after order
                    fulfillment. Tracking information will be provided once your order ships.
                  </p>
                  <p>
                    Hero is not responsible for orders delayed or damaged due to carrier issues, weather
                    conditions, or other circumstances beyond our control. If your order arrives damaged, please
                    contact us immediately with photos for resolution.
                  </p>
                  <p>
                    It is the buyer's responsibility to be available to receive shipment and properly store
                    products upon arrival. Hero is not liable for products that degrade due to improper storage
                    after delivery.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Returns & Refunds
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Due to the nature of peptide products and safety considerations, <strong>we cannot accept
                    returns on opened or used products</strong>.
                  </p>
                  <p>
                    If you receive a product with a manufacturing defect, damage during shipping, or other
                    quality issues, please contact us within <strong>48 hours of delivery</strong> with:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Your Order #</li>
                    <li>Clear photos of the product and packaging</li>
                    <li>Detailed description of the issue</li>
                  </ul>
                  <p>
                    We will review your claim and work with you to resolve the issue, which may include
                    replacement or refund at our discretion.
                  </p>
                  <p>
                    <strong>No returns or refunds will be issued for:</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Opened or used products</li>
                    <li>Products stored improperly after delivery</li>
                    <li>Change of mind or buyer's remorse</li>
                    <li>Claims made more than 48 hours after delivery</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Privacy & Data Use
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Hero respects your privacy and is committed to protecting your personal information. We
                    collect only the information necessary to process your orders and communicate with you.
                  </p>
                  <p>
                    <strong>Information we collect:</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Name, email, phone number, and shipping address</li>
                    <li>Order details and payment confirmation receipts</li>
                    <li>Communication history for customer support</li>
                  </ul>
                  <p>
                    We will never sell, rent, or share your personal information with third parties for marketing
                    purposes. Your information is used solely for order processing, customer service, and
                    necessary business communications.
                  </p>
                  <p>
                    We implement reasonable security measures to protect your information, though no method of
                    electronic storage is 100% secure.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Limitation of Liability
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Hero, its owners, employees, and affiliates shall not be held liable for any damages,
                    injuries, or adverse effects resulting from the purchase, possession, storage, handling, or
                    use of any products sold.
                  </p>
                  <p>
                    All products are sold "as is" for research and educational purposes only. Hero makes no
                    warranties, express or implied, regarding the efficacy, safety, or suitability of any
                    products for any particular purpose.
                  </p>
                  <p>
                    By purchasing products from Hero, you agree to assume all risks and accept full
                    responsibility for any consequences arising from your purchase and use of these products.
                  </p>
                  <p>
                    In no event shall Hero's liability exceed the amount paid for the product in question.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1B2B' }}>
                  Changes to Terms
                </h2>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    Hero reserves the right to modify these policies and terms at any time without prior notice.
                    Changes will be posted on this page with an updated revision date.
                  </p>
                  <p>
                    It is your responsibility to review these policies periodically. Continued use of our website
                    and services after changes are posted constitutes acceptance of the revised terms.
                  </p>
                  <p className="text-sm italic">
                    Last Updated: October 2025
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="pt-8">
            <Alert>
              <AlertDescription className="text-sm text-center">
                If you have questions about these policies, please contact us via our Contact page.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>
    </div>
  );
}
