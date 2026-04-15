import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ArrowLeft, CheckCircle2, AlertCircle, Info, Tag, TrendingUp, Users, ShoppingCart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeTab, setActiveTab] = React.useState('overview');

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
        <Link to="/" className="text-red-700 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'constituents', label: 'Constituents', icon: Tag },
    { id: 'marketing', label: 'Marketing & Distribution', icon: TrendingUp },
    { id: 'pricing', label: 'Pricing & Margins', icon: ShoppingCart },
    { id: 'insights', label: 'Field Insights', icon: Users },
  ];

  return (
    <div className="pb-20">
      {/* Product Hero */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button 
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider rounded-full">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v, i) => (
                  <span key={i} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 shadow-sm">
                    {v}
                  </span>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
            >
              <img src={product.imageUrl} alt={`${product.name} Product Image`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="sticky top-16 bg-white border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "py-4 border-b-2 text-sm font-medium whitespace-nowrap flex items-center gap-2 transition-all",
                  activeTab === tab.id
                    ? "border-red-700 text-red-700"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Positioning</h3>
                    <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
                      <p className="text-red-900 font-medium">{product.positioning}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Top Competitors</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {product.competitors.map((comp, i) => (
                        <div key={i} className="p-4 bg-white border border-gray-200 rounded-xl flex items-center justify-between">
                          <span className="font-bold text-gray-900">{comp.name}</span>
                          <span className="text-xs text-gray-500">{comp.brand}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900 text-white p-8 rounded-3xl space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-red-500" /> Quick Insight
                  </h3>
                  <p className="text-gray-400 leading-relaxed italic">
                    "{product.insights[0]}"
                  </p>
                  <div className="pt-6 border-t border-gray-800">
                    <p className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-2">Category Dominance</p>
                    <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-red-600 h-full w-[85%] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'constituents' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {product.constituents.map((item, i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <h4 className="text-lg font-bold text-gray-900">{item.name}</h4>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs text-gray-500 uppercase font-bold">Role</p>
                        <p className="text-sm text-gray-700">{item.role}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs text-gray-500 uppercase font-bold">Effects</p>
                        <p className="text-sm text-gray-700">{item.effects}</p>
                      </div>
                      <div className="pt-4 border-t border-gray-100 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase font-bold">Health Implications</p>
                          <p className="text-xs text-gray-600">{item.healthImplications}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'marketing' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Surrogate Advertising Strategy</h3>
                    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                      <p className="text-blue-900 leading-relaxed">{product.marketing.surrogateStrategy}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Campaign Examples</h3>
                    <ul className="space-y-3">
                      {product.marketing.campaignExamples.map((ex, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-700">
                          <CheckCircle2 className="w-5 h-5 text-green-500" /> {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Distribution Channel</h3>
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                      <p className="text-gray-700 font-medium">{product.distribution.channel}</p>
                      <p className="mt-4 text-sm text-gray-600">{product.distribution.model}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Retailer Dominance</h3>
                    <p className="text-gray-600 leading-relaxed">{product.distribution.retailerDominance}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
                  <ShoppingCart className="w-8 h-8 text-red-700" />
                  <h4 className="text-lg font-bold text-gray-900">Price Ladder</h4>
                  <p className="text-3xl font-bold text-red-700">{product.pricing.range}</p>
                  <p className="text-sm text-gray-500">From single-use sachets to premium gift tins.</p>
                </div>
                <div className="p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <h4 className="text-lg font-bold text-gray-900">Retailer Margins</h4>
                  <p className="text-3xl font-bold text-green-600">{product.pricing.retailerMargins}</p>
                  <p className="text-sm text-gray-500">Competitive margins drive retailer push and visibility.</p>
                </div>
                <div className="p-8 bg-white border border-gray-200 rounded-3xl shadow-sm space-y-4">
                  <Info className="w-8 h-8 text-blue-600" />
                  <h4 className="text-lg font-bold text-gray-900">Economics</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{product.pricing.economics}</p>
                </div>
              </div>
            )}

            {activeTab === 'insights' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-gray-900">Field Observations</h3>
                  <Link to="/insights" className="text-sm font-bold text-red-700 hover:underline">Add Your Insight</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {product.insights.map((insight, i) => (
                    <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-200 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Users className="w-12 h-12" />
                      </div>
                      <p className="text-gray-700 leading-relaxed italic">"{insight}"</p>
                      <div className="mt-4 flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-300 rounded-full" />
                        <span className="text-xs text-gray-500">Verified Analyst • 2 days ago</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
