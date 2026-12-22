import { Truck, Shield, Headset, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';

const FeatureSection = () => {
  const features = [
    {
      icon: Truck,
      title: 'Cash on Delivery',
      description: 'Pay when you receive your order with complete peace of mind'
    },
    {
      icon: Headset,
      title: '24/7 Support',
      description: 'Dedicated customer support available anytime you need help'
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '7-day hassle-free return policy for your complete satisfaction'
    }
  ];

  const benefits = [
    'Premium Quality Products',
    'Fast & Reliable Delivery',
    'Exceptional Customer Service',
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-gray-100/80 dark:via-gray-900/30 dark:to-gray-900/50" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
        backgroundSize: '48px 48px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          {/* Left Section - Why Choose Us */}
          <div className="lg:w-2/5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Why Choose Us
              </p>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Experience the Tronixe Difference
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
              We're committed to providing exceptional service, quality products, and a seamless shopping experience that keeps you coming back. Your satisfaction is our priority.
            </p>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium group-hover:text-primary transition-colors">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Feature Cards */}
          <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-8 text-center hover:glow-on-hover animate-smooth group
                           relative overflow-hidden"
              >
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent 
                              opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon Container */}
                <div className="relative z-10 w-20 h-20 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center
                              shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-500">
                  <feature.icon className="w-10 h-10 text-primary-foreground" />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-muted-foreground leading-relaxed group-hover:text-muted-foreground/80 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 
                              w-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent 
                              group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;