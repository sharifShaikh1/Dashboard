import { ResponsiveRadar } from '@nivo/radar';
import { motion } from 'framer-motion';

interface RadarChartProps {
  data: { metric: string; functional: number; serial: number; tools: number }[];
  delay?: number;
}

export function RadarChart({ data, delay = 0 }: RadarChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-4 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-sm font-semibold text-slate-700">Asset Health Metrics</h3>
      <p className="text-xs text-slate-400 mb-1">Comparison across object types</p>

      <div className="flex-1 min-h-[300px]">
        <ResponsiveRadar
          data={data}
          keys={['functional', 'serial', 'tools']}
          indexBy="metric"
          maxValue={100}
          margin={{ top: 40, right: 60, bottom: 40, left: 60 }}
          borderColor={{ from: 'color' }}
          gridLevels={5}
          gridShape="circular"
          gridLabelOffset={15}
          dotSize={6}
          dotColor={{ theme: 'background' }}
          dotBorderWidth={2}
          dotBorderColor={{ from: 'color' }}
          colors={['#0891b2', '#6366f1', '#d97706']}
          fillOpacity={0.15}
          blendMode="multiply"
          motionConfig="wobbly"
          sliceTooltip={({ index, data: sliceData }) => (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-slate-100 px-4 py-3 text-xs">
              <div className="font-semibold text-slate-700 mb-2">{index}</div>
              {sliceData.map(d => (
                <div key={d.id} className="flex items-center justify-between gap-4 py-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-slate-600 capitalize">{String(d.id)}</span>
                  </div>
                  <span className="font-bold text-slate-800">{String(d.value)}%</span>
                </div>
              ))}
            </div>
          )}
          theme={{
            grid: { line: { stroke: '#e2e8f0', strokeWidth: 1 } },
            axis: { ticks: { text: { fill: '#64748b', fontSize: 11, fontWeight: 500 } } },
          }}
        />
      </div>

      <div className="flex gap-4 text-xs text-slate-500 justify-center mt-1">
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0891b2]" /> Functional</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#6366f1]" /> Serial</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#d97706]" /> Tools</div>
      </div>
    </motion.div>
  );
}
