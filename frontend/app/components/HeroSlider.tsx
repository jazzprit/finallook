'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    image: '/slider-1.jpg',
    badge: '✨ PRECISION CRAFTSMANSHIP',
    title: 'Master Fades & Hair Styling',
    description: 'Experience tailored haircuts, razor fades, and executive styling by Vancouver’s top master barbers.',
  },
  {
    id: 2,
    image: '/slider-2.jpg',
    badge: '💈 LUXURY GROOMING EXPERIENCE',
    title: 'Classic Hot Towel Shaves',
    description: 'Relax with traditional straight razor shaves, rich lather treatments, and essential oil hot towels.',
  },
  {
    id: 3,
    image: '/slider-3.jpg',
    badge: '👑 BESPOKE BEARD SCULPTING',
    title: 'Beard Trims & Mustache Design',
    description: 'Keep your beard sharp and well-groomed with specialized scissor trims and line-up detailing.',
  },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#1C1613]">
      {/* Slider Slides */}
      <div className="relative min-h-[75vh] md:min-h-[80vh] flex items-center justify-center">
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center justify-center ${
                isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Image Background with Dark Warm Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-out transform scale-105"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613] via-[#1C1613]/70 to-[#1C1613]/40"></div>
              </div>

              {/* Slide Content Overlay */}
              <div className="relative z-20 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-6 py-16">
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#C87A1E]/20 border-2 border-[#C87A1E]/50 rounded-full text-[#F4EFE6] text-xs font-black uppercase tracking-widest backdrop-blur-md">
                  <span>{slide.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-black text-[#F4EFE6] tracking-tight leading-tight uppercase drop-shadow-lg">
                  {slide.title}
                </h1>

                <p className="text-[#E8DED1] text-base sm:text-xl max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
                  {slide.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href="/book"
                    className="w-full sm:w-auto px-8 py-4 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-2xl shadow-xl shadow-[#C87A1E]/40 transition-all text-base uppercase tracking-wider border-2 border-[#A15F10]"
                  >
                    Book Appointment Now
                  </Link>
                  <Link
                    href="/services"
                    className="w-full sm:w-auto px-8 py-4 bg-[#EAE3D2]/90 backdrop-blur-md border-2 border-[#CFC3B0] hover:border-[#C87A1E] text-[#2C221E] font-bold rounded-2xl transition-all text-base shadow-lg"
                  >
                    View Services & Pricing
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Left / Right Control Arrows */}
      <button
        type="button"
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#1C1613]/60 hover:bg-[#C87A1E] text-[#F4EFE6] backdrop-blur-md border border-[#C87A1E]/40 transition-all shadow-lg"
        aria-label="Previous Slide"
      >
        &#10094;
      </button>
      <button
        type="button"
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#1C1613]/60 hover:bg-[#C87A1E] text-[#F4EFE6] backdrop-blur-md border border-[#C87A1E]/40 transition-all shadow-lg"
        aria-label="Next Slide"
      >
        &#10095;
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            className={`h-3 rounded-full transition-all ${
              idx === currentIndex ? 'w-8 bg-[#C87A1E]' : 'w-3 bg-[#F4EFE6]/50 hover:bg-[#F4EFE6]'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
