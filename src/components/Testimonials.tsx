import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    text: 'Amazing service! My iPhone screen was replaced in under 2 hours and looks brand new. The pricing was very reasonable too.',
    rating: 5,
    device: 'iPhone 13'
  },
  {
    name: 'Mike Rodriguez',
    text: 'Professional and fast! They saved my water-damaged phone when I thought it was completely ruined. Highly recommend!',
    rating: 5,
    device: 'Samsung Galaxy'
  },
  {
    name: 'Emily Chen',
    text: 'Great experience from start to finish. Fair pricing, quality work, and excellent customer service. Will definitely return.',
    rating: 5,
    device: 'iPhone 15 Pro'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600">
            Don't just take our word for it – see what our satisfied customers have to say
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <Quote className="h-8 w-8 text-blue-600 mb-4" />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.device} Repair</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}