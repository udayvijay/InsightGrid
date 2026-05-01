import { useApp } from '../context/AppContext';
import { KpiCard } from '../components/dashboard/KpiCard';
import { InsightsPanel } from '../components/dashboard/InsightsPanel';
import { ActivityPanel } from '../components/dashboard/ActivityPanel';
import { ChartCard } from '../components/ChartCard';
import { SalesLineChart } from '../components/charts/SalesLineChart';
import { RolePieChart } from '../components/charts/RolePieChart';
import { AlertCircle } from 'lucide-react';

export function DashboardPage() {
  const { dashboardData, isLoading } = useApp();

  // Mock sparkline data
  const revenueSparkline = dashboardData?.sales?.map(d => ({ value: d.revenue })) || [];
  const usersSparkline = dashboardData?.growth?.map(d => ({ value: d.users })) || [];
  const conversionsSparkline = [
    { value: 2.1 }, { value: 2.4 }, { value: 2.2 }, { value: 2.8 }, { value: 3.1 }, { value: 2.9 }, { value: 3.4 }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-primary">System Overview</h1>
          <p className="text-secondary mt-1">A quick snapshot of your platform's health.</p>
        </div>
      </div>

      {/* Alerts Section (Example) */}
      {!isLoading && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300">System Update Complete</h4>
            <p className="text-sm text-blue-600 dark:text-blue-400/80 mt-1">
              Version 2.4 has been successfully deployed. Analytics processing speed increased by 15%.
            </p>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          title="Total Revenue" 
          value="$35,000" 
          change="+12.5%" 
          trend="up" 
          insight="Driven by recent holiday campaign." 
          data={revenueSparkline} 
          isLoading={isLoading} 
        />
        <KpiCard 
          title="Active Users" 
          value="1,240" 
          change="+8.2%" 
          trend="up" 
          insight="Consistent week-over-week growth." 
          data={usersSparkline} 
          isLoading={isLoading} 
        />
        <KpiCard 
          title="Avg. Conversions" 
          value="3.4%" 
          change="-1.2%" 
          trend="down" 
          insight="Slight dip on weekends. Monitor closely." 
          data={conversionsSparkline} 
          isLoading={isLoading} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Small Summary Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChartCard title="Revenue Trend" isLoading={isLoading}>
              <SalesLineChart data={dashboardData?.sales} />
            </ChartCard>
            <ChartCard title="User Roles" isLoading={isLoading}>
              <RolePieChart data={dashboardData?.roles} />
            </ChartCard>
          </div>
          
          <ActivityPanel isLoading={isLoading} />
        </div>

        {/* Right Column - Insights & Timeline */}
        <div className="lg:col-span-1 space-y-6">
          <InsightsPanel isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
