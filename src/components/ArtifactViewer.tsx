import React from 'react';
import { X, Copy, Download, Share2, Terminal, Database, FileCode } from 'lucide-react';

interface ArtifactViewerProps {
  type: string;
  onClose: () => void;
}

export const ArtifactViewer = ({ type, onClose }: ArtifactViewerProps) => {
  const isSql = type === 'sql';

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in fade-in zoom-in duration-200">
      {/* Viewer Header */}
      <header className="px-8 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isSql ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
              {isSql ? <Terminal className="w-5 h-5" /> : <Database className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">
                {isSql ? 'query_revenue_q4.sql' : 'revenue_by_dept.csv'}
              </h2>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">
                制品 • 5分钟前生成
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
             <Copy className="w-3.5 h-3.5" />
             复制
           </button>
           <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-black text-white hover:bg-gray-800 rounded-lg shadow-sm">
             <Download className="w-3.5 h-3.5" />
             下载
           </button>
        </div>
      </header>

      {/* Viewer Content */}
      <div className="flex-1 overflow-auto bg-gray-50 p-8">
        <div className="max-w-5xl mx-auto">
          {isSql ? (
            <div className="bg-[#1e1e1e] rounded-2xl p-8 shadow-2xl overflow-hidden relative">
              <div className="absolute top-4 right-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                SQL • PostgreSQL
              </div>
              <pre className="text-sm font-mono text-gray-300 leading-relaxed overflow-x-auto">
                {`-- 季度收入分析
-- 日期: 2026-01-29
-- 作者: Supersonic Agent

SELECT 
    d.dept_name AS department,
    SUM(s.total_revenue) AS actual_revenue,
    SUM(s.target_revenue) AS target_revenue,
    (SUM(s.total_revenue) - SUM(s.target_revenue)) / SUM(s.target_revenue) * 100 AS variance_pct
FROM 
    fact_sales s
JOIN 
    dim_department d ON s.dept_id = d.dept_id
WHERE 
    s.fiscal_quarter = 'Q4'
    AND s.fiscal_year = 2025
GROUP BY 
    1
ORDER BY 
    2 DESC;`}
              </pre>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
               <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                 <h3 className="text-sm font-bold text-gray-900">预览：142 行</h3>
                 <div className="flex gap-4 text-xs font-medium text-gray-500">
                    <span>列数：8</span>
                    <span>大小：142 KB</span>
                 </div>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-gray-50 border-b border-gray-100">
                       {['dept_id', 'dept_name', '实际值', '目标值', '差异', '人数', '位置', '负责人'].map((h) => (
                         <th key={h} className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{h}</th>
                       ))}
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                     {[1,2,3,4,5,6,7,8].map((i) => (
                       <tr key={i} className="text-xs text-gray-600 hover:bg-gray-50 transition-colors">
                         <td className="px-6 py-4 font-mono">D_00{i}</td>
                         <td className="px-6 py-4 font-semibold text-gray-900">部门_{i}</td>
                         <td className="px-6 py-4">$45,000</td>
                         <td className="px-6 py-4">$40,000</td>
                         <td className="px-6 py-4 text-green-600 font-bold">+12.5%</td>
                         <td className="px-6 py-4">24</td>
                         <td className="px-6 py-4">北京</td>
                         <td className="px-6 py-4">负责人_{i}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
               <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-center">
                 <button className="text-xs font-bold text-gray-400 hover:text-gray-900">加载更多行...</button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
