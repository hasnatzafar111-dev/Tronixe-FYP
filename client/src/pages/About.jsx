import { Users, Target, Award, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do.'
    },
    {
      icon: Award,
      title: 'Quality Products',
      description: 'We ensure all products meet our high standards.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our customers.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Constantly improving our platform and services.'
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About Tronixe</h1>
          <p className="text-base sm:text-xl text-muted-foreground">
            Your trusted e-commerce platform for quality products and exceptional service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {values.map((value, index) => (
            <div key={index} className="glass-card p-6 text-center hover:glow-on-hover animate-smooth">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="glass-card p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded with a vision to make online shopping simple and enjoyable, Tronixe has grown
            to become a trusted platform for thousands of customers worldwide. We believe that
            everyone deserves access to quality products at fair prices, backed by exceptional
            customer service.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;