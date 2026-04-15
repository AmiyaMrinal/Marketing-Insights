import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area
} from 'recharts';
import { motion } from 'motion/react';
import { 
  TrendingUp, Users, Map, BarChart3, PieChart as PieChartIcon, 
  Activity, ArrowUpRight, ArrowDownRight, Filter
} from 'lucide-react';

const brandData = [
  { name: 'Rajnigandha', mentions: 4500, sentiment: 85 },
  { name: 'Vimal', mentions: 3800, sentiment: 72 },
  { name: 'Pan Bahar', mentions: 2900, sentiment: 68 },
  { name: 'Tansen', mentions: 2100, sentiment: 78 },
  { name: 'Mastaba', mentions: 1200, sentiment: 92 },
  { name: 'BABA', mentions: 1800, sentiment: 80 },
];

const regionalData = [
  { name: 'North India', value: 42 },
  { name: 'West India', value: 28 },
  { name: 'Central India', value: 15 },
  { name: 'East India', value: 10 },
  { name: 'South India', value: 5 },
];

const activityData = [
  { date: '2026-03-01', activeUsers: 1200, insights: 45 },
  { date: '2026-03-05', activeUsers: 1500, insights: 52 },
  { date: '2026-03-10', activeUsers: 1800, insights: 68 },
  { date: '2026-03-15', activeUsers: 2200, insights: 85 },
  { date: '2026-03-20', activeUsers: 2100, insights: 72 },
  { date: '2026-03-25', activeUsers: 2600, insights: 94 },
  { date: '2026-03-30', activeUsers: 3100, insights: 112 },
];

const COLORS = ['#00B067', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight">Market Intelligence Dashboard</h1>
              <p className="text-gray-400 text-lg">Real-time analytics and consumer sentiment tracking.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl text-sm font-medium transition-colors">
                <Filter className="w-4 h-4" /> Filter Data
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#00B067] hover:bg-emerald-600 rounded-xl text-sm font-bold transition-colors">
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Mentions', value: '16.3k', change: '+12.5%', icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Analysts', value: '1,284', change: '+5.2%', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Avg. Sentiment', value: '78%', change: '+2.1%', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'New Insights', value: '432', change: '-1.4%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.change.startsWith('+') ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Brand Discussion Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-900">Brand Share of Voice</h3>
                <p className="text-sm text-gray-500">Total mentions across digital channels</p>
              </div>
              <BarChart3 className="w-6 h-6 text-gray-400" />
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={brandData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="mentions" fill="#00B067" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Regional Trends Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-900">Regional Distribution</h3>
                <p className="text-sm text-gray-500">Market penetration by zone</p>
              </div>
              <Map className="w-6 h-6 text-gray-400" />
            </div>
            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={regionalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {regionalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* User Activity Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-900">Platform Growth</h3>
                <p className="text-sm text-gray-500">Active users vs. insight contributions</p>
              </div>
              <Activity className="w-6 h-6 text-gray-400" />
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00B067" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#00B067" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    tickFormatter={(str) => new Date(str).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="activeUsers" 
                    stroke="#00B067" 
                    fillOpacity={1} 
                    fill="url(#colorUsers)" 
                    strokeWidth={3}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="insights" 
                    stroke="#3b82f6" 
                    fill="transparent" 
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
