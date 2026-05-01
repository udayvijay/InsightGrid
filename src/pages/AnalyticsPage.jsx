import { useApp } from '../context/AppContext';
import { ChartCard } from '../components/ChartCard';
import { SalesLineChart } from '../components/charts/SalesLineChart';
import { GrowthBarChart } from '../components/charts/GrowthBarChart';
import { RolePieChart } from '../components/charts/RolePieChart';

export function AnalyticsPage() {
  const { dashboardData, isLoading } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-primary">Analytics Dashboard</h1>
          <p className="text-secondary mt-1">Track your growth, sales, and user metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Monthly Revenue Overview" isLoading={isLoading}>
          <SalesLineChart data={dashboardData?.sales} />
        </ChartCard>
        
        <ChartCard title="User Growth Trend" isLoading={isLoading}>
          <GrowthBarChart data={dashboardData?.growth} />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ChartCard title="Role Distribution" isLoading={isLoading}>
            <RolePieChart data={dashboardData?.roles} />
          </ChartCard>
        </div>
        
        <div className="lg:col-span-2">
           <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm h-full">
            <h3 className="text-lg font-semibold text-primary mb-6">Key Performance Metrics</h3>
            {isLoading ? (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="h-24 bg-gray-200 dark:bg-slate-700 animate-pulse rounded-lg"></div>
                 ))}
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MetricCard title="Total Visits" value={dashboardData?.metrics?.totalVisits} trend={dashboardData?.metrics?.visitsTrend} />
                <MetricCard title="Avg. Conversions" value={dashboardData?.metrics?.conversions} trend={dashboardData?.metrics?.conversionsTrend} />
                <MetricCard title="Active Users" value={dashboardData?.metrics?.activeUsers} trend={dashboardData?.metrics?.activeUsersTrend} />
              </div>
            )}
           </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, trend }) {
  const isPositive = trend?.startsWith('+');
  return (
    <div className="p-4 border border-[var(--border-color)] rounded-lg bg-[var(--bg-primary)]">
      <p className="text-sm text-secondary font-medium">{title}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-2xl font-bold text-primary">{value}</p>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isPositive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}
