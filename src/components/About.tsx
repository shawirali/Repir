import React from 'react';
import { Award, Users, Clock, Shield } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Happy Customers', value: '1000+' },
  { icon: Clock, label: 'Average Repair Time', value: '2 Hours' },
  { icon: Award, label: 'Years Experience', value: '5+' },
  { icon: Shield, label: 'Warranty Period', value: '90 Days' }
];

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose Discounts Phone Repair?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're your trusted local experts for mobile device repairs in Hattiesburg. With years of experience 
              and a commitment to quality, we make sure your device works like new again.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Expert Technicians</h3>
                  <p className="text-gray-600">Our certified repair specialists have extensive training on all major device brands.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Fast Turnaround</h3>
                  <p className="text-gray-600">Most screen replacements completed within 2 hours while you wait.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-2 rounded-lg flex-shrink-0">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Quality Guarantee</h3>
                  <p className="text-gray-600">90-day warranty on all repairs gives you peace of mind.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-gray-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                    <IconComponent className="h-10 w-10 text-gray-700 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}