import React, { useState } from 'react';
import { 
  Database, 
  Search, 
  Map, 
  Zap, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  Info,
  Layers,
  Link2,
  FileText
} from 'lucide-react';

interface AgentPlanningProps {
  currentStep: number;
  status: 'planning' | 'confirming' | 'executing' | 'completed';
}

export const AgentPlanningSidebar = ({ currentStep, status }: AgentPlanningProps) => {
  return (
    <div className="w-[280px] h-full flex flex-col bg-gray-50 border-r border-gray-200 overflow-y-auto">
      <div className="p-4 border-b border-gray-100 bg-white">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          任务规划中心
        </h3>
      </div>

      <div className="flex-1 p-4 space-y-6">
        {/* Context Summary */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <FileText className="w-3 h-3" /> 上下文总结
            </span>
          </div>
          <div className="p-3 bg-white border border-gray-200 rounded-xl text-[11px] text-gray-600 leading-relaxed shadow-sm">
            用户请求分析过去14天的车辆运营效率。涉及指标：出车数、上线数、里程及耗时。需要按日聚合。
          </div>
        </div>

        {/* Data Sources */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
            <Link2 className="w-3 h-3" /> 关联数据源
          </span>
          <div className="space-y-2">
            {[
              { name: 'Vehicle_Ops_DB', type: 'PostgreSQL', status: 'connected' },
              { name: 'Semantic_Layer_V3', type: 'Semantic', status: 'active' }
            ].map((source, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-white border border-gray-100 rounded-lg shadow-sm">
                <div className="flex items-center gap-2">
                  <Database className="w-3 h-3 text-blue-500" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-800">{source.name}</span>
                    <span className="text-[8px] text-gray-400">{source.type}</span>
                  </div>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Execution Plan */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
            <Map className="w-3 h-3" /> 执行规划
          </span>
          <div className="relative pl-3 space-y-4">
            <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-gray-200" />
            {[
              { id: 1, label: '意图识别与口径对齐', desc: '调用 Caliber Agent 获取 DWS 表定义' },
              { id: 2, label: '生成多维分析 SQL', desc: '根据 Semantic Layer 生成聚合语句' },
              { id: 3, label: '结果验证与质检', desc: '检查数值合理性及异常值点' },
              { id: 4, label: '图表可视化与总结', desc: '生成 AreaChart 及 AI 深度见解' }
            ].map((step) => {
              const isDone = currentStep >= step.id;
              const isActive = currentStep === step.id - 1 && status === 'executing';
              return (
                <div key={step.id} className="relative flex flex-col gap-1">
                  <div className={`absolute -left-[10px] w-2 h-2 rounded-full border-2 border-white ring-2 ${isDone ? 'bg-green-500 ring-green-100' : isActive ? 'bg-blue-500 ring-blue-100 animate-pulse' : 'bg-gray-200 ring-gray-100'}`} />
                  <span className={`text-[11px] font-bold leading-none ${isDone ? 'text-gray-900' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                  <span className="text-[9px] text-gray-500 line-clamp-1">
                    {step.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer / Timer */}
      <div className="p-4 bg-gray-100 border-t border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500">
          <Clock className="w-3 h-3" />
          <span>耗时：2.4s</span>
        </div>
        <div className="px-2 py-0.5 bg-white border border-gray-200 rounded-md text-[9px] font-bold text-gray-600">
          V2.4.0
        </div>
      </div>
    </div>
  );
};
