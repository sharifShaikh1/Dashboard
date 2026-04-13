import { ResponsiveBar } from '@nivo/bar';
import { ResponsiveLine } from '@nivo/line';
import { motion } from 'framer-motion';

interface PMTrendChartProps {
  data: { month: string; active: number; preliminary: number; obsolete: number; avgBreakdowns: number }[];
  delay?: number;
}

export function PMTrendChart({ data, delay = 0 }: PMTrendChartProps) {
  const lineData = [
    {
      id: 'Breakdowns',
      color: '#e11d48',
      data: data.map(d => ({ x: d.month, y: d.avgBreakdowns })),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-4 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-sm font-semibold text-slate-700">PM Actions Trend</h3>
      <p className="text-xs text-slate-400 mb-2">Monthly avg · bars = status · line = breakdowns</p>

      <div className="flex-1 min-h-[260px] relative">
        <div className="absolute inset-0">
          <ResponsiveBar
            data={data}
            keys={['active', 'preliminary', 'obsolete']}
            indexBy="month"
            margin={{ top: 10, right: 10, bottom: 30, left: 40 }}
            padding={0.35}
            groupMode="stacked"
            colors={['#059669', '#d97706', '#475569']}
            borderRadius={3}
            enableLabel={false}
            axisBottom={{ tickSize: 0, tickPadding: 8 }}
            axisLeft={{ tickSize: 0, tickPadding: 8 }}
            gridYValues={5}
            theme={{
              grid: { line: { stroke: '#f1f5f9', strokeWidth: 1 } },
              axis: { ticks: { text: { fill: '#94a3b8', fontSize: 10 } } },
            }}
            tooltip={({ id, value, color, indexValue }) => (
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-slate-100 px-3 py-2 text-xs">
                <div className="text-slate-500 mb-1">{indexValue}</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="capitalize text-slate-700">{id}</span>
                  <span className="font-bold text-slate-900 ml-auto">{value}</span>
                </div>
              </div>
            )}
            motionConfig="gentle"
          />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <ResponsiveLine
            data={lineData}
            margin={{ top: 10, right: 10, bottom: 30, left: 40 }}
            xScale={{ type: 'point' }}
            yScale={{ type: 'linear', min: 0, max: 'auto' }}
            colors={['#e11d48']}
            lineWidth={3}
            pointSize={8}
            pointColor="#ffffff"
            pointBorderWidth={3}
            pointBorderColor="#e11d48"
            enableGridX={false}
            enableGridY={false}
            enableArea={true}
            areaOpacity={0.06}
            axisBottom={null}
            axisLeft={null}
            motionConfig="gentle"
            isInteractive={false}
          />
        </div>
      </div>

      <div className="flex gap-3 mt-2 text-xs text-slate-500 justify-center">
        <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> Active</div>
        <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#d97706]" /> Preliminary</div>
        <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#475569]" /> Obsolete</div>
        <div className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#e11d48] rounded" /> Breakdowns</div>
      </div>
    </motion.div>
  );
}
