interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterPillsProps {
  /** Names the group for assistive tech, e.g. "Category". */
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

/**
 * One row of toggle pills, shared by the catalogue and the projects: the
 * chosen one filled in ink, the rest a hairline, each with its count.
 */
export default function FilterPills({ label, options, value, onChange }: FilterPillsProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap items-center gap-2 text-sm">
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <li key={option.value}>
            <button
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={isActive}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border px-4 transition-colors duration-200 ${
                isActive ? "border-ink bg-ink text-paper" : "border-rule text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {option.label}
              {option.count !== undefined && (
                <data value={option.count} className={`num ${isActive ? "text-on-ink-2" : "text-muted"}`}>
                  {option.count}
                </data>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
