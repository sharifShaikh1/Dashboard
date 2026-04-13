import { ResponsivePie } from '@nivo/pie';
import { motion } from 'framer-motion';
import type { StatusCount } from '../data/mockData';

interface StatusDonutProps {
  title: string;
  data: StatusCount[];
  delay?: number;
}

function CustomTooltip({ datum }: { datum: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 pointer-events-none"
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: datum.color }} />
        <span className="text-sm font-semibold text-slate-800">{datum.label}</span>
      </div>
      <div className="text-2xl font-bold text-slate-900">{datum.value.toLocaleString()}</div>
      <div className="text-xs text-slate-400 mt-0.5">
        {((datum.value / datum.arc.data.total) * 100 || (datum.value / 1) * 100).toFixed(1)}% of total
      </div>
    </motion.div>
  );
}

export function StatusDonut({ title, data, delay = 0 }: StatusDonutProps) {
  const total = data.reduce((acc, d) => acc + d.value, 0);

  // Attach total to each datum for tooltip percentage calculation
  const chartData = data.map(d => ({
    id: d.label,
    label: d.label,
    value: d.value,
    color: d.color,
    total,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-4 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm"
    >
      <h3 className="text-sm font-medium text-slate-500 mb-1">{title}</h3>
      <div className="flex-1 min-h-[260px] relative">
        <ResponsivePie
          data={chartData}
          colors={{ datum: 'data.color' }}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          innerRadius={0.65}
          padAngle={1.5}
          cornerRadius={4}
          activeOuterRadiusOffset={10}
          activeInnerRadiusOffset={4}
          borderWidth={0}
          enableArcLinkLabels={false}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor="#ffffff"
          motionConfig="wobbly"
          transitionMode="startAngle"
          tooltip={({ datum }) => {
            const pct = ((datum.value / total) * 100).toFixed(1);
            return (
              <div className="bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 pointer-events-none">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: datum.color }} />
                  <span className="text-sm font-semibold text-slate-800">{datum.label}</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">{datum.value.toLocaleString()}</div>
                <div className="text-xs text-slate-400 mt-0.5">{pct}% of total</div>
              </div>
            );
          }}
        />
        {/* Center total */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-bold text-slate-800">{total}</div>
            <div className="text-xs text-slate-400">Total</div>
          </div>
        </div>
      </div>
      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {data.map(d => (
          <div key={d.id} className="flex items-center gap-2 text-xs text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
            <span className="truncate">{d.label}</span>
            <span className="ml-auto font-semibold text-slate-700">{d.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
