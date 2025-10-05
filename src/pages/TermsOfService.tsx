import React from 'react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-[12vh]">
        {/* Hero Section */}
        <section className="pt-12 pb-8 bg-gradient-to-br from-primary/5 to-accent/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
                Terms of Service
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
                Terms and Conditions for Our Services
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <div className="space-y-8 text-muted-foreground">
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Acceptance of Terms
                  </h2>
                  <p className="font-body leading-relaxed">
                    By accessing and using TOHFAAZZ services, you accept and agree to be bound by the 
                    terms and provision of this agreement.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Products and Services
                  </h2>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>We specialize in premium gift hampers for corporate, wedding, party, and business occasions</li>
                    <li>All products are subject to availability</li>
                    <li>We reserve the right to modify or discontinue products without notice</li>
                    <li>Custom orders require advance notice and confirmation</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Orders and Payment
                  </h2>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>Orders are confirmed upon payment receipt</li>
                    <li>Prices are subject to change without notice</li>
                    <li>Payment must be made in full before delivery</li>
                    <li>We accept various payment methods as communicated during order placement</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Delivery Policy
                  </h2>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>Delivery times are estimates and may vary based on location</li>
                    <li>We are not responsible for delays due to circumstances beyond our control</li>
                    <li>Delivery address must be accurate and complete</li>
                    <li>Additional charges may apply for remote locations</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Cancellation and Returns
                  </h2>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>Cancellations must be requested within 24 hours of order placement</li>
                    <li>Custom orders cannot be cancelled once production begins</li>
                    <li>Returns are accepted only for damaged or defective items</li>
                    <li>Perishable items cannot be returned</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Limitation of Liability
                  </h2>
                  <p className="font-body leading-relaxed">
                    TOHFAAZZ shall not be liable for any indirect, incidental, special, consequential, 
                    or punitive damages, including without limitation, loss of profits, data, use, or goodwill.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Contact Information
                  </h2>
                  <p className="font-body leading-relaxed mb-4">
                    For questions regarding these terms, please contact us:
                  </p>
                  <div className="p-4 bg-accent/5 rounded-lg">
                    <p className="font-body">
                      Email: info@tohfaazz.com<br/>
                      Phone: +91 91318 71919<br/>
                      WhatsApp: +91 91318 71919<br/>
                      Address: Premium Gift Solutions, India
                    </p>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground/60 font-body">
                  <p>Last updated: {new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;