import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent } from '../components/ui/card';

export function Learn() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 px-4" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#0B1B2B' }}>
            Learn About Peptides
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Understanding peptides, their proper handling, and our commitment to quality.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="what-are-peptides" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                What Are Peptides?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-4 pt-2">
                <p>
                  Peptides are short chains of amino acids that serve as building blocks for proteins. They play
                  crucial roles in various biological processes and have been the subject of extensive research in
                  recent years.
                </p>
                <p>
                  Research peptides are typically synthesized for laboratory use and educational purposes. They are
                  studied for their potential applications in various scientific fields.
                </p>
                <p>
                  <strong>Individual Peptides</strong> contain a single peptide compound, allowing for precise
                  research and educational exploration of specific mechanisms.
                </p>
                <p>
                  <strong>Peptide Blends</strong> combine multiple peptides in carefully considered ratios,
                  designed to explore synergistic interactions between different compounds.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="storage-handling" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Storage & Handling
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-4 pt-2">
                <p>
                  Proper storage and handling are critical to maintaining peptide stability and integrity.
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Lyophilized (Powder) Form:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Store in a freezer at -20°C (-4°F) or colder</li>
                    <li>Keep in original sealed vial until ready for use</li>
                    <li>Protect from light and moisture</li>
                    <li>Typically stable for extended periods when stored properly</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Reconstituted (Liquid) Form:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Store in refrigerator at 2-8°C (36-46°F)</li>
                    <li>Use bacteriostatic water for reconstitution when possible</li>
                    <li>Avoid repeated freeze-thaw cycles</li>
                    <li>Use within recommended timeframe after reconstitution</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">General Guidelines:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Always allow vials to reach room temperature before opening</li>
                    <li>Use sterile technique when handling</li>
                    <li>Swirl gently; do not shake vigorously</li>
                    <li>Keep detailed records of reconstitution dates</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sourcing-quality" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Sourcing & Quality
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-4 pt-2">
                <p>
                  Quality and purity are paramount when it comes to research peptides. Our commitment to excellence
                  includes:
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Manufacturing Standards:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Synthesized using solid-phase peptide synthesis (SPPS)</li>
                    <li>Produced in facilities following good manufacturing practices</li>
                    <li>Multiple purification steps to ensure high purity</li>
                    <li>Strict quality control at every stage</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Testing & Verification:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Third-party laboratory testing for purity verification</li>
                    <li>HPLC (High-Performance Liquid Chromatography) analysis</li>
                    <li>Mass spectrometry for molecular weight confirmation</li>
                    <li>Certificate of Analysis (COA) available upon request</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Our Commitment:</h4>
                  <p>
                    We work with established suppliers who maintain rigorous quality standards and provide full
                    documentation for each batch. Transparency and quality assurance are core to our operations.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="reconstitution" className="border rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Reconstitution Guide
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed space-y-4 pt-2">
                <p>
                  Reconstitution is the process of mixing lyophilized peptide powder with a sterile liquid (typically
                  bacteriostatic water) to create a usable solution.
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Basic Steps:</h4>
                  <ol className="list-decimal pl-6 space-y-2">
                    <li>Allow the lyophilized vial and bacteriostatic water to reach room temperature</li>
                    <li>Clean the rubber stopper with an alcohol swab</li>
                    <li>Draw the desired amount of bacteriostatic water into a sterile syringe</li>
                    <li>Insert the needle at an angle and slowly inject the liquid down the side of the vial</li>
                    <li>Swirl gently (do not shake) until powder is fully dissolved</li>
                    <li>Store reconstituted solution in refrigerator</li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Reconstitution Volume:</h4>
                  <p>
                    The amount of bacteriostatic water you use will determine the concentration of your solution.
                    Common reconstitution volumes range from 2-5 mL depending on the total peptide content and desired
                    dosing convenience.
                  </p>
                </div>
                <p className="text-sm italic">
                  Note: This information is for educational purposes. Always consult appropriate resources and
                  professionals for specific protocols.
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
                Ready to Explore Our Catalog?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Browse our selection of premium peptides and blends, all available with a straightforward order
                process.
              </p>
              <Button asChild size="lg" className="bg-[#E11D2E] hover:bg-[#E11D2E]/90 text-white">
                <Link to="/shop">Shop Peptides</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
