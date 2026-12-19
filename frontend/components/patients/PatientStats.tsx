import {
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock3,
} from 'lucide-react';

import type { SyncStatistics } from '@/services/syncService';

type PatientStatsProps = {
  statistics: SyncStatistics;
  loading: boolean;
};

export default function PatientStats({
  statistics,
  loading,
}: PatientStatsProps) {
  const stats = [
    {
      label: 'Total patients',
      value: statistics.total,
      description: 'Registered in Main Backend',
      icon: Users,
    },
    {
      label: 'Successfully synced',
      value: statistics.synced,
      description: 'Synchronized with Twin Engine',
      icon: CheckCircle2,
    },
    {
      label: 'Failed synchronization',
      value: statistics.failed,
      description: 'Require synchronization retry',
      icon: AlertTriangle,
    },
    {
      label: 'Pending synchronization',
      value: statistics.pending,
      description: 'Awaiting synchronization',
      icon: Clock3,
    },
  ];

  return (
    <div className="mb-4 grid grid-cols-1 gap-3 shadow-xl sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="relative isolate overflow-hidden rounded-2xl border border-white/8 bg-panel p-3 after:pointer-events-none after:absolute after:-right-10 after:-top-10 after:h-25 after:w-25 after:rounded-full after:bg-teal/5 after:content-[''] after:blur-sm"
          >
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-muted">
              {stat.label}
              <Icon size={17} className="shrink-0 text-teal" />
            </div>

            <div className="mt-4 text-2xl font-semibold text-text">
              {loading ? '--' : stat.value.toString().padStart(2, '0')}
            </div>

            <div className="mt-1 text-xs text-muted">
              {stat.description}
            </div>
          </article>
        );
      })}
    </div>
  );
}