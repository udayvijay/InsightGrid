export function InputField({ label, type = 'text', value, onChange, placeholder, disabled = false }) {
  return (
    <div className="group">
      <label className="block text-sm font-medium text-primary mb-1.5 transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400">{label}</label>
      <input 
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-3 py-2 border border-[var(--border-color)] rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 shadow-sm hover:border-purple-300 dark:hover:border-purple-700/50 ${
          disabled 
            ? 'bg-gray-50 text-gray-500 dark:bg-zinc-800/50 dark:text-gray-400 cursor-not-allowed hover:border-[var(--border-color)]' 
            : 'bg-[var(--bg-primary)]'
        }`}
      />
    </div>
  );
}
