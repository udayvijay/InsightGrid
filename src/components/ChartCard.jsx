export function ChartCard({ title, isLoading, children }) {
  return (
    <div className="bg-secondary p-6 rounded-xl border border-[var(--border-color)] shadow-sm card-hover">
      <h3 className="text-lg font-semibold text-primary mb-6">{title}</h3>
      <div className="w-full h-[300px]">
        {isLoading ? (
          <div className="w-full h-full animate-pulse bg-gray-200 dark:bg-slate-700 rounded-lg"></div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
