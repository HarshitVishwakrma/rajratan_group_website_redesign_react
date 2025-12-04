import { Newspaper, ExternalLink } from 'lucide-react';

export default function Newsroom() {
  return (
    <section id="newsroom" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Newspaper className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Media & Press Coverage
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Recognition and features highlighting our sustainable manufacturing journey
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
              <div className="relative h-64 md:h-auto rounded-xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Newspaper Feature"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-emerald-600 text-white text-xs font-semibold rounded-full mb-2">
                    Featured Article
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  'Paryavaran Prahari' - How Rajratan Group is revolutionising waste-management
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Lokmat Times features Rajratan Group's 25-year journey in transforming waste management into sustainable building solutions, highlighting our pioneering role in India's green revolution.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://lokmattimes.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Read Full Article
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://pallets.rajratan.in/2025/08/18/why-rajratan-industries-is-a-leading-pallet-manufacturer-in-india/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-full font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    Industry Leadership
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">
              This section showcases our media presence and can be expanded with future press releases
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                Sustainability Awards
              </span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                Industry Recognition
              </span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                Innovation Leader
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
