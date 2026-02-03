import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Zap, 
  Target, 
  Layers, 
  Search,
  X, 
  Filter,
  GitBranch,
  Activity,
  Sun,
  Clock,
  BellOff,
  Combine,
  RotateCcw,
  PhoneForwarded,
  LayoutGrid,
  Info,
  ChevronDown,
  AlertCircle,
  GripHorizontal,
  Sparkles,
  ChevronRight,
  TrendingDown,
  History,
  Eye,
  ShieldAlert,
  Calendar,
  Settings2,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, Line as RechartsLine, ComposedChart } from 'recharts';

// --- Types ---
type DetectionMode = 'static' | 'dynamic' | 'hybrid';

// --- Mock Data Generator ---
const GENERATE_MOCK_DATA = () => {
  return Array.from({ length: 48 }, (_, i) => {
    const time = `${Math.floor(i/2)}:${i%2 === 0 ? '00' : '30'}`;
    const base = 800 + Math.sin(i / 5) * 200;
    const value = i === 38 || i === 39 ? base - 300 : base + (Math.random() - 0.5) * 100;
    const history = base - 50 + (Math.random() - 0.5) * 50;
    return { time, value, history, base };
  });
};

// --- Sub-component: Drill-down Drawer ---
const DrillDownDrawer = ({ isOpen, onClose, point }: { isOpen: boolean, onClose: () => void, point: any }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} className="absolute inset-0 bg-black/10 backdrop-blur-[2px] z-50"
        />
        <motion.div 
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
          className="absolute right-0 top-0 h-full w-[400px] bg-white/95 backdrop-blur-xl border-l border-gray-100 shadow-2xl z-50 p-8 flex flex-col gap-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Anomaly Insight</span>
              <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Sparkles size={20} className="text-indigo-600" /> 异动维度归因
              </h4>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors"><X size={20} /></button>
          </div>
          <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2">
            <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-3xl space-y-2">
               <p className="text-sm text-gray-700 leading-relaxed">
                 系统检测到该时间点指标下跌 <span className="font-bold text-red-600">32.5%</span>。由 <span className="font-bold text-indigo-700">广东移动渠道</span> 转化率异常引起。
               </p>
            </div>
            <div className="space-y-4">
               <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">维度贡献度拆解 (Top 3)</h5>
               {[
                 { label: '广东 - 移动渠道', val: '65.2%', color: 'bg-red-500' },
                 { label: '浙江 - 直营网点', val: '22.1%', color: 'bg-amber-500' },
                 { label: '北京 - 第三方平台', val: '12.7%', color: 'bg-indigo-400' }
               ].map((dim, i) => (
                 <div key={i} className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm space-y-3">
                    <div className="flex justify-between items-center text-xs font-bold">
                       <span className="text-gray-700">{dim.label}</span>
                       <span className="text-red-600">{dim.val}</span>
                    </div>
                    <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                       <motion.div initial={{ width: 0 }} animate={{ width: dim.val }} className={`h-full ${dim.color}`} />
                    </div>
                 </div>
               ))}
            </div>
          </div>
          <div className="pt-6 border-t border-gray-100">
             <button className="w-full py-4 bg-indigo-600 text-white rounded-[20px] text-sm font-bold shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 active:scale-95">
                进入 AI 根因分析空间 <ChevronRight size={18} />
             </button>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// --- Sub-component: Section B Integrated Editor ---
