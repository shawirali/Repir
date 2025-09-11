import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight,  Users,  } from 'lucide-react';
import {  Info, Rocket, Phone } from 'lucide-react';
import slider1 from '../../public/dev1.png'
import slider2 from '../../public/dev2.png'
import slider3 from '../../public/dev3.png'
import slider4 from '../../public/dev4.png'
import slider5 from '../../public/dev5.png'


interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: slider1 ,
    title: 'Expert Phone Repair You Can Trust ',
    subtitle: 'Phone Repair ',
    description: 'Professional screen replacements and mobile device repairs with same-day service. Grand opening special pricing available now!',
    ctaText: 'Call (601) 550-8395',
    ctaLink: 'Call (601) 550-8395'
  },
  {
    id: 4,
    image: slider2,
    title: 'Expert Phone Repair You Can Trust ',
    subtitle: 'Phone Repair ',
    description: 'Professional screen replacements and mobile device repairs with same-day service. Grand opening special pricing available now!',
    ctaText: 'Call (601) 550-8395',
    ctaLink: 'Call (601) 550-8395'
  },
  {
    id: 5,
    image: slider3 ,
    title: 'Expert Phone Repair You Can Trust ',
    subtitle: 'Phone Repair ',
    description: 'Professional screen replacements and mobile device repairs with same-day service. Grand opening special pricing available now!',
    ctaText: 'Call (601) 550-8395',
    ctaLink: 'Call (601) 550-8395'
  },
  {
    id: 2,
    image: slider4 ,
    title: 'Expert Phone Repair You Can Trust ',
    subtitle: 'Phone Repair ',
    description: 'Professional screen replacements and mobile device repairs with same-day service. Grand opening special pricing available now!',
    ctaText: 'Call (601) 550-8395',
    ctaLink: 'Call (601) 550-8395'
  },
  {
    id: 3,
    image: slider5 ,
    title: 'Expert Phone Repair You Can Trust ',
    subtitle: 'Phone Repair ',
    description: 'Professional screen replacements and mobile device repairs with same-day service. Grand opening special pricing available now!',
    ctaText: 'Call (601) 550-8395',
    ctaLink: 'Call (601) 550-8395'
  }
];

const Slider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div
      className="relative w-full h-[600px] overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat h-full"
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 h-full bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

          {/* Content */}
          <div className="relative z-10 flex items-center h-full">
            <div className="container mx-auto px-6 lg:px-8">
              <div className="max-w-2xl">
                <div className="mb-6">
                  <p className="text-blue-400 text-lg font-semibold mb-2 tracking-wide uppercase">
                    {slide.subtitle}
                  </p>
                  <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={slide.ctaLink}
                    className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                  >
                    {slide.ctaText}
                  </a>
                  <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300">
                   
                   View Pricing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Stats Bar */}
  {/* Stats Bar */}
<div className="absolute bottom-0 left-0 right-0 z-20 bg-white/5 backdrop-blur-md border-t border-white/10 shadow-[0_-4px_20px_rgba(255,255,255,0.05)] rounded-t-xl">
  <div className="max-w-7xl mx-auto px-6 py-6">
    <div className="flex flex-col md:flex-row justify-between items-center gap-6">

      {/* Left side: Stats + Buttons */}
      <div className="flex flex-col md:flex-row items-center gap-6">

        {/* Happy Clients */}
        <div className="flex items-center space-x-3 text-white">
          <Users className="w-5 h-5 text-cyan-400" />
          <div className="flex flex-col leading-tight">
            <span className="text-xl md:text-2xl font-semibold">10,00+</span>
            <span className="text-xs text-gray-300">Happy Clients</span>
          </div>
        </div>

       <div className="flex space-x-3">
  {/* Learn More */}
  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow hover:shadow-md transition">
    <Info className="w-4 h-4 text-white" />
    Learn More
  </button>

  {/* Get Started */}
  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow hover:shadow-md transition">
    <Rocket className="w-4 h-4 text-white" />
    Get Started
  </button>

  {/* Contact Us */}
  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow hover:shadow-md transition">
    <Phone className="w-4 h-4 text-white" />
    Contact Us
  </button>
</div>

      </div>

      {/* Right side: Scroll text */}
      <div className="text-black/80 text-sm">
        <span className="animate-pulse">↓ Scroll down to explore more</span>
      </div>
    </div>
  </div>
</div>


    </div>
  );
};

export default Slider;
