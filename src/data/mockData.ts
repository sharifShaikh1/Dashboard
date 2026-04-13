/* ── Mock Data for Asset Dashboard ── */

export interface StatusCount {
    label: string;
    id: string;
    value: number;
    color: string;
}

export interface DailyDataPoint {
    date: string; // YYYY-MM-DD
    functionalInOp: number;
    functionalPlanned: number;
    functionalOut: number;
    functionalScrapped: number;
    serialInOp: number;
    serialPlanned: number;
    serialOut: number;
    serialScrapped: number;
    toolsInOp: number;
    toolsPlanned: number;
    toolsOut: number;
    toolsScrapped: number;
    pmActive: number;
    pmPreliminary: number;
    pmObsolete: number;
    statusChanges: number;
}

// ── Generate 365 days of daily data ──
function generateDailyData(): DailyDataPoint[] {
    const data: DailyDataPoint[] = [];
    const startDate = new Date('2025-04-14');

    for (let i = 0; i < 365; i++) {
        const d = new Date(startDate);
        d.setDate(d.getDate() + i);
        const dateStr = d.toISOString().split('T')[0];

        // Slowly trending values with noise
        const progress = i / 365;
        const noise = () => Math.floor(Math.random() * 8) - 4;
        const wave = Math.sin(i / 30) * 5;

        data.push({
            date: dateStr,
            functionalInOp: Math.max(0, 240 + Math.floor(progress * 30) + noise() + Math.floor(wave)),
            functionalPlanned: Math.max(0, 35 - Math.floor(progress * 8) + noise()),
            functionalOut: Math.max(0, 20 + noise()),
            functionalScrapped: Math.max(0, 5 + Math.floor(progress * 4) + Math.floor(noise() / 2)),
            serialInOp: Math.max(0, 800 + Math.floor(progress * 60) + noise() * 3),
            serialPlanned: Math.max(0, 130 - Math.floor(progress * 15) + noise()),
            serialOut: Math.max(0, 50 + noise() * 2),
            serialScrapped: Math.max(0, 12 + Math.floor(progress * 5) + noise()),
            toolsInOp: Math.max(0, 145 + Math.floor(progress * 10) + noise()),
            toolsPlanned: Math.max(0, 16 - Math.floor(progress * 3) + Math.floor(noise() / 2)),
            toolsOut: Math.max(0, 14 + noise()),
            toolsScrapped: Math.max(0, 6 + Math.floor(progress * 2) + Math.floor(noise() / 2)),
            pmActive: Math.max(0, 55 + Math.floor(progress * 12) + noise()),
            pmPreliminary: Math.max(0, 28 - Math.floor(progress * 5) + noise()),
            pmObsolete: Math.max(0, 8 + Math.floor(progress * 5) + Math.floor(noise() / 2)),
            statusChanges: Math.max(0, Math.floor(Math.random() * 18) + 2),
        });
    }
    return data;
}

export const allDailyData = generateDailyData();

// ── Helper: Filter data by date range ──
export function filterByRange(from: string, to: string): DailyDataPoint[] {
    return allDailyData.filter(d => d.date >= from && d.date <= to);
}

// ── Helper: Get latest snapshot KPI totals ──
export function getKPIFromData(data: DailyDataPoint[]) {
    const last = data[data.length - 1] || allDailyData[allDailyData.length - 1];
    return {
        functionalObjects: {
            total: last.functionalInOp + last.functionalPlanned + last.functionalOut + last.functionalScrapped,
            inOperation: last.functionalInOp,
            planned: last.functionalPlanned,
            out: last.functionalOut,
            scrapped: last.functionalScrapped,
        },
        serialObjects: {
            total: last.serialInOp + last.serialPlanned + last.serialOut + last.serialScrapped,
            inOperation: last.serialInOp,
            planned: last.serialPlanned,
            out: last.serialOut,
            scrapped: last.serialScrapped,
        },
        toolsEquipment: {
            total: last.toolsInOp + last.toolsPlanned + last.toolsOut + last.toolsScrapped,
            inOperation: last.toolsInOp,
            planned: last.toolsPlanned,
            out: last.toolsOut,
            scrapped: last.toolsScrapped,
        },
        pmActions: {
            total: last.pmActive + last.pmPreliminary + last.pmObsolete,
            active: last.pmActive,
            preliminary: last.pmPreliminary,
            obsolete: last.pmObsolete,
        },
    };
}

// ── Helper: Donut data from KPI ──
export function getDonutData(kpi: ReturnType<typeof getKPIFromData>, type: 'functional' | 'serial'): StatusCount[] {
    const obj = type === 'functional' ? kpi.functionalObjects : kpi.serialObjects;
    return [
        { label: 'In Operation', id: 'operation', value: obj.inOperation, color: '#059669' },
        { label: 'Planned', id: 'planned', value: obj.planned, color: '#4f46e5' },
        { label: 'Out of Op.', id: 'out', value: obj.out, color: '#e11d48' },
        { label: 'Scrapped', id: 'scrapped', value: obj.scrapped, color: '#475569' },
    ];
}

