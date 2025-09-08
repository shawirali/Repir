import React from 'react';
import { Smartphone, Shield, Clock, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 lg:py-32">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Expert Phone Repair
              <span className="block text-blue-200">You Can Trust</span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-2xl">
              Professional screen replacements and mobile device repairs with same-day service. 
              Grand opening special pricing available now!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="tel:601-550-8395"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Call (601) 550-8395
              </a>
              <a 
                href="#pricing"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                View Pricing
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300">
              <Shield className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Warranty</h3>
              <p className="text-blue-100">Quality guarantee on all repairs</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300">
              <Clock className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Fast Service</h3>
              <p className="text-blue-100">Most repairs done same day</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300">
              <Star className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Expert Care</h3>
              <p className="text-blue-100">Certified repair technicians</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300">
              <Smartphone className="h-12 w-12 text-blue-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">All Devices</h3>
              <p className="text-blue-100">iPhone, Samsung, & more</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}