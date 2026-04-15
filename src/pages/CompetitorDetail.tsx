import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { COMPETITORS } from '../constants';
import { ArrowLeft, Shield, Target, Truck, Megaphone, BarChart3, Zap, AlertTriangle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function CompetitorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const competitor = COMPETITORS.find(c => c.id === id);

  if (!competitor) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Competitor not found</h2>
        <Link to="/" className="text-red-700 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <button 
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 flex-shrink-0">
              <img src={competitor.imageUrl} alt={competitor.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold">{competitor.name}</h1>
              <p className="text-xl text-gray-400 max-w-2xl">
                Key competitor analysis and market positioning strategy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Portfolio & Strategy */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Product Portfolio</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {competitor.portfolio.map((item, i) => (
                  <span key={i} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl font-medium border border-blue-100">
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-bold text-gray-900">Pricing Strategy</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{competitor.pricingStrategy}</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <Truck className="w-6 h-6 text-green-600" />
                  <h3 className="text-xl font-bold text-gray-900">Distribution Strength</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{competitor.distributionStrength}</p>
              </div>
            </section>

            <section className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Megaphone className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900">Marketing Campaigns</h2>
              </div>
              <div className="space-y-4">
                {competitor.marketingCampaigns.map((camp, i) => (
                  <div key={i} className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-purple-900 font-medium">
                    {camp}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Margins */}
          <div className="space-y-8">
            <section className="bg-gray-900 text-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-6 h-6 text-amber-500" />
                <h2 className="text-xl font-bold">Retail Margin Comparison</h2>
              </div>
              <p className="text-gray-400 leading-relaxed">{competitor.retailMarginComparison}</p>
            </section>
          </div>
        </div>

        {/* SWOT Analysis Section */}
        <section className="mt-12 space-y-8">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-amber-500" />
            <h2 className="text-3xl font-bold text-gray-900">SWOT Analysis</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Strengths */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-emerald-50 border border-emerald-100 rounded-[2.5rem] p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Zap className="w-32 h-32 text-emerald-600" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-900">Strengths</h3>
                </div>
                <ul className="space-y-4">
                  {competitor.swot.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-3 text-emerald-800/80 font-medium leading-relaxed">
                      <div className="mt-1.5 w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Weaknesses */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-rose-50 border border-rose-100 rounded-[2.5rem] p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-32 h-32 text-rose-600" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-rose-200">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-rose-900">Weaknesses</h3>
                </div>
                <ul className="space-y-4">
                  {competitor.swot.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-3 text-rose-800/80 font-medium leading-relaxed">
                      <div className="mt-1.5 w-2 h-2 bg-rose-500 rounded-full flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Opportunities */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-blue-50 border border-blue-100 rounded-[2.5rem] p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-32 h-32 text-blue-600" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900">Opportunities</h3>
                </div>
                <ul className="space-y-4">
                  {competitor.swot.opportunities.map((o, i) => (
                    <li key={i} className="flex items-start gap-3 text-blue-800/80 font-medium leading-relaxed">
                      <div className="mt-1.5 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Threats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-amber-50 border border-amber-100 rounded-[2.5rem] p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Shield className="w-32 h-32 text-amber-600" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900">Threats</h3>
                </div>
                <ul className="space-y-4">
                  {competitor.swot.threats.map((t, i) => (
                    <li key={i} className="flex items-start gap-3 text-amber-800/80 font-medium leading-relaxed">
                      <div className="mt-1.5 w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
