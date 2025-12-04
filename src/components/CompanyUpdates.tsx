import { Bell, Clock } from 'lucide-react';

const updates = [
  {
    headline: 'New Manufacturing Facility Operational',
    description: 'Our state-of-the-art facility at Smart Industrial Park, Pithampur is now fully operational, featuring 4x enhanced capacity with advanced automation.',
    timestamp: '2 weeks ago',
  },
  {
    headline: 'Advanced Recycling Technology Introduced',
    description: 'Rajratan Recycling Services unveils cutting-edge apparatus for pharmaceutical waste processing with zero carbon emissions.',
    timestamp: '1 month ago',
  },
  {
    headline: 'Partnership with Leading FMCG Brands',
    description: 'Expanding our waste management consultancy services to major FMCG companies across India, implementing our 7R philosophy.',
    timestamp: '2 months ago',
  },
  {
    headline: 'ISO Certification Renewed',
    description: 'Successfully renewed our ISO certifications, reinforcing our commitment to quality and environmental standards.',
    timestamp: '3 months ago',
  },
];

export default function CompanyUpdates() {
  return (
    <section id="updates" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Bell className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Company Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Latest news, announcements, and milestones from Rajratan Group
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {updates.map((update, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-emerald-600 hover:border-emerald-700"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {update.headline}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {update.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm whitespace-nowrap">
                    <Clock className="w-4 h-4" />
                    <span>{update.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            CMS-friendly design for easy content management
          </p>
        </div>
      </div>
    </section>
  );
}
