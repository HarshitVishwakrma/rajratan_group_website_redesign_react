import { Calendar, Image as ImageIcon } from 'lucide-react';

const sampleEvents = [
  {
    name: 'Sustainability Summit 2024',
    coverImage: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Annual gathering of industry leaders to discuss circular economy practices and innovative recycling technologies.',
    gallery: 4,
  },
  {
    name: 'Green Product Launch',
    coverImage: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Unveiling our latest range of PAC® composite boards, revolutionizing sustainable construction materials.',
    gallery: 6,
  },
  {
    name: 'Community Outreach Program',
    coverImage: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Educational workshops for local communities on waste segregation and environmental conservation.',
    gallery: 8,
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Events & Activities
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Key moments showcasing our commitment to sustainability and innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleEvents.map((event, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-2 shadow-lg">
                  <ImageIcon className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-gray-900">
                    {event.gallery} photos
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {event.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            This section is CMS-ready for dynamic content updates
          </p>
        </div>
      </div>
    </section>
  );
}
