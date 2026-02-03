import React from 'react';
import { 
  BookOpen, 
  Brain, 
  Code2, 
  Play, 
  ShieldCheck, 
  PieChart, 
  CheckCircle2, 
  Loader2,
  ChevronRight
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  label: string;
  type: 'sub-agent' | 'llm' | 'tool' | 'rule' | 'code';
  status: 'pending' | 'running' | 'completed' | 'error';
  description?: string;
}

interface WorkflowVisualizerProps {
  currentStepIndex: number; // 0 to 5
}

export const WorkflowVisualizer = ({ currentStepIndex }: WorkflowVisualizerProps) => {
  const steps: WorkflowStep[] = [
    { 
      id: 'caliber', 
      label: 'Caliber Resolution', 
      type: 'sub-agent', 
      status: currentStepIndex > 0 ? 'completed' : currentStepIndex === 0 ? 'running' : 'pending',
      description: '调用 Caliber Agent 获取指标口径定义'
    },
    { 
      id: 'schema', 
      label: 'Schema & Intent', 
      type: 'llm', 
      status: currentStepIndex > 1 ? 'completed' : currentStepIndex === 1 ? 'running' : 'pending',
      description: '业务意图映射与表结构理解'
    },
    { 
      id: 'sql_gen', 
      label: 'SQL Generation', 
      type: 'llm', 
      status: currentStepIndex > 2 ? 'completed' : currentStepIndex === 2 ? 'running' : 'pending',
      description: '生成标准聚合查询 SQL'
    },
    { 
      id: 'sql_exec', 
      label: 'SQL Execution', 
      type: 'tool', 
      status: currentStepIndex > 3 ? 'completed' : currentStepIndex === 3 ? 'running' : 'pending',
      description: '在生产数据库执行查询'
    },
    { 
      id: 'validation', 
      label: 'Data Validation', 
      type: 'rule', 
      status: currentStepIndex > 4 ? 'completed' : currentStepIndex === 4 ? 'running' : 'pending',
      description: '数值合理性与数据质量质检'
    },
    { 
      id: 'viz', 
      label: 'Visualization', 
      type: 'code', 
      status: currentStepIndex > 5 ? 'completed' : currentStepIndex === 5 ? 'running' : 'pending',
      description: '适配最佳可视化图表方案'
    }
  ];

  const getIcon = (type: WorkflowStep['type'], status: WorkflowStep['status']) => {
    if (status === 'running') return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
    if (status === 'completed') return <CheckCircle2 className="w-4 h-4 text-green-500" />;
    
    switch (type) {
      case 'sub-agent': return <BookOpen className="w-4 h-4 text-gray-400" />;
      case 'llm': return <Brain className="w-4 h-4 text-gray-400" />;
      case 'tool': return <Play className="w-4 h-4 text-gray-400" />;
      case 'rule': return <ShieldCheck className="w-4 h-4 text-gray-400" />;
      case 'code': return <PieChart className="w-4 h-4 text-gray-400" />;
      default: return <ChevronRight className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white border border-gray-100 rounded-[24px] shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      <div className="px-5 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <h4 className="text-[11px] font-bold text-gray-900 uppercase tracking-widest">Metric Query Agent Workflow</h4>
        </div>
        <div className="text-[10px] font-bold text-gray-400 bg-white px-2 py-0.5 rounded border border-gray-100 shadow-sm">
          L1 NODE
        </div>
      </div>
      
      <div className="p-4 grid grid-cols-1 gap-2">
        {steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`flex items-start gap-4 p-3 rounded-xl transition-all duration-300 ${
              step.status === 'running' ? 'bg-blue-50/50 border border-blue-100' : 
              step.status === 'completed' ? 'opacity-80' : 'opacity-40'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {getIcon(step.type, step.status)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${step.status === 'running' ? 'text-blue-700' : 'text-gray-900'}`}>
                  {step.label}
                </span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter bg-gray-100 px-1.5 py-0.5 rounded">
                  {step.type}
                </span>
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5 truncate">
                {step.description}
              </p>
            </div>
            {step.status === 'completed' && (
              <div className="text-[9px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                SUCCESS
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                <img src={`https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100`} alt="Avatar" className="w-full h-full object-cover grayscale" />
              </div>
            ))}
          </div>
          <span className="text-[10px] font-medium text-gray-400">Agent Multi-Chain 协作中</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600">
          <Loader2 className="w-3 h-3 animate-spin" />
          正在执行 {steps[currentStepIndex]?.label}...
        </div>
      </div>
    </div>
  );
};
