import React from 'react';
import price1 from '../../public/dev13.png'
import price2 from '../../public/dev14.png'
import price3 from '../../public/dev15.png'
import price4 from '../../public/dev16.png'


function App() {
const deviceCategories = [
  {
    id: 'cellphone',
    name: 'Cell Phone',
    image: price1,
    description: 'iPhone, Samsung, and more'
  },
  {
    id: 'computer',
    name: 'Computer',
    image: price2,
    description: 'Desktop, laptop repairs'
  },
  {
    id: 'tablet',
    name: 'Tablet',
    image: price3,
    description: 'iPad, Android tablets'
  },
  {
    id: 'gaming',
    name: 'Gaming Console',
    image: price4,
    description: 'PlayStation, Xbox, Switch'
    
  }
];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            What would you like to fix today?
          </h1>
          
          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-flex items-center gap-2">
            <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            </span>
            START A REPAIR
          </button>
        </div>

        {/* Device Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deviceCategories.map((category) => {
            return (
              <div
                key={category.id}
                className="bg-white rounded-2xl border border-gray-200 p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              >
                {/* Device Image */}
                <div className="mb-6 flex justify-center">
                  <div className="w-60 h-60 rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-200">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                </div>
                
                {/* Category Name */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {category.name}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Professional Repair Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our certified technicians provide fast, reliable repairs for all your devices. 
              From screen replacements to hardware upgrades, we've got you covered with 
              industry-leading warranties and competitive pricing.
            </p>
            <div className="flex justify-center gap-8 mt-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                Fast Turnaround
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                Certified Techs
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                Quality Guarantee
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;