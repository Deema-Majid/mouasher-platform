export default function ChoiceChips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const val = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        return (
          <button
            type="button"
            key={val}
            onClick={() => onChange(val)}
            className={`min-w-14 rounded-2xl px-5 py-3 text-base font-bold transition-all duration-300 ${
              value === val ? 'scale-105 bg-ink text-white shadow-lg' : 'bg-cream text-ink hover:bg-secondary'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}