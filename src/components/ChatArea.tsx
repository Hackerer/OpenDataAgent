import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Paperclip, 
  ChevronDown, 
  ChevronUp, 
  Database, 
  Terminal,
  Activity,
  CheckCircle2,
  Clock,
  Play,
  ShieldCheck,
  BrainCircuit,
  Settings2,
  Sparkles,
  GitBranch,
  Table,
  Cpu,
  ArrowRight,
  Info,
  Layers,
  Search,
  BookOpen,
  Bell,
  Fingerprint,
  Calendar,
  AlertCircle,
  Filter,
  Tag,
  Code2,
  Box,
  Binary,
  Split,
  MousePointerClick,
  ChevronRight,
  Percent,
  TrendingUp,
  History,
  Zap,
  Maximize2
} from 'lucide-react';
import { NewChatLanding } from './NewChatLanding';
import { MetricQueryResult } from './MetricQueryResult';
import { WorkflowVisualizer } from './WorkflowVisualizer';
import { CaliberWorkflowVisualizer } from './CaliberWorkflowVisualizer';

interface ChatAreaProps {
  isNewChat: boolean;
  chatTitle: string;
  onStartChat: (initialMessage?: string) => void;
  onStepUpdate?: (step: number, status: string) => void;
}

const CALIBER_DEMO_DATA = {
  "answer_id": "ans_001",
  "content": "已为您检索到“呼单完单率”的权威口径定义。",
  "metric_metadata": {
    "basic_info": {
      "name": "呼单完单率",
      "code": "call_ord_complete_rate",
      "domain": "送人履约主题",
      "tier": "L3",
      "type": "derived",
      "unit": "%",
      "is_percentage": true,
      "display_format": "0.00%"
    },
    "business_logic": {
      "description": "送人履约核心转化指标，衡量全环节转化率，由呼单量和完单量作为原子指标，计算而来的衍生指标.",
      "usage_notes": "Excludes test accounts and failed voice wake-ups; applicable to mobile app platforms only."
    },
    "technical_logic": {
      "calculation_logic": "(Users active on D0 AND D1) / (Total active users on D0)",
      "sql_example": "SELECT \n  count(distinct d1.user_id) / count(distinct d0.user_id) \nFROM user_active d0 \nLEFT JOIN user_active d1 \n  ON d0.user_id = d1.user_id \n  AND d1.dt = d0.dt + 1",
      "source_dataset": "user_retention_cube",
      "physical_table": "dws_user_retention_di"
    },
    "governance": {
      "granularities": ["15分钟", "小时", "日", "周", "月"],
      "freshness": "今日小时",
      "dimensions": ["城市", "供应商", "车型", "服务类型", "勾选服务产品", "Version", "Campaign ID", "Activity Type", "User Level", "Registration Date"]
    },
    "related_metrics": [
      { "id": "m1", "name": "活跃用户数 (DAU)", "relation": "原子指标", "desc": "每日启动 App 的去重用户数", "type": "input" },
      { "id": "m2", "name": "三日留存率", "relation": "同级指标", "desc": "次日留存的延伸观测指标", "type": "sibling" },
      { "id": "m3", "name": "新增用户次日留存", "relation": "衍生指标", "desc": "仅观测当日新注册用户的留存", "type": "derived" }
    ]
  }
};

