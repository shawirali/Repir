import React from 'react';
import { MapPin, Phone, Clock, Mail, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get Your Device Fixed Today</h2>
          <p className="text-xl text-gray-300">
            Visit our shop in Hattiesburg or call us to schedule your repair
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Phone</h3>
                <a href="tel:601-550-8395" className="text-blue-300 hover:text-blue-200 text-lg transition-colors">
                  (601) 550-8395
                </a>
                <p className="text-gray-400 text-sm mt-1">Call for immediate assistance</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Location</h3>
                <p className="text-gray-300">
                  102 N 38 Ave, Suite B<br />
                  Hattiesburg, MS 39401
                </p>
                <a 
                  href="https://maps.google.com/?q=102+N+38+Ave+Suite+B+Hattiesburg+MS+39401" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-300 hover:text-blue-200 text-sm mt-2 transition-colors"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View on Maps
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Hours</h3>
                <div className="text-gray-300 space-y-1">
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: 12:00 PM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Device & Issue</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    placeholder="Describe your device and the issue you're experiencing..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 text-center">
          <div className="bg-red-600 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
            <p className="text-red-100 mb-6">
              Have a device emergency? Call us right now for urgent repair assistance.
            </p>
            <a 
              href="tel:601-550-8395"
              className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 transition-colors inline-flex items-center"
            >
              <Phone className="h-6 w-6 mr-2" />
              Emergency Repair Line
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}