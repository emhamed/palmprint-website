import { Linkedin, Mail } from 'lucide-react';

function Team() {
  const teamMembers = [
    {
      name: 'Team Member 1',
      role: 'Founder & CEO',
      description: 'Environmental engineer passionate about sustainable innovation.',
      linkedin: '#',
      email: 'member1@palmprint.com'
    },
    {
      name: 'Team Member 2',
      role: 'Chief Technology Officer',
      description: 'Materials scientist specializing in eco-friendly construction.',
      linkedin: '#',
      email: 'member2@palmprint.com'
    },
    {
      name: 'Team Member 3',
      role: 'Operations Director',
      description: 'Logistics expert ensuring smooth production and delivery.',
      linkedin: '#',
      email: 'member3@palmprint.com'
    },
    {
      name: 'Team Member 4',
      role: 'Sustainability Advisor',
      description: 'Environmental consultant guiding our green initiatives.',
      linkedin: '#',
      email: 'member4@palmprint.com'
    }
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4">
            Meet Our Team
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            A diverse group of young innovators, engineers, and environmental advocates
            committed to building a sustainable future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-stone-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 h-48 flex items-center justify-center">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <span className="text-5xl font-bold text-white">
                    {member.name.charAt(0)}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                  {member.description}
                </p>
                <div className="flex space-x-3">
                  <a
                    href={member.linkedin}
                    className="bg-amber-100 hover:bg-amber-200 p-2 rounded-full transition-colors"
                  >
                    <Linkedin className="text-amber-600" size={20} />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="bg-amber-100 hover:bg-amber-200 p-2 rounded-full transition-colors"
                  >
                    <Mail className="text-amber-600" size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Join Our Mission</h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We're always looking for passionate individuals who share our vision
            for a sustainable future. Whether you're an engineer, designer, or environmental
            advocate, there's a place for you at PalmPrint.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-amber-600 font-semibold px-8 py-4 rounded-full hover:bg-stone-100 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default Team;
