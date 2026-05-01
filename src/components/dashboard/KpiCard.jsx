import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function KpiCard({ title, value, change, trend, insight, data, isLoading }) {
  const isPositive = trend === 'up';

  if (isLoading) {
    return (
      <div className="bg-secondary p-5 rounded-xl border border-[var(--border-color)] shadow-sm animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
        <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/2 mb-4"></div>
        <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-full"></div>
      </div>
    );
  }

  return (
    <div className="bg-secondary p-5 rounded-xl border border-[var(--border-color)] shadow-sm card-hover cursor-pointer group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-secondary">{title}</p>
          <h3 className="text-2xl font-bold text-primary mt-1">{value}</h3>
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${
          isPositive 
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </div>
      </div>
      
      {/* Sparkline */}
      <div className="h-12 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={isPositive ? '#22c55e' : '#ef4444'} 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Insight */}
      <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
        <p className="text-xs text-secondary group-hover:text-primary transition-colors">
          <span className="font-medium mr-1">Insight:</span>
          {insight}
        </p>
      </div>
    </div>
  );
}
