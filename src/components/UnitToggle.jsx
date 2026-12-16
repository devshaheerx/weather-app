const UNITS = [
  { id: "c", label: "°C", name: "Celsius" },
  { id: "f", label: "°F", name: "Fahrenheit" },
];

export default function UnitToggle({ unit, onChange }) {
  return (
    <div role="group" aria-label="Temperature unit" className="ml-auto flex h-12 items-center rounded-lg p-1 ring-1 ring-inset ring-white/50">
      {UNITS.map((u) => (
        <button
          key={u.id}
          type="button"
          aria-label={u.name}
          aria-pressed={unit === u.id}
          onClick={() => onChange(u.id)}
          className="h-full rounded-md px-3.5 font-bold aria-pressed:bg-white aria-pressed:text-ink"
        >
          {u.label}
        </button>
      ))}
    </div>
  );
}
