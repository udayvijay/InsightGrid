export function SettingsCard({ title, description, children }) {
  return (
    <div className="bg-secondary border border-[var(--border-color)] rounded-xl overflow-hidden shadow-sm card-hover">
      <div className="p-6 border-b border-[var(--border-color)]">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
        {description && <p className="text-sm text-secondary mt-1">{description}</p>}
      </div>
      <div className="p-6 space-y-6">
        {children}
      </div>
    </div>
  );
}
