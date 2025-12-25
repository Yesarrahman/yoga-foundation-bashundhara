import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, X, Camera } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import heroImage from '@/assets/hero-yoga.jpg';
import aboutImage from '@/assets/about-yoga.jpg';
import meditationImage from '@/assets/meditation.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: gallery1,
      alt: 'Yoga class session at YFB Yoga Foundation Bashundhara Dhaka',
      category: 'Yoga Classes',
    },
    {
      src: gallery2,
      alt: 'Outdoor morning meditation in Bashundhara Dhaka',
      category: 'Meditation',
    },
    {
      src: heroImage,
      alt: 'Group yoga practice at YFB Yoga Center Dhaka',
      category: 'Yoga Classes',
    },
    {
      src: gallery3,
      alt: 'Warrior pose practice at Yoga Center Bashundhara',
      category: 'Yoga Classes',
    },
    {
      src: gallery4,
      alt: 'Community exercise class at YFB Yoga Foundation',
      category: 'Exercise',
    },
    {
      src: aboutImage,
      alt: 'Outdoor yoga session in Bashundhara Dhaka Bangladesh',
      category: 'Community',
    },
    {
      src: gallery5,
      alt: 'Relaxation and breathing exercise at YFB Yoga Dhaka',
      category: 'Meditation',
    },
    {
      src: meditationImage,
      alt: 'Mindfulness meditation at Yoga Center in Dhaka',
      category: 'Meditation',
    },
    {
      src: gallery6,
      alt: 'Community yoga event at YFB Yoga Foundation Bashundhara',
      category: 'Community',
    },
  ];

  return (
    <Layout
      title="Yoga Classes Gallery | YFB Yoga Foundation Bashundhara"
      description="View photos from yoga and meditation sessions at YFB Yoga Foundation Bashundhara, Dhaka."
      keywords="Yoga Gallery Dhaka, Meditation Photos Bashundhara, Yoga Classes Pictures Bangladesh"
      canonicalUrl="https://yfb-yoga.com/gallery"
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Camera className="w-4 h-4" />
              <span>Our Yoga Community</span>
            </div>
            <h1 className="heading-display text-foreground mb-6 opacity-0 animate-fade-up">
              Gallery: Yoga & Meditation in Bashundhara
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-up stagger-1">
              Explore moments from our yoga classes, meditation sessions, and community events at YFB Yoga Foundation in Dhaka.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image.src)}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label={`View larger: ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    {image.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 text-background" />
          </button>
          <img
            src={selectedImage}
            alt="Enlarged gallery image from YFB Yoga Foundation Bashundhara"
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom text-center">
          <h2 className="heading-section text-foreground mb-4">
            Be Part of Our Community
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Join our yoga and meditation sessions in Bashundhara, Dhaka. Your wellness journey starts here!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                Join a Session
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/programs">View Programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
