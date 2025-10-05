import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-[12vh]">
        {/* Hero Section */}
        <section className="pt-12 pb-8 bg-gradient-to-br from-primary/5 to-accent/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
                Your Privacy is Our Priority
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
                    Information We Collect
                  </h2>
                  <p className="font-body leading-relaxed mb-4">
                    At TOHFAAZZ, we collect information you provide directly to us, such as when you:
                  </p>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>Fill out our contact forms</li>
                    <li>Place an order for gift hampers</li>
                    <li>Subscribe to our newsletter</li>
                    <li>Communicate with us via phone, email, or WhatsApp</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    How We Use Your Information
                  </h2>
                  <p className="font-body leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 font-body">
                    <li>Process and fulfill your orders</li>
                    <li>Communicate with you about your orders and our services</li>
                    <li>Improve our products and services</li>
                    <li>Send you promotional communications (with your consent)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Information Sharing
                  </h2>
                  <p className="font-body leading-relaxed">
                    We do not sell, trade, or otherwise transfer your personal information to third parties 
                    without your consent, except as described in this privacy policy or as required by law.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Data Security
                  </h2>
                  <p className="font-body leading-relaxed">
                    We implement appropriate security measures to protect your personal information against 
                    unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary mb-4">
                    Contact Us
                  </h2>
                  <p className="font-body leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at:
                  </p>
                  <div className="mt-4 p-4 bg-accent/5 rounded-lg">
                    <p className="font-body">
                      Email: info@tohfaazz.com<br/>
                      Phone: +91 91318 71919<br/>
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

export default PrivacyPolicy;