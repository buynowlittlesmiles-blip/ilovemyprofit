interface MetricProps {
  label: string;
  value: string;
  sub?: string;
  tone?: 'ink' | 'green' | 'red';
  large?: boolean;
}

const toneClasses = {
  ink: 'text-ink',
  green: 'text-emerald-600 dark:text-emerald-400',
  red: 'text-red-600 dark:text-red-400',
};

export function Metric({ label, value, sub, tone = 'ink', large = false }: MetricProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-medium uppercase tracking-wide text-muted">{label}</span>
      <span
        className={`tnum num-swap font-bold ${toneClasses[tone]} ${
          large ? 'text-3xl sm:text-4xl' : 'text-xl'
        }`}
      >
        {value}
      </span>
      {sub && <span className="text-xs text-muted tnum">{sub}</span>}
    </div>
  );
}
