import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Premium Audio",
      subtitle: "Discover the latest tech innovations",
      description:
        "Up to 50% off on premium earbuds, smartwatches, and more",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200",
      cta: "Shop Audio",
      url: "/products?category=Earbuds",
    },
    {
      id: 2,
      title: "Gaming Accessories",
      subtitle: "Level-up your Gaming",
      description: "High-performance gear for serious gamers",
      image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=1200",
      cta: "Explore Gaming",
      url: "/products?category=Gaming Accessories",
    },
    {
      id: 3,
      title: "Smart Watches",
      subtitle: "Stay Connected",
      description: "Track your fitness and stay connected with the latest smartwatches",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200",
      cta: "Shop Watches",
      url: "/products?category=Smart Watches",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative h-[60vh] md:h-[70vh] overflow-hidden rounded-2xl mt-16">
      {/* Single Active Slide */}
      <div className="relative h-full">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6">
          <div className="max-w-3xl animate-fade-in-up">
            <h3 className="text-base sm:text-lg font-medium text-primary mb-2">
              {slide.subtitle}
            </h3>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-foreground mb-4">
              {slide.title}
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
              {slide.description}
            </p>
            <Link
              to={slide.url}
              className="inline-block px-6 py-3 sm:px-8 sm:py-4 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold text-base sm:text-lg"
            >
              {slide.cta}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="hidden sm:block absolute left-4 sm:left-6 top-1/2 transform -translate-y-1/2 p-3 glass-card hover:glow-on-hover animate-smooth"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-primary" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden sm:block absolute right-4 sm:right-6 top-1/2 transform -translate-y-1/2 p-3 glass-card hover:glow-on-hover animate-smooth"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-primary" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-primary glow-primary"
                : "bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
