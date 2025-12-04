import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';

const timelineData = [
  {
    year: '1973',
    title: 'The Foundation',
    description: 'Late Shri Ratalalji Deepchandji Jain established Ashok Plastic Industries in Rajgarh, pioneering plastic waste management by recycling waste poly bags into agriculture pipes.',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '1994',
    title: 'Modern Irrigation',
    description: 'Shri Ashok Kumar Jain founded Rajratan Irrigation Private Limited, introducing modern irrigation systems and becoming the first to introduce Sprinkler irrigation in the state.',
    image: 'https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2001',
    title: 'Guardian of Nature',
    description: 'Rajratan Technique & Technology was founded with the concept of "Paryavaran Prahari" - developing cleaner technologies for waste recycling and reuse.',
    image: 'https://images.pexels.com/photos/1405788/pexels-photo-1405788.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2002',
    title: 'Consultancy Excellence',
    description: 'Rajratan Concept began as a consultancy firm providing comprehensive waste management solutions, operating on the 7R philosophy.',
    image: 'https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2005',
    title: 'Green Environment',
    description: 'Rajratan Green Environment Concept established to manage industrial packaging, used tyres, and e-waste, converting waste into useful products.',
    image: 'https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2006',
    title: 'Recycling Industries',
    description: 'Rajratan Recycling Industries was established for municipal and agro waste management, creating eco-friendly pellets and plastic-to-fiber solutions.',
    image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2023',
    title: 'Smart Manufacturing',
    description: 'Rajratan Green Products launched a state-of-the-art facility in Smart Industrial Park, Pithampur, enhancing capacity by 4x with advanced automation.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2025',
    title: 'Advanced Recycling',
    description: 'Introduction of cutting-edge recycling apparatus for pharmaceutical waste with magnetic separator technology and zero carbon emission process.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Timeline() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Journey Through Time
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Five decades of innovation, sustainability, and commitment to the environment
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-600 to-teal-600 hidden md:block" />

          {timelineData.map((item, index) => (
            <div
              key={item.year}
              ref={(el) => (itemRefs.current[index] = el)}
              data-index={index}
              className={`mb-16 transition-all duration-1000 ${
                visibleItems.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                <div className="flex-1 w-full">
                  <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 hover:shadow-2xl transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl font-bold text-emerald-600">
                        {item.year}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-emerald-600 to-transparent" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden md:flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-600 border-4 border-white shadow-lg flex items-center justify-center z-10">
                    <div className="w-6 h-6 rounded-full bg-white" />
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
