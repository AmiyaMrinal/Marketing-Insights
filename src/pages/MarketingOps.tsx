import React from 'react';
import { Megaphone, Truck, Factory, Microscope, Layers, Users, Zap, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function MarketingOps() {
  return (
    <div className="pb-20">
      <div className="bg-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Marketing & Operations</h1>
          <p className="mt-6 text-xl text-red-100 max-w-3xl leading-relaxed">
            Deep dive into the engine that powers DS Group's market dominance. From surrogate branding to the sachet-driven distribution model.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Marketing Section */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-700">
                  <Megaphone className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Marketing Strategy</h2>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-amber-500" /> Surrogate Branding
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Due to regulations on tobacco advertising, DS Group utilizes "Elaichi" (cardamom) as a surrogate brand. Rajnigandha Silver Pearls is a prime example, allowing the brand to maintain high-frequency TV and digital presence.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Layers className="w-4 h-4 text-blue-500" /> Sachet Dominance
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    The ₹1, ₹5, and ₹10 sachet model drives 80% of volume. It lowers the barrier to entry for daily wage earners and students, making consumption a low-friction habit.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-green-500" /> Retail Push Strategy
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Aggressive retailer schemes, visibility incentives (signboards, counter displays), and high margins ensure that DS Group products are always at eye level.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Operations Section */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700">
                  <Factory className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Operations & Supply Chain</h2>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Truck className="w-4 h-4 text-red-500" /> Distribution Model
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A multi-tier model: C&F Agents {"->"} Super Stockists {"->"} Distributors {"->"} Retailers. This ensures reach into the deepest rural pockets of India within 48 hours of production.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Microscope className="w-4 h-4 text-purple-500" /> R&D and Innovation
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Continuous focus on blend consistency and shelf-life extension. DS Group invests heavily in automated sorting of areca nuts and high-speed packaging technology.
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Search className="w-4 h-4 text-indigo-500" /> Inventory Flow
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Just-in-time inventory management at the distributor level to prevent sachet damage and maintain freshness, which is critical for the premium perception of Rajnigandha.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
