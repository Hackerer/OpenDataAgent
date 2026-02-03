import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area 
} from 'recharts';
import { 
  Star, 
  Download, 
  Maximize2, 
  Search, 
  ChevronDown, 
  LineChart as LineChartIcon, 
  BarChart2, 
  PieChart, 
  Table as TableIcon,
  Sparkles,
  Target,
  BarChart3,
  TrendingUp,
  Lightbulb,
  MoreHorizontal
} from 'lucide-react';

const data = [
  { date: '2026-01-15', v1: 15000, v2: 8000, v3: 4000 },
  { date: '2026-01-17', v1: 32000, v2: 12000, v3: 6000 },
  { date: '2026-01-19', v1: 45000, v2: 22000, v3: 11000 },
  { date: '2026-01-21', v1: 43000, v2: 24000, v3: 10500 },
  { date: '2026-01-23', v1: 46000, v2: 18000, v3: 14000 },
  { date: '2026-01-25', v1: 38000, v2: 17000, v3: 12500 },
  { date: '2026-01-27', v1: 48000, v2: 23000, v3: 13500 },
  { date: '2026-01-28', v1: 10000, v2: 5000, v3: 2000 },
];

export const MetricQueryResult = () => {
  const [chartType, setChartType] = useState('line');

  return (
    <div className="space-y-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Main Chart Card */}
      <div className="bg-white border border-gray-100 rounded-[24px] shadow-sm overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
          <h3 className="text-[15px] font-bold text-gray-900">查询近14天车辆运营效率指标按日汇总</h3>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
              <Star className="w-4 h-4" />
              <span className="text-xs font-medium">收藏</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
              <Download className="w-4 h-4" />
              <span className="text-xs font-medium">下载</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
              <Maximize2 className="w-4 h-4" />
              <span className="text-xs font-medium">全屏</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-500 hover:text-black transition-colors">
              <Search className="w-4 h-4" />
              <span className="text-xs font-medium">推荐</span>
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="px-6 py-3 bg-gray-50/30 flex items-center justify-between border-b border-gray-50">
          <div className="flex items-center p-1 bg-white border border-gray-200 rounded-xl shadow-sm">
            <button 
              onClick={() => setChartType('line')}
              className={`p-2 rounded-lg transition-all ${chartType === 'line' ? 'bg-gray-100 text-black shadow-inner' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <LineChartIcon className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setChartType('bar')}
              className={`p-2 rounded-lg transition-all ${chartType === 'bar' ? 'bg-gray-100 text-black shadow-inner' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <BarChart2 className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <PieChart className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:border-black transition-all">
            分析参数
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Metadata Badges */}
        <div className="px-6 py-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5 w-12">
              <Target className="w-3.5 h-3.5" />
              维度
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-lg border border-blue-100/50">日期</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5 w-12 mt-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              指标
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                '求和(出车车辆数)', 
                '求和(上线车辆数)', 
                '求和(行驶时长 (分钟))', 
                '求和(运营调度时长 (分钟))', 
                '求和(小时均运营里程 (km/h))',
                '求和(新增里程 (剔除召回期间, 单位km))'
              ].map((m, i) => (
                <span key={i} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-lg border border-emerald-100/50">
                  {m}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5 w-12">
              <Search className="w-3.5 h-3.5" />
              筛选
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 bg-purple-50 text-purple-600 text-[11px] font-bold rounded-lg border border-purple-100/50">日期(区间2026-01-15, 2026-01-28)</span>
            </div>
          </div>
        </div>

        {/* Chart Area */}
        <div className="px-6 pb-8 pt-2 h-[400px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorV1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorV2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: '#9ca3af' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: '#9ca3af' }}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
              />
              <Legend 
                verticalAlign="top" 
                align="left" 
                height={50} 
                iconType="circle" 
                iconSize={8}
                formatter={(value) => <span className="text-[11px] font-bold text-gray-600 ml-1">{value === 'v1' ? '出车车辆数' : value === 'v2' ? '上线车辆数' : '行驶时长'}</span>}
              />
              <Area type="monotone" dataKey="v1" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorV1)" />
              <Area type="monotone" dataKey="v2" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorV2)" />
              <Area type="monotone" dataKey="v3" stroke="#8b5cf6" strokeWidth={3} fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Intelligent Summary Card */}
      <div className="bg-[#fcfaff] border border-purple-100 rounded-[24px] p-6 space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-purple-100 rounded-lg">
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <h4 className="text-[14px] font-bold text-gray-900">智能总结</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-800">
                <Target className="w-4 h-4 text-rose-500" />
                <span className="text-[13px] font-bold">核心结论</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                近14天车辆运营效率波动明显，1月18日出现异常低谷，其他日期运营指标相对稳定。上线车辆与出车车辆数比例较高，但运营调度时长普遍较长。
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-800">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                <span className="text-[13px] font-bold">关键数据</span>
              </div>
              <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside marker:text-blue-400">
                <li>1月18日出车车辆数32辆，上线车辆数仅2辆，为最低值</li>
                <li>1月21日小时均运营里程4.58 km/h，为峰值</li>
                <li>运营调度时长普遍在1.7万-2.4万分钟之间</li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-800">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="text-[13px] font-bold">趋势与异常</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                1月18日所有指标骤降，上线车辆数异常低至2辆；小时均运营里程在1月21日达到峰值后波动下降。其他日期运营指标相对稳定，无显著趋势。
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-800">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span className="text-[13px] font-bold">建议关注方向</span>
              </div>
              <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside marker:text-amber-400">
                <li>重点分析1月18日异常原因（如系统故障/节假���影响）</li>
                <li>优化运营调度时长，提升车辆使用效率</li>
                <li>对比上线车辆数与出车车辆数差异原因</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
