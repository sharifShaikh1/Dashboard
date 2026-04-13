import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KPICard } from './components/KPICard';
import { StatusDonut } from './components/StatusDonut';
import { PMTrendChart } from './components/PMTrendChart';
import { AreaTrendChart } from './components/AreaTrendChart';
import { RadarChart } from './components/RadarChart';
import { CalendarHeatmap } from './components/CalendarHeatmap';

import { DateRangePicker } from './components/DateRangePicker';
import { SkeletonDashboard } from './components/SkeletonDashboard';
import {
  filterByRange,
  getKPIFromData,
  getDonutData,
  getMonthlyPM,
  getCalendarData,
  getAdaptiveTrend,
  getRadarData,

} from './data/mockData';

const fmt = (d: Date) => d.toISOString().split('T')[0];
const defaultTo = new Date();
const defaultFrom = new Date();
defaultFrom.setDate(defaultTo.getDate() - 90);

export function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({ from: fmt(defaultFrom), to: fmt(defaultTo) });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  // ── All data derived from date range ──
  const filteredData = useMemo(() => filterByRange(dateRange.from, dateRange.to), [dateRange]);
  const kpi = useMemo(() => getKPIFromData(filteredData), [filteredData]);
  const functionalDonut = useMemo(() => getDonutData(kpi, 'functional'), [kpi]);
  const serialDonut = useMemo(() => getDonutData(kpi, 'serial'), [kpi]);
  const monthlyPM = useMemo(() => getMonthlyPM(filteredData), [filteredData]);
  const calendarData = useMemo(() => getCalendarData(filteredData), [filteredData]);
  const weeklyTrend = useMemo(() => getAdaptiveTrend(filteredData), [filteredData]);
  const radarData = useMemo(() => getRadarData(kpi), [kpi]);


  const handleRangeChange = (from: string, to: string) => {
    setDateRange({ from, to });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 min-h-0">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <SkeletonDashboard />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="p-8 flex flex-col gap-6"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">Dashboard Overview</h2>
                <p className="text-xs text-slate-400 mt-0.5">Track statuses across all asset types</p>
              </div>
              <DateRangePicker onRangeChange={handleRangeChange} />
            </div>

            {/* ── Row 1: KPI Cards ── */}
            <div className="grid grid-cols-12 gap-6">
              <KPICard
                title="Functional Objects"
                total={kpi.functionalObjects.total}
                accentColor="#0891b2"
                delay={0}
                badges={[
                  { label: 'In Op', value: kpi.functionalObjects.inOperation, dotColor: '#059669' },
                  { label: 'Planned', value: kpi.functionalObjects.planned, dotColor: '#4f46e5' },
                  { label: 'Out', value: kpi.functionalObjects.out, dotColor: '#e11d48' },
                  { label: 'Scrapped', value: kpi.functionalObjects.scrapped, dotColor: '#475569' },
                ]}
              />
              <KPICard
                title="Serial Objects"
                total={kpi.serialObjects.total}
                accentColor="#6366f1"
                delay={0.05}
                badges={[
                  { label: 'In Op', value: kpi.serialObjects.inOperation, dotColor: '#059669' },
                  { label: 'Planned', value: kpi.serialObjects.planned, dotColor: '#4f46e5' },
                  { label: 'Out', value: kpi.serialObjects.out, dotColor: '#e11d48' },
                  { label: 'Scrapped', value: kpi.serialObjects.scrapped, dotColor: '#475569' },
                ]}
              />
              <KPICard
                title="Tools & Equipment"
                total={kpi.toolsEquipment.total}
                accentColor="#d97706"
                delay={0.1}
                badges={[
                  { label: 'In Op', value: kpi.toolsEquipment.inOperation, dotColor: '#059669' },
                  { label: 'Planned', value: kpi.toolsEquipment.planned, dotColor: '#4f46e5' },
                  { label: 'Out', value: kpi.toolsEquipment.out, dotColor: '#e11d48' },
                  { label: 'Scrapped', value: kpi.toolsEquipment.scrapped, dotColor: '#475569' },
                ]}
              />
              <KPICard
                title="PM Actions"
                total={kpi.pmActions.total}
                accentColor="#059669"
                delay={0.15}
                badges={[
                  { label: 'Active', value: kpi.pmActions.active, dotColor: '#059669' },
                  { label: 'Prelim', value: kpi.pmActions.preliminary, dotColor: '#d97706' },
                  { label: 'Obsolete', value: kpi.pmActions.obsolete, dotColor: '#475569' },
                ]}
              />
            </div>

            {/* ── Row 2: Donuts + PM Trend ── */}
            <div className="grid grid-cols-12 gap-6">
              <StatusDonut title="Functional Objects" data={functionalDonut} delay={0.2} />
              <StatusDonut title="Serial Objects" data={serialDonut} delay={0.25} />
              <PMTrendChart data={monthlyPM} delay={0.3} />
            </div>

            {/* ── Row 3: Area Trend + Radar ── */}
            <div className="grid grid-cols-12 gap-6">
              <AreaTrendChart data={weeklyTrend} delay={0.35} />
              <RadarChart data={radarData} delay={0.4} />
            </div>



            {/* ── Row 5: Calendar Heatmap (full width) ── */}
            <div className="grid grid-cols-12 gap-6">
              <CalendarHeatmap data={calendarData} from={dateRange.from} to={dateRange.to} delay={0.5} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
