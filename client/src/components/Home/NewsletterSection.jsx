import { useState } from "react";
import { Mail, Send, Sparkles, Gift, Bell, Zap } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const benefits = [
    { icon: Gift, text: "Exclusive Deals" },
    { icon: Bell, text: "Early Access" },
    { icon: Zap, text: "Flash Sales" }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
        backgroundSize: '48px 48px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="glass-panel text-center p-8 md:p-12 lg:p-16 rounded-3xl max-w-4xl mx-auto">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-8 gradient-primary rounded-2xl flex items-center justify-center shadow-xl group hover:scale-110 transition-transform duration-300">
            <Mail className="w-10 h-10 text-primary-foreground" />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Newsletter
            </p>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Stay in the Loop
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Subscribe to our newsletter and be the first to know about exclusive deals, new arrivals, and special offers tailored just for you.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <benefit.icon className="w-4 h-4 text-primary" />
                <span>{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-secondary border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-foreground placeholder-muted-foreground transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 gradient-primary text-primary-foreground rounded-xl hover:glow-on-hover animate-smooth font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span>Subscribe</span>
            </button>
          </form>

          {/* Privacy Note */}
          <p className="text-sm text-muted-foreground mt-6 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
