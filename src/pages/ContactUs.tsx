import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactUs = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast({
        title: "Please fill all fields",
        description: "All fields are required to submit your message.",
        variant: "destructive"
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Message sent successfully!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 9131871919"],
      description: "Available 24/7 for your queries"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["tohfaazzz@gmail.com"],
      description: "We'll respond within 6 hours"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["TOHFAAZZ - New Palasia, INDORE", "India"],
      description: "Schedule an appointment"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sunday: 10:00 AM - 6:00 PM"],
      description: "Always here to help"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-0">

        {/* Hero Section */}
        <section className="pt-[16vh] pb-12 bg-gradient-to-br from-primary/5 to-accent/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
                Contact Us
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
                Let's Create Something Beautiful Together
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 -mt-6">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {contactInfo.map((info, index) => (
                <div key={index} className="luxury-card p-6 text-center hover-lift">
                  <info.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-display font-semibold text-primary mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground font-body text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground font-body">
                    {info.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16">
                {/* Contact Form */}
                <div>
                  <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
                      Send Us a Message
                    </h2>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      Have a question about our products or need a custom gift solution?
                      We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your requirements, preferred delivery date, budget, or any special instructions..."
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <Button
                      type="button"
                      size="lg"
                      className="w-full font-semibold"
                      onClick={() => {
                        const message = `Hello TOHFAAZZ! I would like to inquire about your gift hampers.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}`;
                        const whatsappUrl = `https://wa.me/919131871919?text=${encodeURIComponent(message)}`;
                        window.open(whatsappUrl, '_blank');
                      }}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message via WhatsApp
                    </Button>
                  </form>

                  {/* Alternative Contact Methods */}
                  <div className="mt-8 p-6 bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl">
                    <h3 className="text-lg font-display font-semibold text-primary mb-4">
                      Prefer to talk directly?
                    </h3>
                    <div className="space-y-3">
                      <a
                        href="tel:+919131871919"
                        className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span className="font-body">Call us at +91 9131871919</span>
                      </a>
                      <a
                        href="https://wa.me/919131871919"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="font-body">WhatsApp us for instant support</span>
                      </a>
                      <a
                        href="mailto:info@tohfaazz.com"
                        className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span className="font-body">Email us at tohfaazzz@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Map & Address */}
                <div>
                  <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
                      Find Us
                    </h2>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      Located in the heart of India, we serve customers nationwide with our premium
                      gift hamper solutions. Visit our showroom to experience our products firsthand.
                    </p>
                  </div>

                  {/* Google Maps Embed */}
                  <div className="luxury-card overflow-hidden mb-8">
                    <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                        <p className="text-primary font-display font-semibold text-lg mb-2">
                          Interactive Map Coming Soon
                        </p>
                        <p className="text-muted-foreground font-body text-sm">
                          We'll have our exact location available here shortly
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Address Details */}
                  <div className="luxury-card p-6">
                    <h3 className="text-xl font-display font-semibold text-primary mb-4">
                      Our Address
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-body text-muted-foreground">
                            TOHFAAZZ - New Palasia, INDORE<br />
                            INDIA
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-body text-muted-foreground">
                            <strong>Business Hours:</strong><br />
                            Monday - Saturday: 10:00 AM - 8:00 PM<br />
                            Sunday: 10:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Customer Service Info */}
                  <div className="mt-6 luxury-card p-6 bg-gradient-to-br from-primary/5 to-accent/10">
                    <h3 className="text-lg font-display font-semibold text-primary mb-3">
                      Customer Service Promise
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground font-body">
                      <li>• Response within 6 hours via email</li>
                      <li>• 24/7 phone support available</li>
                      <li>• Dedicated account manager for bulk orders</li>
                      <li>• Free consultation for custom hampers</li>
                    </ul>
                  </div>

                  {/* Social Media Links */}
                  <div className="mt-6 luxury-card p-6">
                    <h3 className="text-lg font-display font-semibold text-primary mb-4">
                      Follow Us
                    </h3>
                    <div className="flex space-x-4">
                      <a
                        href="https://www.instagram.com/tohfaazz?igsh=MXN6bDhyMDlpOXI4OA=="
                        className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-full hover:scale-110 transition-transform"
                        title="Follow us on Instagram"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>

                      <a
                        href="https://www.facebook.com/share/1BD3M3JykS/"
                        className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform"
                        title="Like us on Facebook"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>

                      <a
                        href="https://www.linkedin.com/posts/tohfaazz_this-article-highlights-the-importance-of-activity-7374709354744328192-il_e?utm_source=share&utm_medium=member_android&rcm=ACoAAEc2OtoBiCr13zq2X758g0YgdWDh-9wkVYY"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 bg-blue-700 text-white rounded-full hover:scale-110 transition-transform"
                        title="Connect with us on LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>

                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Stay updated with our latest products and offers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactUs;