import React from 'react';
import { Smartphone, Battery, Droplets, BatteryCharging , Volume2, Camera } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Screen Replacement',
    description: 'Cracked or shattered screen? We replace screens for all major phone models with high-quality parts.',
    features: ['High-quality LCD/OLED displays', 'Same-day service available', 'Warranty included']
  },
  {
    icon: Battery,
    title: 'Battery Replacement',
    description: 'Is your phone dying quickly? We install genuine batteries to restore your device\'s power.',
    features: ['Genuine battery parts', 'Quick 30-minute service', 'Performance testing included']
  },
  {
    icon: Droplets,
    title: 'Water Damage Repair',
    description: 'Dropped your phone in water? Our specialized drying and repair process can save your device.',
    features: ['Professional cleaning process', 'Component-level repair', 'Data recovery assistance']
  },
  {
    icon: BatteryCharging ,
    title: 'Charging Port Repair',
    description: 'Phone not charging properly? We repair and replace charging ports for reliable connectivity.',
    features: ['Port cleaning and repair', 'Replacement if necessary', 'Cable compatibility testing']
  },
  {
    icon: Volume2,
    title: 'Speaker & Audio',
    description: 'Audio problems affecting calls or media? We fix speakers, microphones, and audio components.',
    features: ['Speaker replacement', 'Microphone repair', 'Audio quality testing']
  },
  {
    icon: Camera,
    title: 'Camera Repair',
    description: 'Blurry photos or camera not working? We repair both front and rear cameras to restore clarity.',
    features: ['Lens replacement', 'Camera module repair', 'Focus calibration']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Repair Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We specialize in comprehensive mobile device repairs with fast turnaround times and quality guarantees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}