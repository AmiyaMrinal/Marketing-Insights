import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Globe, Newspaper, MessageSquare, ExternalLink, AlertCircle, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { PRODUCTS, COMPETITORS } from '../constants';
import { motion } from 'motion/react';
import axios from 'axios';
import { NewsItem } from '../types';

export default function Home() {
  const [news, setNews] = React.useState<NewsItem[]>([]);
  const [loadingNews, setLoadingNews] = React.useState(true);

  React.useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('/api/news');
        setNews(response.data);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="space-y-16 pb-20 pt-12">
      {/* Analytics Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[3rem] p-8 md:p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <BarChart3 className="w-64 h-64" />
          </div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-500/20">
                <TrendingUp className="w-3 h-3" /> Real-time Intelligence
              </div>
              <h2 className="text-4xl font-bold tracking-tight leading-tight">
                Market Intelligence <br />
                <span className="text-emerald-400">at your fingertips.</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                Monitor brand share of voice, regional penetration, and consumer sentiment across the Indian subcontinent.
              </p>
              <Link 
                to="/analytics" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#00B067] hover:bg-emerald-600 rounded-2xl font-bold transition-all hover:scale-105"
              >
                Open Analytics Dashboard <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Brand Mentions', value: '16.3k', icon: MessageSquare, color: 'text-blue-400' },
                { label: 'Market Sentiment', value: '78%', icon: PieChartIcon, color: 'text-emerald-400' },
                { label: 'Regional Reach', value: '24 States', icon: Globe, color: 'text-amber-400' },
                { label: 'Active Analysts', value: '1,284', icon: Users, color: 'text-purple-400' },
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm">
                  <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Product Portfolio</h2>
            <p className="mt-2 text-gray-600">Explore our market-leading brands and their unique positioning.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <Link to={`/product/${product.id}`}>
                <div className="p-6">
                  <span className="text-xs font-bold text-red-700 uppercase tracking-wider">{product.category}</span>
                  <h3 className="mt-2 text-xl font-bold text-gray-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500">{product.positioning}</span>
                    <span className="text-red-700 font-bold text-sm flex items-center gap-1">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industry Overview */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Industry Overview</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-700">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Market Size & Growth</h3>
                    <p className="mt-1 text-gray-600">The Indian pan masala market is projected to reach ₹53,000 Crore by 2028, growing at a CAGR of 3.8%.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Demand Drivers</h3>
                    <p className="mt-1 text-gray-600">Rural penetration, premiumization, and the shift towards non-tobacco variants are key drivers.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-700">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Distribution Network</h3>
                    <p className="mt-1 text-gray-600">Over 10 million retail outlets across India, with a focus on high-frequency impulse purchase points.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Competitor Highlights</h3>
              <div className="space-y-6">
                {COMPETITORS.map((comp) => (
                  <div key={comp.id} className="p-4 rounded-2xl bg-gray-50 flex items-center justify-between group hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="font-bold text-gray-900">{comp.name}</h4>
                        <p className="text-xs text-gray-500">{comp.portfolio.length} Key Brands</p>
                      </div>
                    </div>
                    <Link to={`/competitor/${comp.id}`} className="p-2 rounded-full bg-white text-gray-400 group-hover:text-red-700 transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link 
            to="/marketing-ops"
            className="group relative overflow-hidden rounded-3xl bg-red-700 p-8 text-white hover:shadow-2xl transition-all"
          >
            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl font-bold">Marketing & Operations</h3>
              <p className="text-red-100 max-w-md">Explore the sachet-driven model, surrogate branding, and the robust supply chain of DS Group.</p>
              <div className="flex items-center gap-2 font-bold">
                Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-32 h-32" />
            </div>
          </Link>
          
          <Link 
            to="/success-failure"
            className="group relative overflow-hidden rounded-3xl bg-gray-900 p-8 text-white hover:shadow-2xl transition-all"
          >
            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl font-bold">Success & Failure Analysis</h3>
              <p className="text-gray-400 max-w-md">Critical analysis of growth drivers and looming regulatory and health-related risks.</p>
              <div className="flex items-center gap-2 font-bold">
                Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <AlertCircle className="w-32 h-32" />
            </div>
          </Link>
        </div>
      </section>

      {/* News & Insights Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* News Feed */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-2 mb-6">
              <Newspaper className="w-6 h-6 text-red-700" />
              <h2 className="text-2xl font-bold text-gray-900">Latest Industry News</h2>
            </div>
            
            {loadingNews ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {news.map((item, idx) => (
                  <div key={idx} className="p-6 bg-white border border-gray-200 rounded-2xl hover:border-red-200 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-1 bg-red-50 text-red-700 text-[10px] font-bold uppercase rounded tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{item.snippet}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">{item.source}</span>
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-red-700 flex items-center gap-1"
                      >
                        Read More <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
