import { Building2, Package, Warehouse, Recycle, Factory, Leaf } from 'lucide-react';

const companies = [
  {
    name: 'RAJRATAN INDUSTRIES PRIVATE LIMITED',
    products: 'Pallets for Cement Bricks-Blocks Industry, Shuttering Board for Construction',
    industry: 'CONSTRUCTION INDUSTRY',
    icon: Building2,
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'RAJRATAN TECHNIQUE AND TECHNOLOGY PRIVATE LIMITED',
    products: 'Dunnage Pallets for Warehousing, Septic Tank, Soak Pit, Green Products for Urban Infrastructure like Bins, Benches, Planters',
    industry: 'WAREHOUSING & STORAGE, URBAN MUNICIPAL CORPORATIONS',
    icon: Warehouse,
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'RAJRATAN MARKETING',
    products: 'Doors, Windows, Frame, Furniture, Partitions, Flight Cases, Sound Systems',
    industry: 'RETAIL AND CONSUMERS',
    icon: Package,
    color: 'from-purple-500 to-purple-600',
  },
  {
    name: 'RAJRATAN CONCEPT',
    products: 'Waste Minimization Service, Unit Establishment and Operations',
    industry: 'FMCG',
    icon: Leaf,
    color: 'from-teal-500 to-teal-600',
  },
  {
    name: 'RAJRATAN GREEN PRODUCTS',
    products: 'Developments and Implementation of Waste Recycling Technologies in Product Creation',
    industry: 'PACKAGING INDUSTRY',
    icon: Factory,
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    name: 'RAJRATAN RECYCLING SERVICES',
    products: 'Recovery and Recycling of Ink Waste and Pharmaceutical Waste',
    industry: 'PRINTING PRESS, PHARMACEUTICAL PACKAGING',
    icon: Recycle,
    color: 'from-amber-500 to-amber-600',
  },
];

export default function GroupCompanies() {
  return (
    <section id="companies" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Building2 className="w-12 h-12 mx-auto mb-4 text-emerald-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Group Companies & Business Verticals
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A diversified ecosystem spanning multiple industries, united by sustainability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company, index) => {
            const Icon = company.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-800 rounded-2xl p-6 hover:transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${company.color} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`} />

                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${company.color} rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 leading-tight">
                    {company.name}
                  </h3>

                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-emerald-600 rounded-full text-xs font-semibold">
                      {company.industry}
                    </span>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed">
                    {company.products}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 italic">
            Inspired by the Tata Group's diversified excellence
          </p>
        </div>
      </div>
    </section>
  );
}
