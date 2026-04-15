import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, TrendingUp, ShieldAlert, Users, Zap } from 'lucide-react';

export default function SuccessFailure() {
  return (
    <div className="pb-20">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Success & Failure Analysis</h1>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl leading-relaxed">
            Critical analysis of the factors driving DS Group's growth and the looming risks in the FMCG landscape.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Success Drivers */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-700">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Success Drivers</h2>
            </div>

            <div className="space-y-8">
              <div className="relative pl-8 border-l-2 border-green-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-green-500 rounded-full border-4 border-white" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Distribution Depth</h3>
                <p className="text-gray-600 leading-relaxed">
                  The ability to reach the "last mile" retailer in rural India is DS Group's biggest moat. Their network is one of the most robust in the FMCG sector.
                </p>
              </div>

              <div className="relative pl-8 border-l-2 border-green-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-green-500 rounded-full border-4 border-white" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Habit-Forming Consumption</h3>
                <p className="text-gray-600 leading-relaxed">
                  The nature of the product (mouth freshener/pan masala) leads to high-frequency, repetitive purchase patterns, ensuring steady cash flow.
                </p>
              </div>

              <div className="relative pl-8 border-l-2 border-green-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-green-500 rounded-full border-4 border-white" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Branding</h3>
                <p className="text-gray-600 leading-relaxed">
                  Rajnigandha has successfully positioned itself as a "luxury" product in a mass category, allowing for higher price points and better margins.
                </p>
              </div>

              <div className="relative pl-8 border-l-2 border-green-200">
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-green-500 rounded-full border-4 border-white" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Portfolio Diversification</h3>
                <p className="text-gray-600 leading-relaxed">
                  Expanding into non-tobacco segments like Pass Pass and Pulse candy has de-risked the business from purely tobacco-related regulations.
                </p>
              </div>
            </div>
          </div>

          {/* Failure Risks */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-700">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Failure Risks</h2>
            </div>

            <div className="space-y-8">
              <div className="p-8 bg-red-50 rounded-3xl border border-red-100 space-y-4">
                <div className="flex items-center gap-2 text-red-700 font-bold uppercase tracking-wider text-xs">
                  <AlertTriangle className="w-4 h-4" /> Regulatory Pressure
                </div>
                <h3 className="text-xl font-bold text-gray-900">Ban on Pan Masala</h3>
                <p className="text-gray-600 leading-relaxed">
                  State-level bans and increasing GST/taxes pose a constant threat to the core business model. Any nationwide ban could be catastrophic.
                </p>
              </div>

              <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100 space-y-4">
                <div className="flex items-center gap-2 text-amber-700 font-bold uppercase tracking-wider text-xs">
                  <Users className="w-4 h-4" /> Market Shift
                </div>
                <h3 className="text-xl font-bold text-gray-900">Health Awareness</h3>
                <p className="text-gray-600 leading-relaxed">
                  The younger generation is increasingly health-conscious. The stigma associated with pan masala consumption could lead to long-term decline in the user base.
                </p>
              </div>

              <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100 space-y-4">
                <div className="flex items-center gap-2 text-blue-700 font-bold uppercase tracking-wider text-xs">
                  <Zap className="w-4 h-4" /> Competitive War
                </div>
                <h3 className="text-xl font-bold text-gray-900">Retailer Margin Dependency</h3>
                <p className="text-gray-600 leading-relaxed">
                  Competitors like Vimal often offer higher margins to retailers. If DS Group cannot maintain retailer loyalty through brand pull, they may lose shelf space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
