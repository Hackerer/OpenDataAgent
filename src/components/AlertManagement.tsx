import React from 'react';
import { Bell, ArrowLeft, AlertTriangle, Clock, Target, Settings2, Search, Filter } from 'lucide-react';

interface AlertManagementProps {
  onBack: () => void;
  onOverviewAlert: (id: string) => void;
  onEditConfig: (id: string) => void;
  onCreateAlert: () => void;
}

export const AlertManagement = ({ onBack, onOverviewAlert, onEditConfig, onCreateAlert }: AlertManagementProps) => {
  const MOCK_ALERTS = [
    { id: '1', name: '核心成交金额波动预警', metric: 'GMV', strategy: '智能 AI', status: 'active', lastAlert: '2小时前' },
    { id: '2', name: 'App 首页访问延迟', metric: 'P99 Latency', strategy: '自定义阈值', status: 'active', lastAlert: '昨日' },
    { id: '3', name: '华东区订单转化率', metric: 'CVR', strategy: '智能 AI', status: 'paused', lastAlert: '-' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white h-screen overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-gray-100 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-[1px] bg-gray-200 mx-2" />
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-50 rounded-lg">
              <Bell className="w-5 h-5 text-amber-600" />
            </div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">报警配置和管理平台</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Settings2 className="w-5 h-5" />
          </button>
          <button 
            onClick={onCreateAlert}
            className="px-4 py-2 bg-amber-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-700 transition-all active:scale-95"
          >
            新建报警策略
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Active Alarms Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-red-100 shadow-sm shadow-red-500/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50/50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">正在报警</span>
                </div>
                <div className="text-3xl font-bold text-gray-900">03</div>
                <div className="text-xs text-gray-500 mt-1">需立即处理的致命/严重异常</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="relative">
                <div className="flex items-center gap-2 mb-4 text-amber-600">
                  <Clock className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">待处理</span>
                </div>
                <div className="text-3xl font-bold text-gray-900">12</div>
                <div className="text-xs text-gray-500 mt-1">昨日至今产生的常规监控警告</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="relative">
                <div className="flex items-center gap-2 mb-4 text-green-600">
                  <Target className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">策略健康度</span>
                </div>
                <div className="text-3xl font-bold text-gray-900">94%</div>
                <div className="text-xs text-gray-500 mt-1">策略触发准确率与响应及时性</div>
              </div>
            </div>
          </div>

          {/* Alert Policies Section */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-white">
              <div className="flex items-center gap-4">
                <h3 className="font-bold text-gray-900">报警策略列表</h3>
                <div className="flex items-center bg-gray-50 rounded-lg p-0.5 border border-gray-100">
                   <button className="px-3 py-1 text-[10px] font-bold text-gray-600 bg-white rounded shadow-sm">全部</button>
                   <button className="px-3 py-1 text-[10px] font-bold text-gray-400">核心指标</button>
                   <button className="px-3 py-1 text-[10px] font-bold text-gray-400">异常波动</button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                   <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                   <input type="text" placeholder="搜索策略..." className="pl-8 pr-3 py-1.5 bg-gray-50 border-none rounded-lg text-xs w-40 focus:ring-1 focus:ring-amber-500" />
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">策略名称</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">监控指标</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">检测模型</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">状态</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">最近触发</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_ALERTS.map((alert) => (
                    <tr key={alert.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-gray-900">{alert.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold">{alert.metric}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-gray-600">{alert.strategy}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${alert.status === 'active' ? 'bg-green-500' : 'bg-gray-300'}`} />
                          <span className="text-xs font-medium text-gray-600">{alert.status === 'active' ? '开启中' : '已暂停'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-gray-400">{alert.lastAlert}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => onOverviewAlert(alert.id)}
                            className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 hover:bg-indigo-100 border border-indigo-100 transition-all"
                          >
                            预警概览
                          </button>
                          <button 
                            onClick={() => onEditConfig(alert.id)}
                            className="px-3 py-1.5 bg-gray-50 text-gray-600 text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white border border-gray-100 transition-all"
                          >
                            编辑配置
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