// ── Helper: Monthly aggregation for bar/line ──
export function getMonthlyPM(data: DailyDataPoint[]) {
    const byMonth: Record<string, { active: number; preliminary: number; obsolete: number; count: number }> = {};
    data.forEach(d => {
        const key = d.date.substring(0, 7); // YYYY-MM
        if (!byMonth[key]) byMonth[key] = { active: 0, preliminary: 0, obsolete: 0, count: 0 };
        byMonth[key].active += d.pmActive;
        byMonth[key].preliminary += d.pmPreliminary;
        byMonth[key].obsolete += d.pmObsolete;
        byMonth[key].count++;
    });

    return Object.entries(byMonth).map(([key, v]) => {
        const [y, m] = key.split('-');
        const monthName = new Date(Number(y), Number(m) - 1).toLocaleDateString('en-US', { month: 'short' });
        return {
            month: `${monthName} ${y.slice(2)}`,
            active: Math.round(v.active / v.count),
            preliminary: Math.round(v.preliminary / v.count),
            obsolete: Math.round(v.obsolete / v.count),
            avgBreakdowns: Math.round((v.active + v.preliminary) * 0.12),
        };
    });
}

// ── Helper: Calendar heatmap data ──
export function getCalendarData(data: DailyDataPoint[]) {
    return data.map(d => ({
        value: d.statusChanges,
        day: d.date,
    }));
}

// ── Helper: Adaptive trend for area chart ──
// Auto-picks granularity: daily (≤14d), every-other-day (≤60d), weekly (>60d)
export function getAdaptiveTrend(data: DailyDataPoint[]) {
    const len = data.length;
    const step = len <= 14 ? 1 : len <= 60 ? 2 : 7;
    const fmt = len <= 30
        ? { month: 'short' as const, day: 'numeric' as const }
        : { month: 'short' as const, day: 'numeric' as const };

    const result: { week: string; inOperation: number; planned: number; outOfOp: number; scrapped: number }[] = [];
    for (let i = 0; i < len; i += step) {
        const chunk = data.slice(i, i + step);
        const last = chunk[chunk.length - 1];
        result.push({
            week: new Date(last.date).toLocaleDateString('en-US', fmt),
            inOperation: last.functionalInOp + last.serialInOp + last.toolsInOp,
            planned: last.functionalPlanned + last.serialPlanned + last.toolsPlanned,
            outOfOp: last.functionalOut + last.serialOut + last.toolsOut,
            scrapped: last.functionalScrapped + last.serialScrapped + last.toolsScrapped,
        });
    }
    return result;
}

// ── Helper: Radar data ──
export function getRadarData(kpi: ReturnType<typeof getKPIFromData>) {
    const fRate = Math.round((kpi.functionalObjects.inOperation / kpi.functionalObjects.total) * 100);
    const sRate = Math.round((kpi.serialObjects.inOperation / kpi.serialObjects.total) * 100);
    const tRate = Math.round((kpi.toolsEquipment.inOperation / kpi.toolsEquipment.total) * 100);
    const pmRate = Math.round((kpi.pmActions.active / kpi.pmActions.total) * 100);

    return [
        { metric: 'Uptime', functional: fRate, serial: sRate, tools: tRate },
        { metric: 'PM Coverage', functional: Math.min(100, pmRate + 8), serial: Math.min(100, pmRate), tools: Math.min(100, pmRate - 5) },
        { metric: 'Utilization', functional: Math.min(100, fRate + 3), serial: Math.min(100, sRate - 2), tools: Math.min(100, tRate + 5) },
        { metric: 'Reliability', functional: Math.max(0, 100 - Math.round((kpi.functionalObjects.out / kpi.functionalObjects.total) * 100 * 4)), serial: Math.max(0, 100 - Math.round((kpi.serialObjects.out / kpi.serialObjects.total) * 100 * 4)), tools: Math.max(0, 100 - Math.round((kpi.toolsEquipment.out / kpi.toolsEquipment.total) * 100 * 4)) },
        { metric: 'Availability', functional: Math.min(100, fRate + 2), serial: Math.min(100, sRate + 1), tools: Math.min(100, tRate - 1) },
    ];
}

// ── Helper: Stream data for status flow ──
export function getStreamData(data: DailyDataPoint[]) {
    // Aggregate by week
    const result: Record<string, number>[] = [];
    for (let i = 0; i < data.length; i += 7) {
        const chunk = data.slice(i, i + 7);
        const avg = (fn: (d: DailyDataPoint) => number) => Math.round(chunk.reduce((a, d) => a + fn(d), 0) / chunk.length);
        result.push({
            'In Operation': avg(d => d.functionalInOp + d.serialInOp + d.toolsInOp),
            'Planned': avg(d => d.functionalPlanned + d.serialPlanned + d.toolsPlanned),
            'Out of Op.': avg(d => d.functionalOut + d.serialOut + d.toolsOut),
            'Scrapped': avg(d => d.functionalScrapped + d.serialScrapped + d.toolsScrapped),
        });
    }
    return result;
}
