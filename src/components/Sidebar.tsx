import React, { useState } from 'react';
import { 
  MessageSquare, 
  Layers, 
  Plus, 
  Search, 
  History, 
  Settings, 
  Bell,
  MoreVertical,
  ChevronDown
} from 'lucide-react';

interface SidebarProps {
  mode: 'chat' | 'cowork';
  setMode: (mode: 'chat' | 'cowork') => void;
  onNewChat: () => void;
  onSelectRecent: (id: string) => void;
  onNavigateMetrics: () => void;
  onNavigateAlerts: () => void;
}

export const Sidebar = ({ 
  mode, 
  setMode, 
  onNewChat, 
  onSelectRecent,
  onNavigateMetrics,
  onNavigateAlerts 
}: SidebarProps) => {
  const recentItems = [
    '查指标口径会话demo',
    '查统计指标会话demo',
    '明细数据探查会话demo',
    '异动归因分析会话demo',
    '专题分析报告会话demo',
    '创建异动监控通知会话demo'
  ];

  return (
    <div className="w-[280px] h-full flex flex-col bg-[#fcfcfd] border-r border-gray-200">
      {/* Switcher: Segmented Control Style */}
      <div className="p-4">
        <div className="bg-gray-100 p-1 rounded-xl flex items-center">
          <button 
            onClick={() => setMode('chat')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'chat' 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            对话
          </button>
          <button 
            onClick={() => setMode('cowork')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'cowork' 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            协作
          </button>
        </div>
      </div>

      {/* New Task Button */}
      <div className="px-4 mb-4">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-dashed border-gray-300"
        >
          <Plus className="w-4 h-4" />
          新建 {mode === 'chat' ? '对话' : '任务'}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">最近</div>
        {recentItems.map((item, i) => (
          <button 
            key={i} 
            onClick={() => onSelectRecent(item)}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg group text-left transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-gray-400 group-hover:text-gray-600 shrink-0" />
            <span className="truncate">{item}</span>
          </button>
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-100 flex items-center justify-between group/footer">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent group-hover/footer:ring-gray-100 transition-all">
             <img src="https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbiUyMGF2YXRhcnxlbnwxfHx8fDE3Njk2MjA0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080" className="w-full h-full object-cover" alt="User" />
          </div>
          <div className="flex flex-col max-w-[80px]">
            <span className="text-xs font-semibold text-gray-900 truncate">Alex Finn</span>
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">Pro Member</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={onNavigateAlerts}
            className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
            title="报警配置"
          >
            <Bell className="w-4 h-4" />
          </button>
          <button 
            onClick={onNavigateMetrics}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
            title="指标管理"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
