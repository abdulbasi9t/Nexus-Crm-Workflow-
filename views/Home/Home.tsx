
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ExternalLink } from '../../types';
import { storageService } from '../../storageService';

const Home: React.FC = () => {
  const [links, setLinks] = useState<ExternalLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const data = await storageService.getLinks();
        setLinks(data);
      } catch (err) {
        console.error('Failed to fetch links');
      } finally {
        setIsLoading(false);
      }
    };
    fetchLinks();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-24 pb-40 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-5 text-blue-900">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-8">
              The Enterprise <span className="text-blue-600">Standard</span> <br />
              for Modern Growth
            </h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              Nexus CRM provides the ecosystem you need to manage connections, optimize pipelines, and drive your business forward with industry-leading intelligence.
            </p>
            <div className="flex justify-center gap-6">
              <button className="px-10 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-xl hover:bg-blue-700 transition-all transform hover:-translate-y-1">
                Explore Enterprise
              </button>
              <Link to="/login" className="px-10 py-4 bg-white text-gray-700 font-bold border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                Member Login
              </Link>
            </div>
            
            <div className="mt-16 flex flex-col items-center">
              <div className="flex -space-x-3 mb-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <img key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" src={`https://picsum.photos/100/100?random=${i}`} alt="user" />
                ))}
              </div>
              <p className="text-gray-500 font-medium italic">"The most intuitive platform we've ever used."</p>
            </div>
          </div>
        </section>

        {/* Dynamic Connections Section */}
        {!isLoading && links.length > 0 && (
          <section className="py-16 bg-gray-50 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <h3 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Connected Partners</h3>
                <p className="text-2xl font-bold text-gray-900">Access our trusted external network</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-400 text-gray-800 font-bold transition-all transform hover:-translate-y-1"
                  >
                    {link.title}
                    <span className="ml-2 text-blue-500 opacity-50">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Features Preview */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: 'Smart Analytics', desc: 'Predictive modeling for your revenue streams with real-time tracking.', icon: '📊' },
                { title: 'Global Reach', desc: 'Manage clients across all timezones effortlessly with localized nodes.', icon: '🌍' },
                { title: 'Ironclad Security', desc: 'Enterprise-grade encryption for all your sensitive business data.', icon: '🔒' },
              ].map((feature, i) => (
                <div key={i} className="p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all bg-white">
                  <div className="text-5xl mb-6">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Login CTA Section */}
        <section className="py-24 bg-blue-900 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to manage your workspace?</h2>
            <p className="text-blue-200 text-xl mb-10">
              Access your personalized CRM dashboard and manage your business connections from anywhere in the world.
            </p>
            <Link 
              to="/login" 
              className="inline-block px-12 py-5 bg-white text-blue-900 font-extrabold rounded-2xl shadow-2xl hover:bg-blue-50 transition-all transform hover:-translate-y-1"
            >
              Access Member Portal
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
