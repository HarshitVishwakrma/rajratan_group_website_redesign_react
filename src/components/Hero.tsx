import { useEffect, useState } from 'react';
import { Leaf, ArrowDown } from 'lucide-react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
        <div className="mb-8 animate-float">
          <Leaf className="w-24 h-24 mx-auto text-emerald-300" strokeWidth={1.5} />
        </div>

        <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight animate-fade-in">
          Rajratan Group
        </h1>

        <p className="mb-4 text-xl md:text-2xl font-light max-w-3xl animate-fade-in-delay-1">
          Guardians of Nature Since 1973
        </p>

        <p className="mb-12 text-lg md:text-xl text-emerald-200 max-w-2xl animate-fade-in-delay-2">
          Pioneers in sustainable manufacturing and waste management,
          transforming waste into value for over 25 years
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in-delay-3">
          <a
            href="#timeline"
            className="px-8 py-3 bg-white text-emerald-900 rounded-full font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105"
          >
            Our Journey
          </a>
          <a
            href="#companies"
            className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-emerald-900 transition-all transform hover:scale-105"
          >
            Explore Ventures
          </a>
        </div>

        <div className="absolute bottom-8 animate-bounce">
          <ArrowDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
}
