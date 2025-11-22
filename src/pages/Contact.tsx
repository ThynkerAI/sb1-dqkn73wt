import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Mail, Phone, Clock } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    console.log('Contact Form Submitted:', formData);

    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24 hours.",
    });

    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#0B1B2B' }}>
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Have a question about our products or ordering process? We're here to help.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#E11D2E' }}>
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: '#0B1B2B' }}>Email</h3>
                <p className="text-sm text-gray-600">support@herolabs.com</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#0A66C2' }}>
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: '#0B1B2B' }}>Phone</h3>
                <p className="text-sm text-gray-600">Available via email</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#0A66C2' }}>
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: '#0B1B2B' }}>Response Time</h3>
                <p className="text-sm text-gray-600">Within 24 hours</p>
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-2xl max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#0B1B2B' }}>
                Send Us a Message
              </h2>

              {submitted && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <AlertDescription className="text-green-800">
                    Thank you for your message! We'll respond within 24 hours.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Name *</Label>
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

                <div>
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-1"
                    rows={6}
                    required
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white"
                >
                  Send Message
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  We typically respond to all inquiries within 24 hours during business days.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3" style={{ color: '#0B1B2B' }}>Before You Contact Us</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                For faster assistance, please check our FAQ page which covers common questions about ordering,
                payment, shipping, and product information.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                If you have questions about a specific order, please include your Order # in your message so we
                can assist you more quickly.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
