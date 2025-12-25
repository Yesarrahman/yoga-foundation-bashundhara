import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout
      title="Contact YFB Yoga Foundation Bashundhara | Yoga Center in Dhaka"
      description="Contact YFB Yoga Foundation Bashundhara for yoga and meditation sessions in Bashundhara, Dhaka. Call +8801716850590."
      keywords="Contact YFB Yoga, Yoga Center Phone Bashundhara, Meditation Classes Contact Dhaka"
      canonicalUrl="https://yfb-yoga.com/contact"
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up">
              Contact YFB Yoga Foundation Bashundhara
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-up stagger-1">
              Get in touch to join our yoga and meditation sessions in Bashundhara, Dhaka. We welcome everyone to our wellness community.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="heading-section text-foreground mb-8">
                Visit Our Yoga Center in Dhaka
              </h2>

              <div className="space-y-6 mb-12">
                <address className="not-italic">
                  <div className="flex gap-4 p-6 rounded-2xl bg-card shadow-soft">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        21 Afroza Begum Road, Block-I,<br />
                        Bashundhara R/A, Dhaka, Bangladesh
                      </p>
                    </div>
                  </div>
                </address>

                <div className="flex gap-4 p-6 rounded-2xl bg-card shadow-soft">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">Phone</h3>
                    <a
                      href="tel:+8801716850590"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +880 1716-850590
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-6 rounded-2xl bg-card shadow-soft">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">Email</h3>
                    <a
                      href="mailto:info@yfb-yoga.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      info@yfb-yoga.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-6 rounded-2xl bg-card shadow-soft">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">Session Hours</h3>
                    <p className="text-muted-foreground">
                      Daily: 6:00 AM - 8:00 AM<br />
                      <span className="text-sm">Open 7 days a week</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="p-6 rounded-2xl bg-primary text-primary-foreground">
                <h3 className="font-display font-semibold text-xl mb-2">
                  Ready to Join?
                </h3>
                <p className="text-primary-foreground/80 mb-4">
                  Call us directly to join our free yoga sessions in Bashundhara, Dhaka.
                </p>
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                  <a href="tel:+8801716850590">
                    <Phone className="w-5 h-5" />
                    Call: +880 1716-850590
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="p-8 lg:p-10 rounded-3xl bg-card shadow-card">
                <h2 className="font-display font-semibold text-2xl text-foreground mb-2">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground mb-8">
                  Have questions about our yoga programs in Dhaka? We'd love to hear from you.
                </p>

                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      Thank you for contacting YFB Yoga Foundation. We'll respond soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="+880 1XXX-XXXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                        placeholder="Tell us about your interest in yoga..."
                      />
                    </div>

                    <Button type="submit" variant="hero" size="lg" className="w-full">
                      <Send className="w-5 h-5" />
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-section text-foreground mb-4">
              Find Us in Bashundhara, Dhaka
            </h2>
            <p className="text-muted-foreground text-lg">
              Visit our yoga and meditation center at 21 Afroza Begum Road, Block-I, Bashundhara R/A
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.2883655455287!2d90.42529267607706!3d23.81269158696896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7d9b3b5f6c1%3A0x5b8b5b8b5b8b5b8b!2sBashundhara%20R%2FA%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1234567890123!5m2!1sen!2sbd"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="YFB Yoga Foundation Bashundhara location map"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-section text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground text-lg">
                Common questions about our yoga center in Bashundhara, Dhaka
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: 'Are yoga classes at YFB Yoga Foundation free?',
                  a: 'Yes! All our yoga, meditation, and freehand exercise sessions are completely free and open to everyone in Bashundhara and greater Dhaka.',
                },
                {
                  q: 'What time do yoga sessions start?',
                  a: 'Our daily sessions begin at 6:00 AM and run until 8:00 AM. We operate 7 days a week at our Bashundhara location.',
                },
                {
                  q: 'Do I need prior yoga experience to join?',
                  a: 'No experience is required! Our expert yoga mentor welcomes practitioners of all levels, from complete beginners to advanced practitioners.',
                },
                {
                  q: 'What should I bring to a yoga session?',
                  a: 'Just bring comfortable clothing and a positive attitude. Yoga mats are available, but you can bring your own if preferred.',
                },
              ].map((faq, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card shadow-soft">
                  <h3 className="font-display font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
