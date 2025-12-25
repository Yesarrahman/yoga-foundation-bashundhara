import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Heart, Users, Award, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import aboutImage from '@/assets/about-yoga.jpg';
import instructorImage from '@/assets/instructor.jpg';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To promote physical and mental well-being through accessible yoga and meditation practices in Bashundhara, Dhaka.',
    },
    {
      icon: Heart,
      title: 'Our Vision',
      description: 'Creating a healthier, more mindful community in Bangladesh through free wellness programs.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building connections and supporting each other on our wellness journeys in Dhaka.',
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Professional yoga instruction led by certified mentors with years of experience.',
    },
  ];

  const highlights = [
    'Free daily yoga and meditation sessions',
    'Expert yoga mentor with years of experience',
    'Welcoming community environment',
    'Sessions for all skill levels',
    'Focus on both physical and mental wellness',
    'Convenient location in Bashundhara R/A',
  ];

  return (
    <Layout
      title="About YFB Yoga Foundation Bashundhara | Wellness Center in Dhaka"
      description="Learn about YFB Yoga Foundation Bashundhara, a community-driven yoga and meditation center dedicated to mental and physical well-being in Dhaka."
      keywords="About YFB Yoga, Yoga Foundation Bashundhara, Wellness Center Dhaka, Community Yoga Bangladesh"
      canonicalUrl="https://yfb-yoga.com/about"
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up">
              About YFB Yoga Foundation Bashundhara
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-up stagger-1">
              Yoga Freehand Exercise and Meditation (YFM) is a complimentary health awareness exercise club dedicated to promoting physical and mental well-being in Bashundhara, Dhaka.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-card">
                <img
                  src={aboutImage}
                  alt="Community yoga session at YFB Yoga Foundation in Bashundhara Dhaka"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-3xl -z-10" />
            </div>

            <div>
              <h2 className="heading-section text-foreground mb-6">
                Our Story: Wellness for the Community in Dhaka
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to make wellness accessible to everyone in Bashundhara and greater Dhaka, YFB Yoga Foundation has become a cornerstone of community health in the area.
                </p>
                <p>
                  Our center in Bashundhara R/A offers complimentary daily yoga, freehand exercise, and meditation sessions. We believe that physical and mental wellness should be accessible to all, regardless of financial circumstances.
                </p>
                <p>
                  Led by an expert yoga mentor, our programs are designed to help participants of all skill levels improve their flexibility, strength, and mental clarity. Join us each morning at 6 AM for a transformative experience.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {highlights.slice(0, 4).map((highlight) => (
                  <div key={highlight} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-section text-foreground mb-4">
              Our Values & Mission
            </h2>
            <p className="text-muted-foreground text-lg">
              Guiding principles that drive our wellness community in Bashundhara, Dhaka.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <article
                key={value.title}
                className="p-6 rounded-3xl bg-card shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="lg:order-2 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-card">
                <img
                  src={instructorImage}
                  alt="Expert yoga instructor at YFB Yoga Foundation Bashundhara"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/10 rounded-3xl -z-10" />
            </div>

            <div className="lg:order-1">
              <h2 className="heading-section text-foreground mb-6">
                Expert Yoga Mentorship in Dhaka
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Our sessions are led by experienced yoga mentors who bring years of practice and teaching expertise to our community in Bashundhara.
                </p>
                <p>
                  With a focus on proper form, breathing techniques, and mindfulness, our instructors ensure that every participant receives personalized attention and guidance.
                </p>
                <p>
                  Whether you're a complete beginner or an experienced practitioner, our expert team will help you deepen your practice and achieve your wellness goals.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild variant="hero" size="lg">
                  <Link to="/programs">
                    Explore Our Programs
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="heading-section mb-4">
            Join Our Wellness Community
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Become part of our growing yoga and meditation community in Bashundhara, Dhaka. All are welcome!
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link to="/contact">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
