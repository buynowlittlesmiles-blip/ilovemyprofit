interface StackedBarProps {
  segments: { label: string; value: number; color: string }[];
}

export function StackedBar({ segments }: StackedBarProps) {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  if (total <= 0) {
    return <div className="h-3 w-full rounded-full bg-line" aria-hidden="true" />;
  }
  return (
    <div className="flex h-3 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
      {segments
        .filter((s) => s.value > 0)
        .map((s, i) => (
          <div
            key={i}
            className="h-full transition-all duration-700 ease-out"
            style={{ width: `${(s.value / total) * 100}%`, backgroundColor: s.color }}
            title={s.label}
          />
        ))}
    </div>
  );
}
