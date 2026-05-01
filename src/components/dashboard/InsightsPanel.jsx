import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

export function InsightsPanel({ isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm animate-pulse h-full">
        <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-1/3 mb-6"></div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
             <div key={i} className="h-16 bg-gray-200 dark:bg-slate-700 rounded w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  const insights = [
    {
      id: 1,
      type: 'positive',
      icon: TrendingUp,
      title: 'Strong User Growth',
      message: 'User registrations are up 22% this week compared to last week.'
    },
    {
      id: 2,
      type: 'warning',
      icon: AlertCircle,
      title: 'Weekend Drop-off',
      message: 'Conversion rates typically drop by 15% on Saturdays. Consider targeted weekend promotions.'
    },
    {
      id: 3,
      type: 'info',
      icon: Lightbulb,
      title: 'Feature Adoption',
      message: 'The new Analytics dashboard has been viewed by 45% of active managers.'
    }
  ];

  return (
    <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm h-full flex flex-col">
      <h3 className="text-lg font-semibold text-primary flex items-center gap-2 mb-4">
        <Lightbulb size={20} className="text-amber-500" />
        AI Insights
      </h3>
      
      <div className="flex-1 space-y-4">
        {insights.map(insight => {
          const Icon = insight.icon;
          const bgClass = insight.type === 'positive' ? 'bg-green-50 dark:bg-green-900/10' : 
                          insight.type === 'warning' ? 'bg-amber-50 dark:bg-amber-900/10' : 
                          'bg-blue-50 dark:bg-blue-900/10';
          const iconColor = insight.type === 'positive' ? 'text-green-600 dark:text-green-400' : 
                            insight.type === 'warning' ? 'text-amber-600 dark:text-amber-400' : 
                            'text-blue-600 dark:text-blue-400';
                            
          return (
            <div key={insight.id} className={`p-4 rounded-lg ${bgClass} border border-[var(--border-color)]/50`}>
              <div className="flex gap-3">
                <div className={`mt-0.5 ${iconColor}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className={`text-sm font-semibold ${iconColor}`}>{insight.title}</h4>
                  <p className="text-sm text-secondary mt-1 leading-relaxed">{insight.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
