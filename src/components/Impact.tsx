import { TreePine, Factory, Home, Award } from 'lucide-react';

function Impact() {
  const impacts = [
    {
      icon: TreePine,
      value: '10,000+',
      label: 'Tons of Palm Waste Recycled',
      description: 'Preventing waste burning and reducing CO2 emissions'
    },
    {
      icon: Factory,
      value: '500+',
      label: 'Sustainable Products Created',
      description: 'From building panels to decorative materials'
    },
    {
      icon: Home,
      value: '100+',
      label: 'Construction Projects',
      description: 'Homes and buildings using our materials'
    },
    {
      icon: Award,
      value: '15+',
      label: 'Industry Recognitions',
      description: 'Awards for innovation and sustainability'
    }
  ];

  return (
    <section id="impact" className="py-24 bg-gradient-to-br from-stone-100 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4">
            Our Impact
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Measuring success through environmental impact and sustainable innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-yellow-400 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <impact.icon className="text-white" size={28} />
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-amber-600 mb-2">
                  {impact.value}
                </p>
                <h3 className="text-lg font-semibold text-stone-800 mb-3">
                  {impact.label}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {impact.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-12 shadow-xl">
          <h3 className="text-3xl font-bold text-stone-800 mb-8 text-center">
            The PalmPrint Process
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">1</span>
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Collection</h4>
              <p className="text-stone-600 text-sm">Gathering palm waste from local farms</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">2</span>
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Processing</h4>
              <p className="text-stone-600 text-sm">Converting waste into usable materials</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">3</span>
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Manufacturing</h4>
              <p className="text-stone-600 text-sm">Creating sustainable building products</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-amber-600">4</span>
              </div>
              <h4 className="font-semibold text-stone-800 mb-2">Construction</h4>
              <p className="text-stone-600 text-sm">Building eco-friendly structures</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Impact;
