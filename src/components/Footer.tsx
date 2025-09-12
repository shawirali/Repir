'use client'
import React from 'react';
import { Smartphone, MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Discounts Phone Repair</h3>
                <p className="text-gray-400">Expert Mobile Repairs</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted local mobile device repair shop in Hattiesburg. We fix smartphones, tablets, 
              and gaming devices with quality parts and expert service.
            </p>
            <div className="bg-blue-600 rounded-lg p-4">
              <p className="font-bold text-lg mb-2">Grand Opening Special!</p>
              <p className="text-blue-100">Special pricing through September 15th</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-300 hover:text-blue-300 transition-colors">Our Services</a></li>
              <li><a href="#pricing" className="text-gray-300 hover:text-blue-300 transition-colors">Pricing</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-blue-300 transition-colors">Contact Us</a></li>
              <li><a href="tel:601-550-8395" className="text-blue-300 hover:text-blue-200 transition-colors font-medium">Call Now</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">(601) 550-8395</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <div className="text-gray-300">
                  <p>102 N 38 Ave, Suite B</p>
                  <p>Hattiesburg, MS 39401</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-400 mt-1" />
                <div className="text-gray-300 text-sm">
                  <p>Mon-Fri: 9 AM - 7 PM</p>
                  <p>Sat: 10 AM - 6 PM</p>
                  <p>Sun: 12 PM - 5 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2023 To 2025 Discounts Phone Repair. Powered by <a href="https://qbtechsolution.com" className="hover:text-blue-300 transition-colors">QBtechsolution.com</a>
            </p>

            {/* Social Media Icons */}
            <div className="flex space-x-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-blue-500 transition-colors" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5 text-gray-400 hover:text-pink-500 transition-colors" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400 transition-colors" />
              </a>
            </div>

            {/* Policies */}
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-gray-300 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-gray-300 text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
