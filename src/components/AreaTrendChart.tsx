import { ResponsiveLine } from '@nivo/line';
import { motion } from 'framer-motion';

interface AreaTrendChartProps {
  data: { week: string; inOperation: number; planned: number; outOfOp: number; scrapped: number }[];
  delay?: number;
}

export function AreaTrendChart({ data, delay = 0 }: AreaTrendChartProps) {
  const lineData = [
    {
      id: 'In Operation',
      color: '#059669',
      data: data.map(d => ({ x: d.week, y: d.inOperation })),
    },
    {
      id: 'Planned',
      color: '#4f46e5',
      data: data.map(d => ({ x: d.week, y: d.planned })),
    },
    {
      id: 'Out of Op.',
      color: '#e11d48',
      data: data.map(d => ({ x: d.week, y: d.outOfOp })),
    },
    {
      id: 'Scrapped',
      color: '#475569',
      data: data.map(d => ({ x: d.week, y: d.scrapped })),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-8 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-1">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">Asset Status Trend</h3>
          <p className="text-xs text-slate-400">All asset types combined · {data.length <= 14 ? 'daily' : data.length <= 30 ? 'bi-daily' : 'weekly'}</p>
        </div>
      </div>

      <div className="flex-1 min-h-[300px]">
        <ResponsiveLine
          data={lineData}
          colors={['#059669', '#4f46e5', '#e11d48', '#475569']}
          margin={{ top: 20, right: 20, bottom: 40, left: 50 }}
          xScale={{ type: 'point' }}
          yScale={{ type: 'linear', min: 0, max: 'auto', stacked: false }}
          curve="monotoneX"
          enableArea={true}
          areaOpacity={0.12}
          lineWidth={2.5}
          pointSize={0}
          enableGridX={false}
          gridYValues={5}
          axisBottom={{
            tickSize: 0,
            tickPadding: 10,
            tickRotation: -45,
            tickValues: data.filter((_, i) => i % Math.max(1, Math.floor(data.length / 8)) === 0).map(d => d.week),
          }}
          axisLeft={{ tickSize: 0, tickPadding: 10 }}
          enableSlices="x"
          sliceTooltip={({ slice }) => {
            const sorted = [...slice.points].sort((a, b) => Number(b.data.y) - Number(a.data.y));
            return (
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-slate-100 px-4 py-3 text-xs">
                <div className="font-semibold text-slate-700 mb-2 border-b border-slate-100 pb-1.5">
                  {sorted[0].data.xFormatted}
                </div>
                {sorted.map(p => (
                  <div key={p.id} className="flex items-center justify-between gap-4 py-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.seriesColor }} />
                      <span className="text-slate-600">{p.seriesId}</span>
                    </div>
                    <span className="font-bold text-slate-800">{Number(p.data.y).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            );
          }}
          theme={{
            grid: { line: { stroke: '#f1f5f9', strokeWidth: 1 } },
            axis: { ticks: { text: { fill: '#94a3b8', fontSize: 10 } } },
            crosshair: { line: { stroke: '#6366f1', strokeWidth: 1, strokeDasharray: '4 4' } },
          }}
          motionConfig="gentle"
        />
      </div>

      <div className="flex gap-5 mt-2 text-xs text-slate-500 justify-center">
        {[
          { label: 'In Operation', color: '#059669' },
          { label: 'Planned', color: '#4f46e5' },
          { label: 'Out of Op.', color: '#e11d48' },
          { label: 'Scrapped', color: '#475569' },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
