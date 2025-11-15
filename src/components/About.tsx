import { Sprout, Recycle, Building2, Users } from 'lucide-react';

function About() {
  const features = [
    {
      icon: Sprout,
      title: 'Sustainable Solution',
      description: 'Converting palm waste into valuable building materials, reducing environmental impact.'
    },
    {
      icon: Recycle,
      title: 'Circular Economy',
      description: 'Creating a closed-loop system that turns agricultural waste into construction resources.'
    },
    {
      icon: Building2,
      title: 'Green Architecture',
      description: 'Developing eco-friendly materials for modern, sustainable construction projects.'
    },
    {
      icon: Users,
      title: 'Youth-Led Innovation',
      description: 'Empowering young minds to tackle environmental challenges with creative solutions.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4">
            About PalmPrint
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to revolutionize sustainable construction by transforming palm waste
            into innovative building materials. Our youth-led initiative combines environmental
            consciousness with cutting-edge design to create a greener future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-stone-50 p-8 rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-yellow-400 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-stone-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-stone-800 mb-6">
                Our Vision
              </h3>
              <p className="text-stone-700 leading-relaxed mb-4">
                Palm waste is often burned or left to decompose, contributing to environmental
                pollution and wasted potential. We saw an opportunity to transform this problem
                into a solution.
              </p>
              <p className="text-stone-700 leading-relaxed">
                By processing palm waste into durable, sustainable building materials, we're not
                only reducing waste but also creating affordable, eco-friendly alternatives for
                the construction industry. Our approach combines traditional knowledge with modern
                innovation to build a sustainable future.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-4xl font-bold text-amber-600 mb-2">100%</p>
                <p className="text-stone-600">Natural Materials</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-4xl font-bold text-amber-600 mb-2">80%</p>
                <p className="text-stone-600">Waste Reduction</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-4xl font-bold text-amber-600 mb-2">50+</p>
                <p className="text-stone-600">Projects Planned</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-4xl font-bold text-amber-600 mb-2">Youth</p>
                <p className="text-stone-600">Led Initiative</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
