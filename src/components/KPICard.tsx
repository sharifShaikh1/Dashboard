import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StatusBadge {
  label: string;
  value: number;
  dotColor: string;
}

interface KPICardProps {
  title: string;
  total: number;
  accentColor: string;
  badges: StatusBadge[];
  delay?: number;
}

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

export function KPICard({ title, total, accentColor, badges, delay = 0 }: KPICardProps) {
  const animatedTotal = useCountUp(total);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="col-span-3 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>
      <div className="text-3xl font-bold text-slate-800 tracking-tight">{animatedTotal.toLocaleString()}</div>
      <div className="w-full h-1 rounded-full bg-slate-100 overflow-hidden mt-1">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: accentColor }}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.2, delay: delay + 0.3 }}
        />
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {badges.map((b) => (
          <span
            key={b.label}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-full px-2.5 py-1"
          >
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: b.dotColor }} />
            {b.value} {b.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
