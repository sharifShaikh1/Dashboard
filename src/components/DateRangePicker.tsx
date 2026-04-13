import { useState } from 'react';

interface DateRangePickerProps {
  onRangeChange: (from: string, to: string) => void;
}

export function DateRangePicker({ onRangeChange }: DateRangePickerProps) {
  const today = new Date();
  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(today.getDate() - 30);

  const fmt = (d: Date) => d.toISOString().split('T')[0];

  const [from, setFrom] = useState(fmt(thirtyDaysAgo));
  const [to, setTo] = useState(fmt(today));

  const presets = [
    { label: '7D', days: 7 },
    { label: '30D', days: 30 },
    { label: '90D', days: 90 },
    { label: '6M', days: 180 },
  ];

  const applyPreset = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    setFrom(fmt(start));
    setTo(fmt(end));
    onRangeChange(fmt(start), fmt(end));
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Preset buttons */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => applyPreset(p.days)}
            className="px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 text-slate-600 hover:bg-white hover:shadow-sm hover:text-slate-800 cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Date inputs */}
      <div className="flex items-center gap-2 text-sm">
        <input
          type="date"
          value={from}
          onChange={(e) => {
            setFrom(e.target.value);
            onRangeChange(e.target.value, to);
          }}
          className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 transition"
        />
        <span className="text-slate-400 text-xs">→</span>
        <input
          type="date"
          value={to}
          onChange={(e) => {
            setTo(e.target.value);
            onRangeChange(from, e.target.value);
          }}
          className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 transition"
        />
      </div>
    </div>
  );
}
