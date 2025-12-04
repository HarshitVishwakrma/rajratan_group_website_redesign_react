import { User, Award, TrendingUp } from 'lucide-react';

const personnel = [
  {
    name: 'Shri Ashok Kumar Jain',
    role: 'Chairman & Founder',
    description: 'A visionary entrepreneur and law postgraduate, Shri Ashok Kumar Jain founded Rajratan Group and has been the driving force behind its innovation. He leads the company\'s research initiatives and oversees administration, operations, and finance. His leadership continues to guide the group\'s mission of sustainability and technological advancement.',
    icon: Award,
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Mr. Ashay Jain',
    role: 'Director – Operations',
    description: 'A graduate from De Montfort University, Leicester (U.K.), Ashay Jain joined the group in 2003 and expanded its focus on recycling and sustainable product development. He played a key role in introducing green alternatives to traditional materials, strengthening the group\'s environmental vision. He currently manages manufacturing, production, and operations across all units.',
    icon: User,
    image: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Mr. Ankit Jain',
    role: 'Director – Sales & Promotion',
    description: 'Ankit Jain joined the group in 2007 and leads national sales, marketing, and brand promotion initiatives. He is responsible for client acquisition, events, and strategic partnerships that strengthen Rajratan\'s presence across India.',
    icon: TrendingUp,
    image: 'https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function KeyPersonnel() {
  return (
    <section id="personnel" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <User className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visionaries driving sustainable innovation and excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {personnel.map((person, index) => {
            const Icon = person.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-400 text-sm font-semibold">
                        {person.role}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {person.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed">
                    {person.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
