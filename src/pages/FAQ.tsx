import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent } from '../components/ui/card';

export function FAQ() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#0B1B2B' }}>
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Common questions about ordering, payment, and our products.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="how-to-order" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How do I place an order?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>Placing an order is simple:</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Browse our catalog and select the product you want</li>
                  <li>Click "Start Order" and fill out the order form with your information</li>
                  <li>Generate your order to receive a unique Order #</li>
                  <li>We'll send you a confirmation email with pricing and payment instructions</li>
                  <li>Complete payment via Zelle or Venmo and upload your receipt</li>
                  <li>Receive final confirmation and shipping details</li>
                </ol>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="payment-methods" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What payment methods do you accept?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  We currently accept payments via <strong>Zelle</strong> and <strong>Venmo</strong> only.
                </p>
                <p>
                  <strong>Important:</strong> Do not send payment until you receive a confirmation email from us
                  with your Order # and final pricing. We need to verify availability and provide accurate pricing
                  before payment is made.
                </p>
                <p>
                  When making your payment, always include your Order # in the memo or note field so we can
                  quickly match your payment to your order.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="pricing" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Why don't I see prices on the website?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  Pricing can vary based on availability, quantity, and current market conditions. To ensure you
                  receive the most accurate pricing, we provide custom quotes after you submit your order form.
                </p>
                <p>
                  This also allows us to verify product availability and answer any questions you may have before
                  you commit to payment.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="order-verification" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How long does order verification take?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  Most orders are verified within 24-48 hours during business days. You'll receive an email
                  confirmation with pricing, payment instructions, and your Order # once verification is complete.
                </p>
                <p>
                  If you have urgent needs or questions about your order status, please contact us directly via
                  our Contact page.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="shipping" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How are orders shipped?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  All peptides are shipped in temperature-controlled packaging to maintain product integrity. We
                  use insulated containers with ice packs to ensure peptides remain at appropriate temperatures
                  during transit.
                </p>
                <p>
                  Shipping details, including tracking information, will be provided once your order has been
                  processed and shipped. Most orders ship within 2-5 business days after payment confirmation.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What is your return policy?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  Due to the nature of peptide products and safety considerations, we cannot accept returns on
                  opened or used products.
                </p>
                <p>
                  If you receive a damaged product or believe there is a quality issue, please contact us
                  immediately with photos and details. We will work with you to resolve the issue promptly.
                </p>
                <p>
                  For unopened products with manufacturing defects or shipping damage, please contact us within
                  48 hours of delivery.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="storage" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How should I store my peptides?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  <strong>Lyophilized (powder) peptides:</strong> Store in a freezer at -20°C (-4°F) or colder
                  in the original sealed vial. Protect from light and moisture.
                </p>
                <p>
                  <strong>Reconstituted (liquid) peptides:</strong> Store in refrigerator at 2-8°C (36-46°F).
                  Use bacteriostatic water for reconstitution when possible for extended shelf life.
                </p>
                <p>
                  For more detailed storage and handling information, please visit our{' '}
                  <Link to="/learn" className="text-[#0A66C2] hover:text-[#E11D2E] underline">
                    Learn
                  </Link>{' '}
                  page.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="compliance" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Are these products legal and safe to purchase?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  Our products are sold for research and educational purposes only. They are not intended to
                  diagnose, treat, cure, or prevent any disease and are not for human consumption.
                </p>
                <p>
                  Purchasers must be 18 years or older and are responsible for ensuring compliance with all local
                  laws and regulations regarding the purchase and possession of research peptides in their
                  jurisdiction.
                </p>
                <p>
                  We recommend consulting with a licensed healthcare professional before using any peptide
                  products. For more information, please review our{' '}
                  <Link to="/policies" className="text-[#0A66C2] hover:text-[#E11D2E] underline">
                    Policies
                  </Link>{' '}
                  page.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="quality" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How do I know your peptides are high quality?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  We work exclusively with established suppliers who maintain rigorous quality standards and
                  provide full documentation for each batch.
                </p>
                <p>
                  All peptides undergo third-party testing including HPLC analysis and mass spectrometry for
                  purity and molecular weight verification. Certificate of Analysis (COA) documentation is
                  available upon request.
                </p>
                <p>
                  For more information about our quality standards, visit our{' '}
                  <Link to="/learn" className="text-[#0A66C2] hover:text-[#E11D2E] underline">
                    Learn
                  </Link>{' '}
                  page.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="support" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                How can I contact customer support?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-3 pt-2">
                <p>
                  We're here to help! You can reach us through our{' '}
                  <Link to="/contact" className="text-[#0A66C2] hover:text-[#E11D2E] underline">
                    Contact
                  </Link>{' '}
                  page.
                </p>
                <p>
                  We typically respond to inquiries within 24 hours during business days. For order-specific
                  questions, please include your Order # in your message for faster assistance.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl">
          <Card className="rounded-2xl border-2" style={{ borderColor: '#0A66C2' }}>
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B1B2B' }}>
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team is ready to help. Reach out with any questions about products, ordering, or our processes.
              </p>
              <Button asChild size="lg" className="bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
