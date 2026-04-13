import Skeleton from 'react-loading-skeleton';

export function SkeletonDashboard() {
  return (
    <div className="p-8 flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Skeleton width={200} height={24} />
          <Skeleton width={250} height={14} className="mt-1" />
        </div>
        <Skeleton width={360} height={36} borderRadius={8} />
      </div>

      {/* Row 1 – KPI cards */}
      <div className="grid grid-cols-12 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="col-span-3 bg-white rounded-2xl border border-slate-200 p-5">
            <Skeleton width={120} height={14} />
            <Skeleton width={80} height={36} className="mt-3" />
            <Skeleton width="100%" height={4} className="mt-3" borderRadius={999} />
            <div className="flex gap-2 mt-3">
              <Skeleton width={55} height={20} borderRadius={999} />
              <Skeleton width={55} height={20} borderRadius={999} />
            </div>
          </div>
        ))}
      </div>

      {/* Row 2 – Donuts + PM */}
      <div className="grid grid-cols-12 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="col-span-4 bg-white rounded-2xl border border-slate-200 p-5">
            <Skeleton width={150} height={14} />
            <Skeleton height={260} className="mt-3" borderRadius={12} />
          </div>
        ))}
      </div>

      {/* Row 3 – Area + Radar */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 bg-white rounded-2xl border border-slate-200 p-5">
          <Skeleton width={180} height={14} />
          <Skeleton height={300} className="mt-3" borderRadius={12} />
        </div>
        <div className="col-span-4 bg-white rounded-2xl border border-slate-200 p-5">
          <Skeleton width={180} height={14} />
          <Skeleton height={300} className="mt-3" borderRadius={12} />
        </div>
      </div>

      {/* Row 4 – Stream (full width) */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 bg-white rounded-2xl border border-slate-200 p-5">
          <Skeleton width={140} height={14} />
          <Skeleton height={240} className="mt-3" borderRadius={12} />
        </div>
      </div>

      {/* Row 5 – Calendar (full width) */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 bg-white rounded-2xl border border-slate-200 p-6">
          <Skeleton width={200} height={14} />
          <Skeleton height={280} className="mt-3" borderRadius={12} />
        </div>
      </div>
    </div>
  );
}
