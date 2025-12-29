"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react"
import AnimatedSection from "./AnimatedSection";

export default function AboutUs() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const locations = [
    { 
      name: "Lagos", 
      description: "Commercial hub with premium land investments",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Abuja", 
      description: "Federal capital with prime land opportunities",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Port Harcourt", 
      description: "Oil-rich city with prime lands",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Kano", 
      description: "Northern commercial center",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Ibadan", 
      description: "Historic city with growing land investments",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Enugu", 
      description: "Coal city with affordable land opportunities",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Kaduna", 
      description: "Northern hub with diverse land options",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Benin City", 
      description: "Historic capital with modern land developments",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Warri", 
      description: "Oil city with prime land investments",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
    { 
      name: "Calabar", 
      description: "Coastal city with scenic land opportunities",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80"
    },
  ];

  const itemsPerView = 3;
  const totalSlides = Math.ceil(locations.length / itemsPerView);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
      }, 4000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const howWeWork = [
    {
      title: "Land Search",
      description: "Browse through our extensive collection of verified land properties",
    },
    {
      title: "Expert Consultation",
      description: "Get professional advice from our experienced land investment specialists",
    },
    {
      title: "Site Visits",
      description: "Schedule visits to inspect land before making investment decisions",
    },
    {
      title: "Legal Support",
      description: "We assist with documentation and legal processes for land acquisition",
    },
  ];

  return (
    <AnimatedSection>
      <section className="py-16 bg-gradient-to-b from-primary-green to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-primary-green flex-1 max-w-20"></div>
            <h2 className="text-5xl md:text-6xl font-black text-white">
              ABOUT
            </h2>
            <div className="h-px bg-primary-green flex-1 max-w-20"></div>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-white">
            LandEquity Africa
          </p>
        </div>

        {/* How We Work Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-white">
            How We Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {howWeWork.map((step, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all border-t-4 border-primary-green hover:border-primary-green-light border border-gray-800"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-green rounded-lg flex items-center justify-center">
                      <span className="text-white text-xl font-bold">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Locations Section - Sliding Carousel */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Our Locations
            </h3>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-12 h-0.5 bg-primary-green"></div>
              <div className="w-2 h-2 bg-primary-green rounded-full"></div>
              <div className="w-12 h-0.5 bg-primary-green"></div>
            </div>
            <p className="text-xl text-white font-semibold">
              {locations.length}+ Locations Across Nigeria
            </p>
          </div>

          <div 
            className="relative overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="min-w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                    {locations
                      .slice(slideIndex * itemsPerView, slideIndex * itemsPerView + itemsPerView)
                      .map((location, index) => (
                        <div
                          key={slideIndex * itemsPerView + index}
                          className="bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-800"
                        >
                          <div className="relative h-48 w-full">
                            <Image
                              src={location.image}
                              alt={location.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-green/80 to-transparent"></div>
                            <div className="absolute bottom-4 left-4">
                              <h4 className="text-2xl font-bold text-white">
                                {location.name}
                              </h4>
                            </div>
                          </div>
                          <div className="p-4 bg-gray-900">
                            <p className="text-gray-400">{location.description}</p>
                            <button className="mt-3 text-primary-green font-semibold hover:text-primary-green-light transition-colors">
                              View Properties →
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary-green/90 hover:bg-primary-green text-white p-3 rounded-full shadow-lg transition-all z-10"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-green/90 hover:bg-primary-green text-white p-3 rounded-full shadow-lg transition-all z-10"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary-green"
                    : "w-2 bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}

