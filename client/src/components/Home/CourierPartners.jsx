import { ShieldCheck, Clock, Truck, Package } from 'lucide-react';
import tcsLogo from '../../assets/tcs.png';
import leopardLogo from '../../assets/leopard.png';
import mpLogo from '../../assets/m&p.png';
import postexLogo from '../../assets/postex.png';
import postofficeLogo from '../../assets/postoffice.jpg';

const CourierPartners = () => {
  const couriers = [
    {
      name: 'TCS',
      tagline: 'Express Delivery',
      image: tcsLogo
    },
    {
      name: 'Leopard Courier',
      tagline: 'Fast & Reliable',
      image: leopardLogo
    },
    {
      name: 'PostEx',
      tagline: 'Nationwide Network',
      image: postexLogo
    },
    {
      name: 'M&P Express',
      tagline: 'Secure Logistics',
      image: mpLogo
    },
    {
      name: 'Pakistan Post',
      tagline: 'Government Backed',
      image: postofficeLogo
    }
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
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6">
            <Truck className="w-4 h-4 text-primary" />
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Nationwide Logistics
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
            Our Trusted Delivery Partners
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Secure delivery with real-time Cash on Delivery (COD) tracking across Pakistan.
            Your orders are in safe hands from checkout to doorstep.
          </p>
        </div>

        {/* Courier Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {couriers.map((courier, index) => (
            <div
              key={index}
              className="glass-card p-6 md:p-8 text-center hover:glow-on-hover animate-smooth group cursor-pointer
                         relative overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Logo Image Container */}
              <div className="relative z-10 w-24 h-24 mx-auto mb-5 flex items-center justify-center
                            bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900
                            rounded-2xl border-2 border-border shadow-lg
                            group-hover:scale-110 group-hover:shadow-xl group-hover:border-primary/50
                            transition-all duration-500">
                <img
                  src={courier.image}
                  alt={courier.name}
                  className="w-full h-full object-contain p-3"
                />
              </div>
              
              {/* Courier Name */}
              <h3 className="relative z-10 text-base md:text-lg font-bold text-foreground mb-2 
                             group-hover:text-primary transition-colors duration-300">
                {courier.name}
              </h3>
              
              {/* Tagline */}
              <p className="relative z-10 text-xs md:text-sm text-muted-foreground 
                             group-hover:text-muted-foreground/70 transition-colors duration-300">
                {courier.tagline}
              </p>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 
                            w-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent 
                            group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Trust Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 text-center hover:glow-on-hover animate-smooth group">
            <div className="w-12 h-12 mx-auto mb-4 gradient-primary rounded-xl flex items-center justify-center
                          group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">100% Insured Shipments</h4>
            <p className="text-sm text-muted-foreground">Every package is fully insured for your peace of mind</p>
          </div>
          
          <div className="glass-card p-6 text-center hover:glow-on-hover animate-smooth group">
            <div className="w-12 h-12 mx-auto mb-4 gradient-primary rounded-xl flex items-center justify-center
                          group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-6 h-6 text-primary-foreground" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">24-48 Hour Delivery</h4>
            <p className="text-sm text-muted-foreground">Fast and reliable delivery to your doorstep</p>
          </div>
          
          <div className="glass-card p-6 text-center hover:glow-on-hover animate-smooth group">
            <div className="w-12 h-12 mx-auto mb-4 gradient-primary rounded-xl flex items-center justify-center
                          group-hover:scale-110 transition-transform duration-300">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">Real-Time Tracking</h4>
            <p className="text-sm text-muted-foreground">Track your order every step of the way</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourierPartners;