const IntegratedMonitorEditor = ({ mode }: { mode: DetectionMode }) => {
  const [thresholds, setThresholds] = useState({ p0: 75, p1: 50, p2: 25 });
  const [activeLevels, setActiveLevels] = useState<('p0' | 'p1' | 'p2')[]>(['p0']);
  const [sensitivity, setSensitivity] = useState(60);
  const [showHistory, setShowHistory] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [activeDrag, setActiveDrag] = useState<'p0' | 'p1' | 'p2' | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const mockData = useMemo(() => GENERATE_MOCK_DATA(), []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!activeDrag || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;
    const percentage = Math.max(0, Math.min(100, 100 - (y / height) * 100));
    setThresholds(prev => ({ ...prev, [activeDrag]: Math.round(percentage) }));
  };

  const handleMouseUp = () => setActiveDrag(null);

  const dataWithRibbon = useMemo(() => {
    const spread = (100 - sensitivity) * 1.5;
    return mockData.map(d => {
      const upper = d.base + spread;
      const lower = d.base - spread;
      let isAnomaly = false;
      if (mode === 'dynamic' || mode === 'hybrid') {
        isAnomaly = d.value > upper || d.value < lower;
      } else if (mode === 'static') {
        const p0Val = 1500 * thresholds.p0 / 100;
        isAnomaly = d.value > p0Val;
      }
      return { ...d, upper, lower, isAnomaly };
    });
  }, [mockData, sensitivity, mode, thresholds.p0]);

  const toggleLevel = (level: 'p0' | 'p1' | 'p2') => {
    if (activeLevels.includes(level)) {
      if (level === 'p0') return; // Always keep P0
      setActiveLevels(prev => prev.filter(l => l !== level));
    } else {
      setActiveLevels(prev => [...prev, level].sort());
    }
  };

  const getPos = (val: number) => `${100 - val}%`;

  return (
    <div className="space-y-6">
      {/* Top AI Scorecard */}
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold border border-green-100">
               <Sparkles size={12} /> 策略回测: 捕捉故障 3 次 / 过滤毛刺 5 次 / 准确率 92%
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-bold border border-indigo-100 cursor-help group relative">
               <Info size={12} /> 算法透明化: Holt-Winters (自适应)
            </div>
         </div>
         <button 
           onClick={() => setShowHistory(!showHistory)}
           className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold transition-all border ${showHistory ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-100'}`}
         >
            <History size={14} /> 历史参考线 (T-7)
         </button>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 space-y-6">
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            className="relative h-80 w-full bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden select-none pl-16"
          >
            {/* Percentage Ruler (Fixed Width to prevent clipping) */}
            <div className="absolute inset-y-0 left-0 w-16 border-r border-gray-100 bg-white/60 backdrop-blur-sm flex flex-col justify-between py-2 text-[10px] font-bold text-gray-400 z-10 px-2 text-right">
               <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
            </div>

            {/* Canvas Areas */}
            <div className="relative w-full h-full">
              {/* Zonal Highlights */}
              {mode === 'static' && (
                <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
                  {activeLevels.includes('p0') && <div className="absolute top-0 w-full bg-red-500" style={{ height: getPos(thresholds.p0) }} />}
                  {activeLevels.includes('p1') && <div className="absolute w-full bg-amber-500" style={{ top: getPos(thresholds.p0), height: `calc(${getPos(thresholds.p1)} - ${getPos(thresholds.p0)})` }} />}
                </div>
              )}

              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={dataWithRibbon} onClick={(d) => d && d.activePayload && handlePointClick(d.activePayload[0].payload)}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" hide />
                  <YAxis domain={[0, 1500]} hide />
                  <Tooltip content={({ active, payload }) => {
                    if (!active || !payload || !payload.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="backdrop-blur-xl bg-black/80 border border-white/10 p-3 rounded-2xl shadow-2xl text-white">
                        <p className="text-[10px] font-bold opacity-50 mb-1 uppercase tracking-widest">{d.time}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col"><span className="text-[9px] font-bold text-indigo-400">VALUE</span><span className="text-sm font-bold">¥{d.value.toFixed(0)}</span></div>
                          {(mode === 'dynamic' || mode === 'hybrid') && (
                            <div className="flex flex-col"><span className="text-[9px] font-bold text-gray-400">BASELINE</span><span className="text-sm font-bold">¥{d.base.toFixed(0)}</span></div>
                          )}
                        </div>
                      </div>
                    );
                  }} />
                  {(mode === 'dynamic' || mode === 'hybrid') && <Area type="monotone" dataKey="upper" stroke="none" fill="#4f46e5" fillOpacity={0.08} />}
                  {(mode === 'dynamic' || mode === 'hybrid') && <Area type="monotone" dataKey="lower" stroke="none" fill="#ffffff" fillOpacity={1} />}
                  {showHistory && <RechartsLine type="monotone" dataKey="history" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />}
                  <RechartsLine 
                    type="monotone" 
                    dataKey="value" 
                    stroke={mode === 'static' ? '#1e293b' : '#4f46e5'} 
                    strokeWidth={2.5} 
                    dot={(props: any) => props.payload.isAnomaly ? <circle cx={props.cx} cy={props.cy} r={5} fill="#ef4444" stroke="#fff" strokeWidth={2} /> : null}
                  />
                </ComposedChart>
              </ResponsiveContainer>

              {/* Threshold Lines */}
              {(mode === 'static' || mode === 'hybrid') && (
                <div className="absolute inset-y-0 left-0 w-full pointer-events-none">
                  {activeLevels.map(lvl => (
                    <div 
                      key={lvl}
                      className={`absolute w-full border-t-2 border-dashed transition-all duration-75 pointer-events-auto cursor-ns-resize group z-20 ${lvl === 'p0' ? 'border-red-500' : lvl === 'p1' ? 'border-amber-500' : 'border-blue-500'}`}
                      style={{ top: getPos(thresholds[lvl]) }}
                      onMouseDown={() => setActiveDrag(lvl)}
                    >
                      <div className={`absolute right-4 -top-3 px-2 py-1 text-white text-[9px] font-bold rounded shadow-lg flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity ${lvl === 'p0' ? 'bg-red-500' : lvl === 'p1' ? 'bg-amber-500' : 'bg-blue-500'}`}>
                        <GripHorizontal size={12} /> {lvl.toUpperCase()}: {thresholds[lvl]}%
                      </div>
                      <div className={`absolute left-4 -top-2.5 px-2 py-0.5 text-white text-[8px] font-black rounded uppercase tracking-tighter shadow-sm ${lvl === 'p0' ? 'bg-red-500' : lvl === 'p1' ? 'bg-amber-500' : 'bg-blue-500'}`}>{lvl === 'p0' ? 'Critical' : lvl === 'p1' ? 'Severe' : 'Warning'}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* AI Explainer */}
          <div className="bg-gray-900 rounded-[32px] p-6 text-white flex items-center justify-between">
             <div className="flex items-start gap-4 flex-1">
                <div className="p-2 bg-white/10 rounded-xl text-indigo-400"><Zap size={20} /></div>
                <div className="space-y-1">
                   <h5 className="text-sm font-bold">AI 策略建议</h5>
                   <p className="text-[11px] text-white/60 leading-relaxed font-medium">
                      {mode === 'dynamic' ? "已自动应用 24H 周期对齐。" : "核心业务熔断配置已参考过去 3 个月峰值自动调优。"}
                   </p>
                </div>
             </div>
             <button className="px-6 py-2 bg-white text-black rounded-xl text-xs font-bold shadow-xl">确认应用建议</button>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="w-80 space-y-6">
           {mode === 'static' && (
             <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                   <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">阶梯层级配置</span>
                   <div className="flex gap-1">
                      {['p1', 'p2'].map(lvl => (
                        <button key={lvl} onClick={() => toggleLevel(lvl as any)} className={`p-1.5 rounded-lg border transition-all ${activeLevels.includes(lvl as any) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
                           <Plus size={12} className={activeLevels.includes(lvl as any) ? 'rotate-45' : ''} />
                        </button>
                      ))}
                   </div>
                </div>
                <div className="space-y-3">
                   {activeLevels.map(lvl => (
                     <div key={lvl} className={`flex items-center justify-between p-3 rounded-2xl ${lvl === 'p0' ? 'bg-red-50 text-red-600' : lvl === 'p1' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                        <span className="text-xs font-bold uppercase">{lvl} 阈值</span>
                        <div className="flex items-center gap-1">
                           <input type="number" value={thresholds[lvl]} onChange={(e) => setThresholds(p => ({...p, [lvl]: parseInt(e.target.value)}))} className="w-12 bg-white/50 border-none text-right font-mono font-bold text-xs focus:ring-0 rounded" />
                           <span className="text-[10px] font-bold">%</span>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {(mode === 'dynamic' || mode === 'hybrid') && (
             <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm space-y-6">
                <div className="flex items-center justify-between text-indigo-600">
                  <span className="text-[11px] font-bold uppercase">置信带宽 (Envelope)</span>
                  <span className="text-[11px] font-bold">{sensitivity}%</span>
                </div>
                <input type="range" min="0" max="100" value={sensitivity} onChange={(e) => setSensitivity(parseInt(e.target.value))} className="w-full h-1.5 bg-indigo-50 rounded-full appearance-none cursor-pointer accent-indigo-600" />
                <div className="grid grid-cols-3 gap-2">
                   {['激进', '平衡', '保守'].map(a => <button key={a} onClick={() => setSensitivity(a === '激进' ? 85 : a === '平衡' ? 60 : 35)} className={`py-1.5 rounded-lg text-[9px] font-bold border ${sensitivity === (a === '激进' ? 85 : a === '平衡' ? 60 : 35) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-400'}`}>{a}</button>)}
                </div>
             </div>
           )}

           {(mode === 'static' || mode === 'hybrid') && (
             <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm space-y-3">
                <div className="flex items-center justify-between text-red-600">
                   <span className="text-[11px] font-bold uppercase">判定缓冲 (Hysteresis)</span>
                   <span className="text-[10px] font-bold">5 Min</span>
                </div>
                <p className="text-[10px] text-gray-500 font-medium">数据需刺入异常区持续 5 分钟方可触发。</p>
             </div>
           )}
        </div>
      </div>
      <DrillDownDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} point={selectedPoint} />
    </div>
  );
};

// --- Main Component ---
export const AlertDetail = ({ onBack, alertId }: AlertDetailProps) => {
  const [entryMethod, setEntryMethod] = useState<'visual' | 'sql' | 'library'>('visual');
  const [detectionMode, setDetectionMode] = useState<DetectionMode>('static');
  const [configMode, setConfigMode] = useState<'biz' | 'tech'>('tech');

  const alertName = "核心成交金额 (GMV) 波动预警";

  return (
    <div className="flex-1 flex flex-col bg-[#FDFDFE] h-screen overflow-hidden font-sans relative">
      <header className="h-16 border-b border-gray-100 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-gray-900"><ArrowLeft className="w-5 h-5" /></button>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">策略配置 / SuperSonic Hybrid</span>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">{alertName}</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-gray-100 p-1 rounded-xl flex items-center">
            <button onClick={() => setConfigMode('biz')} className={`px-4 py-1.5 text-xs font-bold rounded-lg ${configMode === 'biz' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400'}`}>业务</button>
            <button onClick={() => setConfigMode('tech')} className={`px-4 py-1.5 text-xs font-bold rounded-lg ${configMode === 'tech' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>专家</button>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-2xl text-sm font-bold shadow-xl"><Save className="w-4 h-4" /> 发布生效</button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-8 bg-gray-50/20 custom-scrollbar pb-32">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section A: 数据对象配置 (Original Kept) */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 text-xs font-bold text-blue-600">A</div><h3 className="font-bold text-gray-900">数据对象配置</h3></div>
              <div className="flex p-1 bg-gray-100 rounded-xl scale-90">
                {['visual', 'sql', 'library'].map(m => <button key={m} onClick={() => setEntryMethod(m as any)} className={`px-4 py-1 text-[10px] font-bold rounded-lg ${entryMethod === m ? 'bg-white shadow-sm' : 'text-gray-400'}`}>{m === 'visual' ? '自助' : m === 'sql' ? 'SQL' : '指标库'}</button>)}
              </div>
            </div>
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
               {entryMethod === 'visual' && (
                 <div className="grid grid-cols-12">
                   <div className="col-span-7 p-8 border-r border-gray-50 space-y-6">
                      <div className="space-y-2"><label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">周期</label><div className="flex p-1 bg-gray-50 rounded-xl w-fit">{['小时', '日', '周'].map(t => <button key={t} className={`px-4 py-1.5 text-[11px] font-bold rounded-lg ${t === '日' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500'}`}>{t}</button>)}</div></div>
                      <div className="space-y-2"><label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">维度</label><div className="flex flex-wrap gap-2">{['城市', '供应商', '渠道'].map(d => <span key={d} className="px-3 py-1.5 bg-gray-50 rounded-xl text-[11px] font-medium border border-gray-100">{d}</span>)}</div></div>
                   </div>
                   <div className="col-span-5 p-8 bg-gray-50/20 space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">指标</label>
                      <div className="flex gap-2"><div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-2xl text-[11px] font-bold border border-blue-200">GMV <X size={12} className="inline ml-1" /></div></div>
                   </div>
                 </div>
               )}
            </div>
          </section>

          {/* Section B: 异动策略配置 (Upgraded Only) */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center border border-amber-100 text-xs font-bold text-amber-600">B</div><h3 className="font-bold text-gray-900">异动策略配置</h3></div>
              <div className="flex p-1 bg-gray-100 rounded-[20px] shadow-inner">
                 {[
                   { id: 'static', label: '静态阈值 (含阶梯)', icon: Target },
                   { id: 'dynamic', label: '动态基线', icon: Zap },
                   { id: 'hybrid', label: '混合模式', icon: GitBranch }
                 ].map(m => (
                   <button key={m.id} onClick={() => setDetectionMode(m.id as any)} className={`flex items-center gap-2 px-6 py-2 rounded-[18px] text-xs font-bold transition-all ${detectionMode === m.id ? 'bg-white text-gray-900 shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}><m.icon size={16} /> {m.label}</button>
                 ))}
              </div>
            </div>
            <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
               <IntegratedMonitorEditor mode={detectionMode} />
            </div>
          </section>

          {/* Section C: 告警抑制配置 (Original Kept) */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4"><div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center border border-purple-100 text-xs font-bold text-purple-600">C</div><h3 className="font-bold text-gray-900">告警抑制配置</h3></div>
            <div className="grid grid-cols-2 gap-8">
               <div className="bg-white rounded-[32px] border border-gray-100 p-8 space-y-6">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">触发收敛</h4>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-1"><span className="text-xs font-bold">持续时间</span><div className="p-3 bg-gray-50 rounded-xl text-sm font-bold">5 min</div></div>
                     <div className="space-y-1"><span className="text-xs font-bold">N 中取 M</span><div className="p-3 bg-gray-50 rounded-xl text-sm font-bold">3 / 5</div></div>
                  </div>
               </div>
               <div className="bg-white rounded-[32px] border border-gray-100 p-8 space-y-6">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">通知路由</h4>
                  <div className="flex items-center justify-between p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                     <div className="flex flex-col"><span className="text-sm font-bold">合并维度告警</span><span className="text-[10px] text-gray-500">已开启</span></div>
                     <div className="h-6 w-10 bg-indigo-600 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" /></div>
                  </div>
               </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
