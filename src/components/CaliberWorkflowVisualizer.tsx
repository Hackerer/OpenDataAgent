import React from 'react';
import { 
  Search, 
  Split, 
  Database, 
  GitBranch, 
  FileText, 
  Terminal,
  CheckCircle2,
  Circle,
  Loader2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Step {
  id: string;
  name: string;
  icon: any;
  status: 'pending' | 'loading' | 'completed';
  description: string;
}

interface CaliberWorkflowProps {
  currentStep: number;
}

export const CaliberWorkflowVisualizer = ({ currentStep }: CaliberWorkflowProps) => {
  const steps: Step[] = [
    { 
      id: 'identification', 
      name: '指标定位', 
      icon: Search, 
      status: currentStep > 0 ? 'completed' : currentStep === 0 ? 'loading' : 'pending',
      description: '语义层检索: "核心转化率"'
    },
    { 
      id: 'disambiguation', 
      name: '指标消歧', 
      icon: Split, 
      status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'loading' : 'pending',
      description: 'Single Source of Truth 校验'
    },
    { 
      id: 'retrieval', 
      name: '口径检索', 
      icon: Database, 
      status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'loading' : 'pending',
      description: '检索 Semantic Layer 定义'
    },
    { 
      id: 'discovery', 
      name: '关系分析', 
      icon: GitBranch, 
      status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'loading' : 'pending',
      description: '计算公式与指标血缘分析'
    },
    { 
      id: 'generator', 
      name: '口径生成', 
      icon: FileText, 
      status: currentStep > 4 ? 'completed' : currentStep === 4 ? 'loading' : 'pending',
      description: 'LLM 润色业务口径解说'
    },
    { 
      id: 'injection', 
      name: '协议栈注入', 
      icon: Terminal, 
      status: currentStep > 5 ? 'completed' : currentStep === 5 ? 'loading' : 'pending',
      description: '生成 Contextual Schema 片段'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div 
              key={step.id}
              className={`relative p-3 rounded-xl border transition-all duration-300 ${
                step.status === 'completed' 
                  ? 'bg-white border-blue-100 shadow-sm' 
                  : step.status === 'loading'
                  ? 'bg-blue-50/50 border-blue-200 ring-1 ring-blue-100'
                  : 'bg-gray-50/50 border-gray-100 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-1.5 rounded-lg ${
                  step.status === 'completed' ? 'bg-blue-50 text-blue-500' : 
                  step.status === 'loading' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {step.status === 'loading' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${
                  step.status === 'loading' ? 'text-blue-600' : 'text-gray-700'
                }`}>
                  {step.name}
                </span>
              </div>
              <p className="text-[10px] text-gray-400 line-clamp-1">{step.description}</p>
              
              {step.status === 'completed' && (
                <div className="absolute top-2 right-2">
                  <CheckCircle2 className="w-3 h-3 text-blue-500" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Connection lines logic could go here but simple grid is cleaner for small cards */}
    </div>
  );
};
