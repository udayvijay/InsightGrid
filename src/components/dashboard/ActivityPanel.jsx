import { Activity, UserPlus, ShieldAlert, DollarSign } from 'lucide-react';

export function ActivityPanel({ isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm animate-pulse h-full">
        <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-1/3 mb-6"></div>
        <div className="space-y-6">
          {[1, 2, 3, 4].map(i => (
             <div key={i} className="flex gap-4">
               <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-700"></div>
               <div className="flex-1 space-y-2">
                 <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4"></div>
                 <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
               </div>
             </div>
          ))}
        </div>
      </div>
    );
  }

  const activities = [
    {
      id: 1,
      type: 'user',
      icon: UserPlus,
      title: 'New User Registered',
      description: 'Sarah Williams created an account',
      time: '10 mins ago',
      color: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
      id: 2,
      type: 'revenue',
      icon: DollarSign,
      title: 'Revenue Spike Detected',
      description: '+$1,200 from recent marketing campaign',
      time: '2 hours ago',
      color: 'text-green-500',
      bg: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      id: 3,
      type: 'security',
      icon: ShieldAlert,
      title: 'Role Updated',
      description: 'Michael Chen promoted to Manager',
      time: '5 hours ago',
      color: 'text-amber-500',
      bg: 'bg-amber-100 dark:bg-amber-900/30'
    },
    {
      id: 4,
      type: 'user',
      icon: UserPlus,
      title: 'New User Registered',
      description: 'Emily Davis created an account',
      time: '1 day ago',
      color: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/30'
    }
  ];

  return (
    <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm h-full flex flex-col">
      <h3 className="text-lg font-semibold text-primary flex items-center gap-2 mb-6">
        <Activity size={20} className="text-purple-500" />
        Recent Activity
      </h3>
      
      <div className="flex-1 relative">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-[var(--border-color)]"></div>
        
        <div className="space-y-6">
          {activities.map(activity => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="relative flex gap-4">
                <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activity.bg} ${activity.color} ring-4 ring-secondary`}>
                  <Icon size={14} />
                </div>
                <div className="pt-1">
                  <p className="text-sm font-medium text-primary">{activity.title}</p>
                  <p className="text-sm text-secondary mt-0.5">{activity.description}</p>
                  <p className="text-xs text-secondary/70 mt-1">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <button className="mt-6 w-full py-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors border border-transparent hover:border-purple-100 dark:hover:border-purple-900">
        View All Activity
      </button>
    </div>
  );
}
