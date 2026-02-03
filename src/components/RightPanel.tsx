import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  FileCode, 
  FileSpreadsheet, 
  ChevronRight, 
  Database, 
  Server,
  Activity,
  Layout,
  ExternalLink
} from 'lucide-react';

interface RightPanelProps {
  isNewChat: boolean;
  currentStep?: number;
  status?: 'planning' | 'confirming' | 'executing' | 'completed';
}

export const RightPanel = ({ isNewChat, currentStep = 4, status = 'executing' }: RightPanelProps) => {
  if (isNewChat) {
    return (
      <div className="w-[320px] h-full flex flex-col bg-white border-l border-gray-100 p-6">
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-30">
          <Layout className="w-10 h-10 text-gray-400" />
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">任务规划中心</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[320px] h-full flex flex-col bg-[#FAFAFA] border-l border-gray-100 overflow-hidden font-sans">
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10 custom-scrollbar">
        
        {/* 执行进度 SECTION */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">执行进度</h3>
            <span className="text-[10px] font-bold text-gray-300">L1 - L3</span>
          </div>
          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-gray-900 leading-tight">用户意图识别</span>
                <span className="text-[10px] text-gray-400 mt-1">已识别核心指标：按部门收入</span>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-gray-900 leading-tight">SQL 架构映射</span>
                <span className="text-[10px] text-gray-400 mt-1">已匹配语义模型：Finance_V2, Sales_Core</span>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex items-start gap-3">
              <div className="relative mt-0.5">
                <Circle className="w-4 h-4 text-gray-200 shrink-0" />
                <div className="absolute inset-0 m-auto w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-gray-900 leading-tight">数据聚合处理</span>
                <span className="text-[10px] text-gray-400 mt-1">正在 BigQuery 执行复杂关联查询...</span>
              </div>
            </div>
          </div>
        </section>

        {/* 相关产物 SECTION */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">相关产物</h3>
            <button className="text-[10px] font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest">查看全部</button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 transition-all group cursor-pointer shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <FileCode className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[11px] font-bold text-gray-900 truncate">query_revenue_q4.sql</span>
                  <span className="text-[9px] text-gray-400 uppercase tracking-tighter">2.4 KB • 2分钟前修改</span>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-900" />
            </div>
            <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 transition-all group cursor-pointer shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-green-50 transition-colors">
                  <FileSpreadsheet className="w-4 h-4 text-gray-400 group-hover:text-green-500" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[11px] font-bold text-gray-900 truncate">revenue_by_dept.csv</span>
                  <span className="text-[9px] text-gray-400 uppercase tracking-tighter">142 行 • 5分钟前修改</span>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-900" />
            </div>
          </div>
        </section>

        {/* 上下文 SECTION */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">上下文</h3>
            <div className="w-4 h-4 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
            </div>
          </div>
          <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[11px] font-bold text-gray-900">财务视图_V3</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
              当前会话使用生产语义层，具有销售和分类账架构的只读权限。
            </p>
          </div>
        </section>

        {/* 连接器 SECTION */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">连接器</h3>
          <div className="space-y-3 px-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Server className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-[11px] font-bold text-gray-700">BigQuery 生产环境</span>
              </div>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 opacity-40">
                <Server className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-[11px] font-bold text-gray-700">本地 PostgreSQL</span>
              </div>
              <div className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
            </div>
          </div>
        </section>
      </div>

      {/* 底部状态栏 */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="bg-[#F8F9FA] rounded-full px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">系统状态：在线</span>
          </div>
          <div className="h-3 w-[1px] bg-gray-200" />
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-gray-400" />
            <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">延迟：42ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};
