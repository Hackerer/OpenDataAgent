import React from 'react';
import { 
  BarChart3, 
  Search, 
  GitBranch, 
  FilePieChart, 
  Sparkles,
  ChevronRight,
  Database,
  Bell,
  BookOpen
} from 'lucide-react';

interface NewChatLandingProps {
  onSelectAction: (action: string) => void;
}

export const NewChatLanding = ({ onSelectAction }: NewChatLandingProps) => {
  const cards = [
    {
      title: '查指标口径',
      description: '查询 GMV、活跃率等指标的官方定义、计算公式及逻辑。',
      icon: <BookOpen className="w-6 h-6 text-amber-500" />,
      color: 'bg-amber-50',
      action: 'query_caliber'
    },
    {
      title: '查统计指标',
      description: '快速获取 Q4 收入、日活用户等核心业务指标。',
      icon: <BarChart3 className="w-6 h-6 text-blue-500" />,
      color: 'bg-blue-50',
      action: 'query_metrics'
    },
    {
      title: '明细数据探查',
      description: '深入挖掘订单明细、用户行为序列等底层数据。',
      icon: <Search className="w-6 h-6 text-emerald-500" />,
      color: 'bg-emerald-50',
      action: 'explore_details'
    },
    {
      title: '异动归因分析',
      description: '分析转化率波动原因，定位影响业务的核心因子。',
      icon: <GitBranch className="w-6 h-6 text-indigo-500" />,
      color: 'bg-indigo-50',
      action: 'attribution_analysis'
    },
    {
      title: '专题分析报告',
      description: '一键生成包含图表、见解和建议的专业深度报告。',
      icon: <FilePieChart className="w-6 h-6 text-purple-500" />,
      color: 'bg-purple-50',
      action: 'generate_report'
    },
    {
      title: '创建异动监控通知',
      description: '针对核心指标设置实时监控，异常波动时自动推送告警。',
      icon: <Bell className="w-6 h-6 text-rose-500" />,
      color: 'bg-rose-50',
      action: 'create_alert'
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white overflow-y-auto">
      <div className="max-w-4xl w-full space-y-12 py-12">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Supersonic Hybrid Engine
          </div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            您好，Alex。今天想分析什么？
          </h1>
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            我是您的 AI 商业智能助手。我可以帮您快速从海量数据中提取见解，
            无论是简单的指标查询还是复杂的专题研究。
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <button
              key={i}
              onClick={() => onSelectAction(card.title)}
              className="group flex flex-col items-start gap-4 p-5 bg-white border border-gray-200 rounded-2xl hover:border-black hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden h-full"
            >
              <div className={`${card.color} p-3 rounded-xl shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>
              <div className="space-y-1 pr-8">
                <h3 className="font-bold text-gray-900 group-hover:text-black transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {card.description}
                </p>
              </div>
              <ChevronRight className="absolute bottom-5 right-5 w-4 h-4 text-gray-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>

        {/* Footer Hints */}
        <div className="pt-8 border-t border-gray-100">
          <div className="flex flex-col items-center gap-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">常用查询</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                '对比各地区的销售表现',
                '查看上周的退货率明细',
                '为什么本周活跃用户下降了？',
                '生成 2025 年度财务摘要'
              ].map((hint, i) => (
                <button 
                  key={i}
                  onClick={() => onSelectAction(hint)}
                  className="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-medium text-gray-600 transition-colors"
                >
                  {hint}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
