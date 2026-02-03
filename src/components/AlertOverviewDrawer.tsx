import React, { useState } from 'react';
import { 
  X, 
  Activity, 
  Zap, 
  TrendingDown, 
  MessageSquareText, 
  Search,
  Sparkles,
  History
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { motion } from 'motion/react';

const MOCK_AI_PREVIEW = Array.from({ length: 48 }, (_, i) => ({
  time: `${Math.floor(i/2)}:${i%2 === 0 ? '00' : '30'}`,
  value: 800 + Math.random() * 400,
  upper: 1300 + Math.random() * 100,
  lower: 700 - Math.random() * 100,
  isAnomaly: i === 38 || i === 39
}));

interface AlertOverviewDrawerProps {
  alertId: string;
  onClose: () => void;
  onAnalyze: (name: string, context: string) => void;
}

export const AlertOverviewDrawer = ({ alertId, onClose, onAnalyze }: AlertOverviewDrawerProps) => {
  const [sensitivity, setSensitivity] = useState(60);
  const alertName = "核心成交金额 (GMV) 波动预警";

  return (
    <div className="flex flex-col h-full bg-[#FDFDFE]">
      <div className="h-16 px-6 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-indigo-50 rounded-lg">
            <Activity className="w-5 h-5 text-indigo-600" />
          </div>
          <h2 className="text-sm font-bold text-gray-900">预警实时概览</h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Section 1: Chart & Trend */}
        <div className="bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm space-y-6 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-bold text-gray-900 tracking-tight">近 24H 异动波动趋势</h3>
              <p className="text-[10px] text-gray-400 font-medium">实时检测对比智能基准线</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-bold">
              <History size={12} />
              2分钟前更新
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_AI_PREVIEW}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" strokeOpacity={0.5} />
                <XAxis dataKey="time" hide />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip content={({ active, payload }) => {
                   if (active && payload && payload.length) {
                      const isAnomaly = payload[0].payload.isAnomaly;
                      return (
                        <div className={`backdrop-blur-xl px-3 py-2 rounded-xl border shadow-2xl ${isAnomaly ? 'bg-red-500/90 border-red-400' : 'bg-black/80 border-white/10'}`}>
                           <p className="text-[9px] font-bold text-white/50 uppercase mb-0.5">{payload[0].payload.time}</p>
                           <div className="flex items-baseline gap-2">
                              <span className="text-xs font-bold text-white">¥{payload[0].value.toFixed(1)}k</span>
                              {isAnomaly && <span className="text-[9px] font-bold text-white bg-red-600 px-1 py-0.5 rounded animate-pulse">DETECTED</span>}
                           </div>
                        </div>
                      );
                   }
                   return null;
                }} />
                <Area type="monotone" dataKey="upper" stroke="none" fill="#fbbf24" fillOpacity={0.06} />
                <Area type="monotone" dataKey="lower" stroke="none" fill="#fbbf24" fillOpacity={0.06} />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* AI Sensitivity Adjustment Bar - Simplified for Drawer */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[10px] font-bold text-gray-900 uppercase">AI 预警敏感度</span>
              </div>
              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-tighter">Current: {sensitivity}%</span>
            </div>
            <div className="relative h-1 bg-gray-200 rounded-full cursor-pointer">
              <div className="absolute left-0 h-full bg-amber-500 rounded-full transition-all" style={{ width: `${sensitivity}%` }} />
              <input 
                type="range" 
                min="0" max="100" 
                value={sensitivity} 
                onChange={(e) => setSensitivity(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              />
            </div>
          </div>
        </div>

        {/* Section 2: Strategy Stats */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white border border-gray-100 p-4 rounded-3xl shadow-sm space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase block">累计触发 (7D)</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-gray-900">24 次</span>
                <span className="text-[9px] font-bold text-red-500">+12%</span>
              </div>
           </div>
           <div className="bg-white border border-gray-100 p-4 rounded-3xl shadow-sm space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase block">虚报率</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-green-600">4.2%</span>
                <span className="text-[9px] font-bold text-gray-400">Stable</span>
              </div>
           </div>
        </div>

        {/* Section 3: AI RCA Action */}
        <div className="bg-indigo-600 rounded-[32px] p-6 text-white relative overflow-hidden group shadow-xl shadow-indigo-100">
           <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl transition-transform duration-700" />
           <div className="relative space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-200" />
                <h4 className="text-xs font-bold">智能根因分析就绪</h4>
              </div>
              <p className="text-[10px] text-indigo-100/70 leading-relaxed font-medium">
                检测到 GMV 呈现阶梯式下跌，点击启动 Agent 协作流产出诊断报告。
              </p>
              <button 
                onClick={() => onAnalyze?.(alertName, "Detecting shift in GMV trend...")}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white text-indigo-600 rounded-xl text-xs font-bold shadow-lg hover:bg-indigo-50 transition-all active:scale-95"
              >
                <MessageSquareText className="w-4 h-4" />
                一键分析根本原因
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
