import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Download, ExternalLink, Filter, Maximize2, Share2, MoreHorizontal, CheckCircle2, AlertCircle } from 'lucide-react';

const data = [
  { name: 'Oct', revenue: 45000, targets: 40000 },
  { name: 'Nov', revenue: 52000, targets: 48000 },
  { name: 'Dec', revenue: 68000, targets: 55000 },
  { name: 'Jan', revenue: 59000, targets: 60000 },
];

const transactions = [
  { id: 'TX-001', client: 'Acme Corp', amount: '$12,400', status: 'Completed', date: 'Jan 24, 2026' },
  { id: 'TX-002', client: 'Global Dynamics', amount: '$8,200', status: 'Pending', date: 'Jan 25, 2026' },
  { id: 'TX-003', client: 'Starlight Systems', amount: '$15,000', status: 'Completed', date: 'Jan 26, 2026' },
  { id: 'TX-004', client: 'Nexus Labs', amount: '$6,500', status: 'Failed', date: 'Jan 27, 2026' },
];

export const Workspace = () => {
  return (
    <div className="flex-1 h-full bg-white overflow-y-auto">
      {/* Workspace Header */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Quarterly Business Review</h2>
          <p className="text-xs text-gray-500">Last updated: Today at 9:42 AM</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-black text-white hover:bg-gray-800 rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Workspace Content */}
      <main className="max-w-6xl mx-auto p-8 space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
            <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">$224,400</span>
              <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">+12.4%</span>
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
            <p className="text-sm text-gray-500 font-medium">Active Clients</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">48</span>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">New: 3</span>
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
            <p className="text-sm text-gray-500 font-medium">Retention Rate</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">94.2%</span>
              <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">Goal: 95%</span>
            </div>
          </div>
        </div>

        {/* Artifact 1: Chart */}
        <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-gray-900">Revenue Breakdown (Q4)</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-gray-900 text-white rounded">Artifact</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                <Filter className="w-4 h-4" />
              </button>
              <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-6 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9ca3af' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9ca3af' }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="revenue" fill="#000000" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="targets" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Artifact 2: Table */}
        <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
           <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
            <h3 className="text-sm font-semibold text-gray-900">Recent Transactions</h3>
            <button className="text-xs font-medium text-gray-500 hover:text-gray-900 flex items-center gap-1">
              View All <ExternalLink className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{tx.id}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{tx.client}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{tx.amount}</td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        tx.status === 'Completed' ? 'bg-green-50 text-green-700' :
                        tx.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {tx.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {tx.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
