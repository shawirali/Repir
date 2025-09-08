import React from 'react';
import { CheckCircle, Phone } from 'lucide-react';

const pricingData = [
  // iPhone Models
  { model: 'iPhone 6 / 7 / 8', price: '$50', category: 'iPhone' },
  { model: 'iPhone XR/XS/XS Max', price: '$55', category: 'iPhone' },
  { model: 'iPhone 11 / 11 Pro', price: '$55', category: 'iPhone' },
  { model: 'iPhone 11 Pro Max', price: '$60', category: 'iPhone' },
  { model: 'iPhone 12 / 12 Pro', price: '$65', category: 'iPhone' },
  { model: 'iPhone 12 Pro Max', price: '$70', category: 'iPhone' },
  { model: 'iPhone 13', price: '$65', category: 'iPhone' },
  { model: 'iPhone 13 Pro', price: '$70', category: 'iPhone' },
  { model: 'iPhone 13 Pro Max', price: '$75', category: 'iPhone' },
  { model: 'iPhone 14 / 14 Plus', price: '$70', category: 'iPhone' },
  { model: 'iPhone 14 Pro', price: '$75', category: 'iPhone' },
  { model: 'iPhone 14 Pro Max', price: '$80', category: 'iPhone' },
  { model: 'iPhone 15', price: '$70', category: 'iPhone' },
  { model: 'iPhone 15 Plus / 15 Pro', price: '$75', category: 'iPhone' },
  { model: 'iPhone 15 Pro Max', price: '$85', category: 'iPhone' },
  { model: 'iPhone 16', price: '$85', category: 'iPhone' },
  { model: 'iPhone 16 Plus', price: '$85', category: 'iPhone' },
  { model: 'iPhone 16 Pro', price: '$125', category: 'iPhone' },
  { model: 'iPhone 16 Pro Max', price: '$145', category: 'iPhone' },
  
  // Other Devices
  { model: 'PS5 HDMI Port', price: '$100', category: 'Gaming' },
  { model: 'iPad Charging Port', price: '$100', category: 'iPad' },
  { model: 'iPad Digitizer 6-10', price: '$70', category: 'iPad' },
];

export default function Pricing() {
  const iphones = pricingData.filter(item => item.category === 'iPhone');
  const others = pricingData.filter(item => item.category !== 'iPhone');

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🎉 GRAND OPENING SPECIAL PRICES
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Screen Replacement Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-2">
            Special pricing for screen replacements from August 20th to September 15th
          </p>
          <p className="text-lg text-gray-700 font-medium">
            All repairs include warranty and professional installation
          </p>
        </div>

        {/* iPhone Pricing */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">iPhone Screen Replacements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {iphones.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-bold text-gray-900">{item.model}</h4>
                  <span className="text-2xl font-bold text-blue-600">{item.price}</span>
                </div>
                <div className="flex items-center text-green-600 mb-3">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Warranty Included</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Book Repair
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Other Devices */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Other Device Repairs</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {others.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-bold text-gray-900">{item.model}</h4>
                  <span className="text-2xl font-bold text-blue-600">{item.price}</span>
                </div>
                <div className="flex items-center text-green-600 mb-3">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Professional Service</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Book Repair
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Samsung & Motorola Notice */}
        <div className="bg-blue-50 rounded-2xl p-8 text-center border-2 border-blue-200">
          <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Samsung & Motorola Repairs</h3>
          <p className="text-lg text-gray-700 mb-6">
            We also repair Samsung and Motorola devices. Call us for custom pricing on your specific model.
          </p>
          <a 
            href="tel:601-550-8395"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call for Pricing
          </a>
        </div>
      </div>
    </section>
  );
}