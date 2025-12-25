import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Brain, Users, Clock, MapPin, Star } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import heroImage from '@/assets/hero-yoga.jpg';
import meditationImage from '@/assets/meditation.jpg';
import exerciseImage from '@/assets/exercise.jpg';
import instructorImage from '@/assets/instructor.jpg';

const Index = () => {
  const benefits = [
    {
      icon: Heart,
      title: 'Physical Wellness',
      description: 'Improve flexibility, strength, and overall physical health through daily yoga practice.',
    },
    {
      icon: Brain,
      title: 'Mental Clarity',
      description: 'Reduce stress and anxiety with meditation techniques for mental peace.',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a welcoming community dedicated to health and wellness in Bashundhara.',
    },
  ];

  const programs = [
    {
      image: meditationImage,
      title: 'Meditation Sessions',
      description: 'Daily guided meditation for inner peace and mental clarity.',
      alt: 'Meditation session at YFB Yoga Foundation Bashundhara Dhaka',
    },
    {
      image: exerciseImage,
      title: 'Freehand Exercise',
      description: 'Build strength and flexibility with our expert-led exercise programs.',
      alt: 'Freehand exercise class at Yoga Center in Bashundhara',
    },
    {
      image: instructorImage,
      title: 'Expert Guidance',
      description: 'Learn from our experienced yoga mentor in Dhaka.',
      alt: 'Yoga instructor at YFB Yoga Foundation Bashundhara',
    },
  ];

  const testimonials = [
    {
      name: 'Fatima Rahman',
      text: 'YFB Yoga has transformed my mornings. The community and instruction are exceptional.',
      rating: 5,
    },
    {
      name: 'Kamal Hossain',
      text: 'Best yoga center in Bashundhara! The free classes make wellness accessible to everyone.',
      rating: 5,
    },
    {
      name: 'Nusrat Jahan',
      text: 'The meditation sessions have helped me manage stress incredibly well.',
      rating: 5,
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Yoga class in session at YFB Yoga Foundation Bashundhara Dhaka"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>

        {/* Content */}
        <div className="container-custom relative z-10 pt-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 opacity-0 animate-fade-up">
              <MapPin className="w-4 h-4" />
              <span>Bashundhara R/A, Dhaka</span>
            </div>
            
            <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up stagger-1">
              Yoga Foundation Bashundhara – Yoga & Meditation Center in Dhaka
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed opacity-0 animate-fade-up stagger-2">
              Discover inner peace and physical wellness at YFB Yoga Foundation. We offer complimentary daily yoga, freehand exercise, and meditation sessions led by expert mentors in the heart of Bashundhara, Dhaka.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Join Our Yoga Sessions in Bashundhara
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="hero-outline" size="lg">
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-md opacity-0 animate-fade-up stagger-4">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-display font-bold text-primary">Free</p>
                <p className="text-xs md:text-sm text-muted-foreground">Daily Classes</p>
              </div>
              <div className="text-center border-x border-border/50">
                <p className="text-2xl md:text-3xl font-display font-bold text-primary">6 AM</p>
                <p className="text-xs md:text-sm text-muted-foreground">Morning Sessions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-display font-bold text-primary">Expert</p>
                <p className="text-xs md:text-sm text-muted-foreground">Yoga Mentor</p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Benefits Section */}
      <section id="benefits" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-section text-foreground mb-4">
              Why Choose YFB Yoga in Bashundhara?
            </h2>
            <p className="text-muted-foreground text-lg">
              Experience holistic wellness through our comprehensive yoga and meditation programs in Dhaka.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="group p-8 rounded-3xl bg-card shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <benefit.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-3 text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
            <div>
              <h2 className="heading-section text-foreground mb-4">
                Yoga & Meditation Programs in Dhaka
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Comprehensive wellness programs designed for all skill levels at our Bashundhara center.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/programs">
                View All Programs
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <article
                key={program.title}
                className="group overflow-hidden rounded-3xl bg-card shadow-soft hover:shadow-hover transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl mb-2 text-foreground">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground">{program.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-section mb-4">
              What Our Community Says
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Hear from members of our yoga community in Bashundhara, Dhaka.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <article
                key={testimonial.name}
                className="p-8 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg mb-6 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
                <cite className="font-display font-semibold not-italic">
                  {testimonial.name}
                </cite>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-secondary p-12 lg:p-16 text-center">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="heading-section text-foreground mb-4">
                Start Your Wellness Journey Today
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Join our free yoga and meditation sessions in Bashundhara, Dhaka. Experience the transformative power of daily practice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="hero" size="lg">
                  <Link to="/contact">
                    Join a Session
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="tel:+8801716850590">
                    <Clock className="w-5 h-5" />
                    Call: +880 1716-850590
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
