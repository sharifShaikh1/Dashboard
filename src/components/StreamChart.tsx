import { ResponsiveStream } from '@nivo/stream';
import { motion } from 'framer-motion';

interface StreamChartProps {
  data: Record<string, number>[];
  delay?: number;
}

export function StreamChart({ data, delay = 0 }: StreamChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-12 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-sm font-semibold text-slate-700">Status Flow</h3>
      <p className="text-xs text-slate-400 mb-1">Proportional status distribution over time</p>

      <div className="flex-1 min-h-[240px]">
        <ResponsiveStream
          data={data}
          keys={['In Operation', 'Planned', 'Out of Op.', 'Scrapped']}
          margin={{ top: 10, right: 10, bottom: 30, left: 40 }}
          axisBottom={{
            tickSize: 0,
            tickPadding: 8,
            tickValues: 5,
          }}
          axisLeft={{
            tickSize: 0,
            tickPadding: 8,
            tickValues: 4,
          }}
          curve="basis"
          offsetType="silhouette"
          colors={['#059669', '#4f46e5', '#e11d48', '#475569']}
          fillOpacity={0.75}
          borderWidth={0}
          enableGridX={false}
          enableGridY={false}
          enableStackTooltip={true}
          stackTooltip={({ slice }) => (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-slate-100 px-4 py-3 text-xs">
              {slice.stack.map(s => (
                <div key={s.layerLabel} className="flex items-center justify-between gap-4 py-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-slate-600">{s.layerLabel}</span>
                  </div>
                  <span className="font-bold text-slate-800">{s.value}</span>
                </div>
              ))}
            </div>
          )}
          theme={{
            axis: { ticks: { text: { fill: '#94a3b8', fontSize: 10 } } },
          }}
        />
      </div>

      <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500 justify-center">
        {[
          { label: 'In Operation', color: '#059669' },
          { label: 'Planned', color: '#4f46e5' },
          { label: 'Out of Op.', color: '#e11d48' },
          { label: 'Scrapped', color: '#475569' },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
