import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Users, Calendar, Sun, Moon, Sparkles, Leaf } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import meditationImage from '@/assets/meditation.jpg';
import exerciseImage from '@/assets/exercise.jpg';
import heroImage from '@/assets/hero-yoga.jpg';

const Programs = () => {
  const programs = [
    {
      icon: Sun,
      title: 'Morning Yoga Sessions',
      subtitle: 'Daily Practice in Bashundhara',
      description: 'Start your day with energizing yoga sessions designed to awaken your body and mind. Our morning classes in Bashundhara, Dhaka focus on sun salutations, breathing exercises, and flexibility training.',
      image: heroImage,
      alt: 'Morning yoga class at YFB Yoga Foundation Bashundhara Dhaka',
      schedule: 'Daily 6:00 AM - 7:00 AM',
      level: 'All Levels',
      features: ['Sun Salutations', 'Pranayama Breathing', 'Flexibility Training', 'Strength Building'],
    },
    {
      icon: Moon,
      title: 'Meditation & Mindfulness',
      subtitle: 'Mental Wellness in Dhaka',
      description: 'Find inner peace through guided meditation sessions. Our meditation programs at our Bashundhara center help reduce stress, improve focus, and cultivate mindfulness for daily life.',
      image: meditationImage,
      alt: 'Meditation session at Yoga Center in Bashundhara Dhaka',
      schedule: 'Daily 7:00 AM - 8:00 AM',
      level: 'All Levels',
      features: ['Guided Meditation', 'Breathing Techniques', 'Stress Reduction', 'Mental Clarity'],
    },
    {
      icon: Sparkles,
      title: 'Freehand Exercise',
      subtitle: 'Physical Fitness Training',
      description: 'Build strength and improve overall fitness with our freehand exercise program. No equipment needed – just your body and determination at our Dhaka wellness center.',
      image: exerciseImage,
      alt: 'Freehand exercise class at YFB Yoga Foundation Dhaka',
      schedule: 'Daily 6:30 AM - 7:30 AM',
      level: 'All Levels',
      features: ['Bodyweight Exercises', 'Core Strengthening', 'Cardio Fitness', 'Muscle Toning'],
    },
  ];

  const weeklySchedule = [
    { day: 'Sunday', sessions: ['Morning Yoga', 'Meditation'] },
    { day: 'Monday', sessions: ['Freehand Exercise', 'Yoga'] },
    { day: 'Tuesday', sessions: ['Morning Yoga', 'Meditation'] },
    { day: 'Wednesday', sessions: ['Freehand Exercise', 'Yoga'] },
    { day: 'Thursday', sessions: ['Morning Yoga', 'Meditation'] },
    { day: 'Friday', sessions: ['Special Wellness Session'] },
    { day: 'Saturday', sessions: ['Community Yoga', 'Group Meditation'] },
  ];

  return (
    <Layout
      title="Yoga & Meditation Programs in Dhaka | YFB Yoga Foundation"
      description="Explore daily yoga, freehand exercise, and meditation programs at YFB Yoga Foundation Bashundhara, Dhaka."
      keywords="Yoga Programs Dhaka, Meditation Classes Bashundhara, Freehand Exercise Bangladesh, Wellness Programs Dhaka"
      canonicalUrl="https://yfb-yoga.com/programs"
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              <span>Free Classes • All Levels Welcome</span>
            </div>
            <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up">
              Yoga & Meditation Programs in Bashundhara, Dhaka
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-up stagger-1">
              Discover our comprehensive wellness programs designed for physical and mental well-being. Join our expert-led sessions in the heart of Bashundhara, Dhaka.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {programs.map((program, index) => (
              <article
                key={program.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative rounded-3xl overflow-hidden shadow-card group">
                    <img
                      src={program.image}
                      alt={program.alt}
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                      <div className="px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="font-medium">{program.schedule}</span>
                        </div>
                      </div>
                      <div className="px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-primary" />
                          <span className="font-medium">{program.level}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    <program.icon className="w-4 h-4" />
                    <span>{program.subtitle}</span>
                  </div>
                  
                  <h2 className="heading-section text-foreground mb-4">
                    {program.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {program.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {program.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl bg-secondary/50"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm font-medium text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild variant="hero" size="lg">
                    <Link to="/contact">
                      Join This Program
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="heading-section text-foreground mb-4">
              Weekly Schedule at YFB Bashundhara
            </h2>
            <p className="text-muted-foreground text-lg">
              Plan your wellness journey with our regular class schedule in Dhaka.
            </p>
          </div>

          <div className="grid md:grid-cols-7 gap-4">
            {weeklySchedule.map((day) => (
              <div
                key={day.day}
                className="p-6 rounded-2xl bg-card shadow-soft text-center"
              >
                <h3 className="font-display font-semibold text-foreground mb-4">
                  {day.day}
                </h3>
                <div className="space-y-2">
                  {day.sessions.map((session) => (
                    <div
                      key={session}
                      className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                    >
                      {session}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-card shadow-soft">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">All sessions start at 6:00 AM</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-12 lg:p-16 text-center text-primary-foreground">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="heading-section mb-4">
                Ready to Start Your Yoga Journey?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Join our free yoga and meditation programs in Bashundhara, Dhaka. No experience necessary – all are welcome!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="secondary" size="lg">
                  <Link to="/contact">
                    Contact Us Today
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a href="tel:+8801716850590">Call: +880 1716-850590</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
