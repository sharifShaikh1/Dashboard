import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';

interface CalendarHeatmapProps {
  data: { value: number; day: string }[];
  from: string;
  to: string;
  delay?: number;
}

const COLORS = ['#f1f5f9', '#e0e7ff', '#c7d2fe', '#a5b4fc', '#818cf8', '#6366f1', '#4f46e5'];

function getColor(value: number, max: number) {
  if (value === 0) return COLORS[0];
  const idx = Math.min(COLORS.length - 1, Math.ceil((value / max) * (COLORS.length - 1)));
  return COLORS[idx];
}

export function CalendarHeatmap({ data, from, to, delay = 0 }: CalendarHeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<{ month: string; day: number; value: number; x: number; y: number } | null>(null);

  // Build a month×day grid from the data
  const { grid, months, maxValue, totalChanges, avgPerDay, peakDay } = useMemo(() => {
    const lookup: Record<string, number> = {};
    let total = 0;
    let peak = { value: 0, day: '' };
    data.forEach(d => {
      lookup[d.day] = d.value;
      total += d.value;
      if (d.value > peak.value) peak = { value: d.value, day: d.day };
    });

    // Determine months in range
    const startDate = new Date(from);
    const endDate = new Date(to);
    const monthList: { key: string; label: string; year: number; month: number }[] = [];
    const cur = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    while (cur <= endDate) {
      monthList.push({
        key: `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}`,
        label: cur.toLocaleDateString('en-US', { month: 'short' }),
        year: cur.getFullYear(),
        month: cur.getMonth(),
      });
      cur.setMonth(cur.getMonth() + 1);
    }

    // Build grid: for each month, get values for days 1-31
    const gridData = monthList.map(m => {
      const daysInMonth = new Date(m.year, m.month + 1, 0).getDate();
      const days: (number | null)[] = [];
      for (let d = 1; d <= 31; d++) {
        if (d > daysInMonth) {
          days.push(null);
        } else {
          const dateKey = `${m.year}-${String(m.month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          days.push(lookup[dateKey] ?? 0);
        }
      }
      return { ...m, days };
    });

    const max = Math.max(...data.map(d => d.value), 1);

    return {
      grid: gridData,
      months: monthList,
      maxValue: max,
      totalChanges: total,
      avgPerDay: data.length ? Math.round(total / data.length) : 0,
      peakDay: peak,
    };
  }, [data, from, to]);

  const fmtDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-12 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">Status Change Activity</h3>
          <p className="text-xs text-slate-400">{fmtDate(from)} — {fmtDate(to)}</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span>Less</span>
          <div className="flex gap-0.5">
            {COLORS.map(c => (
              <span key={c} className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: c }} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Stats strip */}
      <div className="flex gap-6 mb-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Total</span>
          <span className="font-bold text-slate-700">{totalChanges.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">Avg/day</span>
          <span className="font-bold text-slate-700">{avgPerDay}</span>
        </div>
        {peakDay.day && (
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Peak</span>
            <span className="font-bold text-indigo-600">{peakDay.value}</span>
            <span className="text-slate-400">on {fmtDate(peakDay.day)}</span>
          </div>
        )}
      </div>

      {/* Day-Grid Heatmap */}
      <div className="overflow-x-auto relative">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 bg-white z-10 w-16 text-left text-[10px] font-medium text-slate-400 pb-1">Month</th>
              {Array.from({ length: 31 }, (_, i) => (
                <th key={i} className="text-[10px] font-medium text-slate-400 pb-1 text-center min-w-[26px]">
                  {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map(row => (
              <tr key={row.key}>
                <td className="sticky left-0 bg-white z-10 text-[11px] font-medium text-slate-500 pr-2 py-0.5 whitespace-nowrap">
                  {row.label} {String(row.year).slice(2)}
                </td>
                {row.days.map((value, dayIdx) => (
                  <td key={dayIdx} className="p-[1.5px]">
                    {value !== null ? (
                      <div
                        className="w-full aspect-square rounded-[3px] transition-all duration-150 cursor-pointer hover:ring-2 hover:ring-indigo-300 hover:ring-offset-1"
                        style={{ backgroundColor: getColor(value, maxValue) }}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredCell({
                            month: `${row.label} ${row.year}`,
                            day: dayIdx + 1,
                            value,
                            x: rect.left + rect.width / 2,
                            y: rect.top - 8,
                          });
                        }}
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    ) : (
                      <div className="w-full aspect-square" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Tooltip */}
        {hoveredCell && (
          <div
            className="fixed z-50 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-slate-100 px-4 py-3 text-xs pointer-events-none -translate-x-1/2 -translate-y-full"
            style={{ left: hoveredCell.x, top: hoveredCell.y }}
          >
            <div className="font-medium text-slate-600 mb-1">
              {hoveredCell.month}, Day {hoveredCell.day}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded" style={{ backgroundColor: getColor(hoveredCell.value, maxValue) }} />
              <span className="text-lg font-bold text-slate-900">{hoveredCell.value}</span>
              <span className="text-slate-500">status changes</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