export const ChatArea = ({ isNewChat, chatTitle, onStartChat, onStepUpdate }: ChatAreaProps) => {
  const [inputValue, setInputValue] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isThinkingExpanded, setIsThinkingExpanded] = useState(true);
  const [isSqlExpanded, setIsSqlExpanded] = useState(false);
  const [hitlStatus, setHitlStatus] = useState<'idle' | 'waiting' | 'confirmed' | 'none' | 'disambiguation'>('idle');
  const [supervisorStatus, setSupervisorStatus] = useState<'idle' | 'identifying' | 'routed'>('idle');
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const isDefinitionQuery = chatTitle.includes('指标口径');
  const isMetricsQuery = chatTitle.includes('统计指标');
  const isDetailQuery = chatTitle.includes('明细数据');
  const isAttributionQuery = chatTitle.includes('异动归因');
  const isReportQuery = chatTitle.includes('专题分析');
  const isMonitorQuery = chatTitle.includes('监控通知');

  useEffect(() => {
    if (isNewChat) {
      setHitlStatus('idle');
      setSupervisorStatus('idle');
      setCurrentStep(0);
      setSelectedMetric(null);
      return;
    }

    setSupervisorStatus('identifying');
    const routeTimer = setTimeout(() => {
      setSupervisorStatus('routed');
      
      if (isDefinitionQuery) {
        setCurrentStep(0);
        setTimeout(() => {
          setHitlStatus('disambiguation');
          onStepUpdate?.(1, 'confirming');
        }, 1000);
      } else if (isMetricsQuery) {
        if (hitlStatus === 'idle') setHitlStatus('waiting');
      } else {
        setHitlStatus('none');
        setCurrentStep(6);
      }
    }, 1200);

    return () => clearTimeout(routeTimer);
  }, [isNewChat, chatTitle]);

  const runCaliberWorkflow = () => {
    setHitlStatus('none');
    let step = 1;
    setCurrentStep(1);
    const interval = setInterval(() => {
      step++;
      setCurrentStep(step);
      onStepUpdate?.(Math.min(step, 5), step >= 6 ? 'completed' : 'executing');
      if (step >= 6) clearInterval(interval);
    }, 1200);
  };

  useEffect(() => {
    if (isMetricsQuery && hitlStatus === 'confirmed') {
      const timer = setInterval(() => {
        setCurrentStep(prev => {
          const next = prev < 6 ? prev + 1 : prev;
          onStepUpdate?.(next, next === 6 ? 'completed' : 'executing');
          return next;
        });
      }, 1500);
      return () => clearInterval(timer);
    }
  }, [isMetricsQuery, hitlStatus]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onStartChat(inputValue);
      setInputValue('');
    }
  };

  const handleConfirmMetric = (name: string) => {
    setSelectedMetric(name);
    runCaliberWorkflow();
  };

  if (isNewChat) {
    return (
      <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
        <NewChatLanding onSelectAction={(action) => onStartChat(action)} />
        <div className="p-8 border-t border-gray-100 bg-white">
          <div className="max-w-4xl mx-auto px-8">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                 <button className="p-1.5 text-gray-400 hover:text-black transition-colors"><Paperclip className="w-4 h-4" /></button>
                 <div className="w-[1px] h-4 bg-gray-200" />
                 <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded-md text-[10px] font-bold text-gray-700">
                   <Database className="w-3 h-3" /> 自动选择
                 </div>
              </div>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="尝试提问：查统计指标、解读口径或归因分析..."
                className="w-full bg-[#f8f9fa] border border-gray-200 rounded-2xl py-4 pl-36 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all shadow-sm"
              />
              <button onClick={handleSend} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors shadow-lg">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getDemoMessage = () => {
    if (isMetricsQuery) return "查询近14天车辆运营效率指标按日汇总。";
    if (isDefinitionQuery) return "请查一下“完单率”的详细指标口径。";
    if (isDetailQuery) return "我想看看上周一订单量突降那段时间的明细原始数据。";
    if (isAttributionQuery) return "为什么昨天的活跃用户数下降了 12%？请帮我做个归因分析。";
    if (isReportQuery) return "生成一份关于 Q4 业���增长的专题分析报告。";
    if (isMonitorQuery) return "如果日交易额波动超过 20%，请立即通过钉钉通知我。";
    return chatTitle;
  };

  return (
    <div className="flex-1 h-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
           <h2 className="text-sm font-semibold text-gray-900">{chatTitle}</h2>
           <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gray-100 rounded-full">
                <div className={`w-1.5 h-1.5 rounded-full ${supervisorStatus === 'identifying' ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`} />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  {supervisorStatus === 'identifying' ? 'Supervisor Identifying...' : 'Hybrid Engine Active'}
                </span>
              </div>
              {supervisorStatus === 'routed' && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-50 border border-blue-100 rounded-full">
                  <Cpu className="w-3 h-3 text-blue-500" />
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">
                    {isDefinitionQuery ? 'Caliber Agent' : isMetricsQuery ? 'Metric Agent' : 'Agent Routed'}
                  </span>
                </div>
              )}
           </div>
        </div>
        <button className="p-1.5 text-gray-400 hover:text-black transition-colors"><Settings2 className="w-4 h-4" /></button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-10 px-8">
          
          <div className="flex flex-col items-end gap-2">
            <div className="bg-black text-white px-5 py-3 rounded-2xl text-sm shadow-sm max-w-[80%]">
              {getDemoMessage()}
            </div>
          </div>

          <div className="space-y-8">
            {supervisorStatus === 'routed' && (isMetricsQuery || isDefinitionQuery) && (
              <div className="bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden w-full max-w-3xl shadow-sm">
                <button 
                  onClick={() => setIsThinkingExpanded(!isThinkingExpanded)}
                  className="w-full px-5 py-4 bg-white border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${isDefinitionQuery ? 'bg-indigo-50 text-indigo-500' : 'bg-blue-50 text-blue-500'}`}>
                      {isDefinitionQuery ? <Layers className="w-4 h-4" /> : <BrainCircuit className="w-4 h-4" />}
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[11px] font-bold text-gray-900 uppercase tracking-wider">
                        {isDefinitionQuery ? 'Caliber Agent 执行流' : '思考过程与执行规划'}
                      </span>
                      <span className="text-[9px] text-gray-400 uppercase tracking-tighter">
                        {isDefinitionQuery ? '基于 Semantic Layer + 语义协议栈' : 'Text2SQL Hybrid Engine'}
                      </span>
                    </div>
                  </div>
                  {isThinkingExpanded ? <ChevronDown className="w-4 h-4 text-gray-300" /> : <ChevronRight className="w-4 h-4 text-gray-300" />}
                </button>
                
                {isThinkingExpanded && (
                  <div className="p-6 space-y-6 animate-in slide-in-from-top-2 duration-300 bg-white/50">
                    {isDefinitionQuery ? (
                      <CaliberWorkflowVisualizer currentStep={currentStep} />
                    ) : (
                      <WorkflowVisualizer currentStepIndex={currentStep} />
                    )}
                  </div>
                )}
              </div>
            )}

            {isDefinitionQuery && hitlStatus === 'disambiguation' && (
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 max-w-2xl space-y-6 animate-in zoom-in-95 duration-500 shadow-sm ml-14">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white border border-gray-100 rounded-2xl text-indigo-600 shadow-sm">
                    <Split className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[15px] font-bold text-gray-900">指标消歧确认 (Disambiguation)</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Semantic Layer 检索到多个相似指标。请问您是指以下哪个指标？
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {['呼单完单率', '应答完单率'].map((name) => (
                    <button 
                      key={name}
                      onClick={() => handleConfirmMetric(name)}
                      className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white hover:border-black hover:shadow-md transition-all group text-left shadow-sm"
                    >
                      <span className="text-sm font-bold text-gray-700 group-hover:text-black">{name}</span>
                      <MousePointerClick className="w-4 h-4 text-gray-300 group-hover:text-black" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isDefinitionQuery && currentStep >= 5 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
                <div className="flex items-start gap-5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="pt-1 flex-1">
                    <p className="text-sm text-gray-900 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-100 inline-block">
                      已为您检索到“{selectedMetric || '呼单完单率'}”的权威口径定义。
                    </p>
                  </div>
                </div>

                <div className="ml-14 max-w-4xl bg-gray-50 border border-gray-100 rounded-2xl shadow-sm overflow-hidden transition-all duration-500 hover:shadow-md group/card">
                  <div className="p-8 border-b border-gray-100 bg-white flex flex-wrap items-start justify-between gap-6">
                    <div className="flex items-start gap-4">

                      <div className="space-y-1.5">
                        <div className="space-y-1">
                          <h3 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">
                            {selectedMetric || CALIBER_DEMO_DATA.metric_metadata.basic_info.name}
                          </h3>
                          <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                            {CALIBER_DEMO_DATA.metric_metadata.basic_info.code}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-gray-100 text-[10px] font-bold text-gray-500 rounded uppercase tracking-widest border border-gray-200">
                            {CALIBER_DEMO_DATA.metric_metadata.basic_info.tier}
                          </span>
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-widest border ${
                            CALIBER_DEMO_DATA.metric_metadata.basic_info.type === 'derived' 
                              ? 'bg-blue-50 text-blue-600 border-blue-100' 
                              : 'bg-green-50 text-green-600 border-green-100'
                          }`}>
                            {CALIBER_DEMO_DATA.metric_metadata.basic_info.type === 'derived' ? '派生指标' : '原子指标'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">所属业务领域</span>
                       <div className="flex items-center gap-1.5 justify-end text-sm font-bold text-gray-700">
                         <Box className="w-3.5 h-3.5 text-gray-400" />
                         {CALIBER_DEMO_DATA.metric_metadata.basic_info.domain}
                       </div>
                    </div>
                  </div>

                  {/* Metric Card - Content Sections */}
                  <div className="flex flex-col">
                    {/* Part 1: Condensed Metadata Row-by-Row */}
                    <div className="p-4 border-b border-gray-100/60 bg-white/40 space-y-0.5">
                       {/* 1. Business Logic - Now Linear Row */}
                       <div className="flex items-start py-1.5 px-2 hover:bg-white/60 rounded-lg transition-colors group/row">
                          <div className="flex items-center gap-2.5 w-40 shrink-0 pt-0.5">
                             <div className="p-1 rounded-md bg-indigo-50 group-hover/row:bg-indigo-100 transition-colors">
                               <Info className="w-3.5 h-3.5 text-indigo-500" />
                             </div>
                             <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">指标业务含义</h4>
                          </div>
                          <div className="text-[12px] text-gray-600 leading-relaxed pt-1.5">
                            {CALIBER_DEMO_DATA.metric_metadata.business_logic.description}
                          </div>
                       </div>

                       {/* 2. Freshness - Linear */}
                       <div className="flex items-center py-1.5 px-2 hover:bg-white/60 rounded-lg transition-colors group/row">
                          <div className="flex items-center gap-2.5 w-40 shrink-0">
                             <div className="p-1 rounded-md bg-amber-50 group-hover/row:bg-amber-100 transition-colors">
                                <Zap className="w-3.5 h-3.5 text-amber-500" />
                             </div>
                             <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">数据时效性</h4>
                          </div>
                          <div className="text-[12px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                             {(CALIBER_DEMO_DATA.metric_metadata as any).governance.freshness}
                          </div>
                       </div>

                       {/* 3. Granularities - Linear */}
                       <div className="flex items-center py-1.5 px-2 hover:bg-white/60 rounded-lg transition-colors group/row">
                          <div className="flex items-center gap-2.5 w-40 shrink-0">
                             <div className="p-1 rounded-md bg-blue-50 group-hover/row:bg-blue-100 transition-colors">
                                <History className="w-3.5 h-3.5 text-blue-500" />
                             </div>
                             <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">支持的统计周期</h4>
                          </div>
                          <div className="flex flex-wrap gap-1">
                             {(CALIBER_DEMO_DATA.metric_metadata as any).governance.granularities.map((g: string) => (
                               <span key={g} className="px-1.5 py-0.5 bg-blue-50/50 text-blue-600 rounded text-[10px] font-bold border border-blue-100/30">
                                 {g}
                               </span>
                             ))}
                          </div>
                       </div>

                       {/* 4. Dimensions - Linear */}
                       <div className="flex items-center py-1.5 px-2 hover:bg-white/60 rounded-lg transition-colors group/row">
                          <div className="flex items-center gap-2.5 w-40 shrink-0">
                             <div className="p-1 rounded-md bg-indigo-50 group-hover/row:bg-indigo-100 transition-colors">
                                <Tag className="w-3.5 h-3.5 text-indigo-500" />
                             </div>
                             <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">支持的分析维度</h4>
                          </div>
                          <div className="flex flex-wrap gap-1 max-w-[calc(100%-160px)]">
                             {(CALIBER_DEMO_DATA.metric_metadata as any).governance.dimensions.slice(0, 5).map((dim: string) => (
                               <span key={dim} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px] font-medium border border-gray-200/50">
                                 {dim}
                               </span>
                             ))}
                             <span className="px-1.5 py-0.5 bg-gray-50 text-gray-400 rounded text-[10px] font-bold border border-dashed border-gray-200">
                               +{(CALIBER_DEMO_DATA.metric_metadata as any).governance.dimensions.length - 5}
                             </span>
                          </div>
                       </div>
                    </div>

                    {/* Part 2 & 3: Refined Split Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 bg-gray-50/20">
                       {/* Part 2: Left - Formula (Sleeker) */}
                       <div className="p-4 border-r border-b lg:border-b-0 border-gray-100/60">
                          <div className="flex items-center gap-2 mb-3">
                             <div className="p-1 rounded-md bg-blue-50">
                                <Binary className="w-3.5 h-3.5 text-blue-500" />
                             </div>
                             <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">计算公式</h4>
                          </div>
                          <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center gap-3 group/formula">
                             <div className="text-[14px] font-serif italic text-gray-800 text-center tracking-tight">
                                {"呼单完单率 = sum([完单量])/sum([呼单量])"}
                             </div>

                          </div>
                       </div>

                       {/* Part 3: Right - SQL (Minimalist) */}
                       <div className="p-4">
                          <div className="flex items-center justify-between mb-3">
                             <div className="flex items-center gap-2">
                                <div className="p-1 rounded-md bg-gray-100">
                                   <Code2 className="w-3.5 h-3.5 text-gray-400" />
                                </div>
                                <h4 className="text-[13px] font-bold text-gray-800 tracking-tight">SQL 示例</h4>
                             </div>
                             <button 
                               onClick={() => setIsSqlExpanded(!isSqlExpanded)}
                               className="px-2 py-0.5 bg-indigo-50 text-[9px] font-bold text-indigo-600 rounded-md hover:bg-indigo-100 transition-colors border border-indigo-100/50"
                             >
                               {isSqlExpanded ? 'COLLAPSE' : 'EXPAND'}
                             </button>
                          </div>
                          <div className={`relative transition-all duration-500 ease-in-out ${isSqlExpanded ? 'max-h-[300px]' : 'max-h-[85px]'} overflow-hidden rounded-xl`}>
                             <pre className="bg-[#1a1b26] p-3 rounded-xl font-mono text-[10px] leading-relaxed text-gray-400 overflow-x-auto shadow-inner border border-white/5 h-full">
                                {!isSqlExpanded ? (
                                  <span className="opacity-30 italic">SELECT count(distinct d1.user_id) / count(distinct d0.user_id) FROM ...</span>
                                ) : (
                                  CALIBER_DEMO_DATA.metric_metadata.technical_logic.sql_example
                                )}
                             </pre>
                             {!isSqlExpanded && (
                               <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26]/60 to-transparent pointer-events-none" />
                             )}
                          </div>
                       </div>
                    </div>

                    {/* Part 4: Usage Notes (Ultra Compact) */}
                    <div className="px-5 py-3 bg-amber-50/20 border-t border-gray-100/60 flex items-start gap-3">
                       <div className="p-1 rounded-md bg-amber-100 shrink-0">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                       </div>
                       <div className="text-[12px] text-amber-900/70 leading-relaxed italic">
                          <span className="font-bold mr-1 not-italic text-amber-800 text-[13px] block mb-0.5">注意事项</span>
                          {CALIBER_DEMO_DATA.metric_metadata.business_logic.usage_notes}
                       </div>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 bg-white border-t border-gray-50 flex flex-wrap items-center justify-between gap-4">
                     <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 rounded-full text-[10px] font-bold text-gray-500 border border-gray-200/50">
                           <Box className="w-3 h-3" />
                           单位: {CALIBER_DEMO_DATA.metric_metadata.basic_info.unit}
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 rounded-full text-[10px] font-bold text-blue-600 border border-blue-100/50">
                           <Binary className="w-3 h-3" />
                           格式: {CALIBER_DEMO_DATA.metric_metadata.basic_info.display_format}
                        </div>
                        <div className="flex items-center gap-4 ml-2 border-l border-gray-100 pl-4">
                           <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-gray-400">业务负责人:</span>
                              <span className="text-[10px] font-bold text-gray-700">张三</span>
                           </div>
                           <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-gray-400">数据负责人:</span>
                              <span className="text-[10px] font-bold text-gray-700">李四</span>
                           </div>
                        </div>
                     </div>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1.5 rounded-xl border border-green-100/50">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        口径已由JKC数据平台认证
                     </div>
                  </div>
                </div>

                {/* 相关指标推荐 */}
                <div className="mt-4 ml-12 space-y-3 animate-in fade-in slide-in-from-top-4 duration-700">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Layers className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-bold uppercase tracking-widest">关联指标体系 · {CALIBER_DEMO_DATA.metric_metadata.basic_info.domain}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {(CALIBER_DEMO_DATA.metric_metadata as any).related_metrics.map((metric: any) => (
                      <button 
                        key={metric.id}
                        className="group relative flex flex-col p-4 bg-white/40 hover:bg-white border border-gray-100/50 hover:border-indigo-100 rounded-2xl transition-all duration-300 text-left hover:shadow-xl hover:shadow-indigo-500/5 active:scale-[0.98]"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className={`p-1.5 rounded-lg ${
                            metric.type === 'input' ? 'bg-amber-50 text-amber-600' :
                            metric.type === 'sibling' ? 'bg-blue-50 text-blue-600' :
                            'bg-indigo-50 text-indigo-600'
                          }`}>
                            {metric.type === 'input' ? <GitBranch className="w-3.5 h-3.5" /> : 
                             metric.type === 'sibling' ? <Split className="w-3.5 h-3.5" /> : 
                             <TrendingUp className="w-3.5 h-3.5" />}
                          </div>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-50 text-gray-400 uppercase tracking-tighter">
                            {metric.relation}
                          </span>
                        </div>
                        <h5 className="text-[13px] font-bold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">
                          {metric.name}
                        </h5>
                        <p className="text-[10px] text-gray-400 leading-snug line-clamp-1">
                          {metric.desc}
                        </p>
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!isDefinitionQuery && hitlStatus === 'none' && (
              <div className="flex items-start gap-4 animate-in fade-in duration-500">
                 <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white shrink-0">
                    <Sparkles className="w-5 h-5" />
                 </div>
                 <div className="space-y-4 pt-1 flex-1">
                    <div className="text-sm text-gray-700 leading-relaxed max-w-2xl space-y-4">
                      {isAttributionQuery && (
                        <div className="space-y-4">
                          <p>分析结果显示，活跃用户下降 12% 主要归因如下：</p>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-rose-50 rounded-xl border border-rose-100">
                              <div className="text-[10px] font-bold text-rose-600 uppercase">iOS 渠道</div>
                              <div className="text-lg font-bold text-rose-700">-18%</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                              <div className="text-[10px] font-bold text-gray-400 uppercase">Android 渠道</div>
                              <div className="text-lg font-bold text-gray-700">-2%</div>
                            </div>
                          </div>
                        </div>
                      )}
                      {isDetailQuery && <p>已为您准备好明细数据探查视图。</p>}
                      {isReportQuery && <p>专题报告已生成。</p>}
                      {isMonitorQuery && (
                        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4">
                           <Bell className="w-6 h-6 text-blue-600" />
                           <div>
                              <div className="text-sm font-bold text-blue-900">监控已创建</div>
                           </div>
                        </div>
                      )}
                    </div>
                 </div>
              </div>
            )}

            {isMetricsQuery && hitlStatus === 'waiting' && (
              <div className="bg-amber-50 border border-amber-100 rounded-[24px] p-6 max-w-2xl space-y-4 animate-in zoom-in-95 duration-500 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-amber-100 rounded-2xl shadow-inner">
                    <ShieldCheck className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[15px] font-bold text-amber-900">执行规划确认</h4>
                    <p className="text-sm text-amber-800/80 leading-relaxed">
                      已识别查询意图。系统将调用 <strong>Caliber Agent</strong> 确认指标口径。
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button 
                    onClick={() => {
                      setHitlStatus('confirmed');
                      onStepUpdate?.(0, 'executing');
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-bold hover:bg-amber-700 shadow-lg shadow-amber-200 transition-all active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    确认并执行
                  </button>
                </div>
              </div>
            )}

            {isMetricsQuery && currentStep >= 6 && hitlStatus === 'confirmed' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <MetricQueryResult />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-8 border-t border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-8">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
               <button className="p-1.5 text-gray-400 hover:text-black transition-colors"><Paperclip className="w-4 h-4" /></button>
               <div className="w-[1px] h-4 bg-gray-200" />
               <div className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded-md text-[10px] font-bold text-gray-700">
                 <Database className="w-3 h-3" /> 自动选择
               </div>
            </div>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="继续提问或深度下钻..."
              className="w-full bg-[#f8f9fa] border border-gray-200 rounded-2xl py-4 pl-36 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all shadow-sm"
            />
            <button onClick={handleSend} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors shadow-lg">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
