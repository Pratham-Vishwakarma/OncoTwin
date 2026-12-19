'use client';

import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Dna,
  FileText,
  FlaskConical,
  HeartPulse,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { Patient } from '@/types/patient';

type OverviewModuleProps = {
  patients: Patient[];
  onAddPatient: () => void;
  onViewPatients: () => void;
};

const trendData = [
  { month: 'Jan', marker: 18 },
  { month: 'Feb', marker: 21 },
  { month: 'Mar', marker: 19 },
  { month: 'Apr', marker: 26 },
  { month: 'May', marker: 24 },
  { month: 'Jun', marker: 29 },
  { month: 'Jul', marker: 27 },
];

const panelClass =
  'min-w-0 rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-[18px_19px] shadow-[var(--shadow)] backdrop-blur-[16px]';

const statCardClass =
  'relative isolate overflow-hidden rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] px-[17px] py-4 shadow-[var(--shadow)] backdrop-blur-[16px] after:pointer-events-none after:absolute after:-right-10 after:-top-10 after:h-28 after:w-28 after:rounded-full after:bg-teal/10 after:blur-[8px] after:content-[\'\']';

export default function OverviewModule({
  patients,
  onAddPatient,
  onViewPatients,
}: OverviewModuleProps) {
  return (
    <>
      {/* Page Heading */}
      <div className="mb-5.25 flex items-start justify-between gap-4 max-[800px]:flex-col">
        <div>
          <div className="mb-1.75 text-[9px] font-bold tracking-[1.3px] text-teal">
            ONCOLOGY WORKSPACE / BREAST CANCER
          </div>

          <h1 className="font-[Manrope] text-[23px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            Patient overview
          </h1>

          <p className="mt-1.5 text-[10px] text-muted">
            Review patient information, longitudinal changes and research-model outputs.
          </p>
        </div>

        <div className="flex items-center gap-2.25 max-[480px]:w-full">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-[9px] border border-white/8 bg-white/5 px-3 py-2.25 text-[10px] font-semibold text-[#a9bdc4] transition-colors hover:bg-white/8"
          >
            <CalendarDays size={16} />
            Last 6 months
            <ChevronDown size={14} />
          </button>

          <button
            type="button"
            onClick={onAddPatient}
            className="inline-flex items-center gap-1.75 rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-linear-to-br from-[#31bba9] to-[#238f89] px-3.25 py-2.25 text-[10px] font-bold text-[#06221f] shadow-[0_4px_14px_rgba(35,180,160,0.15)] transition-all hover:-translate-y-px hover:brightness-110"
          >
            <Plus size={17} />
            Add patient
          </button>
        </div>
      </div>

      {/* Demo Banner */}
      <div className="mb-4.25 flex items-center gap-2.5 rounded-[11px] border border-[rgba(55,190,174,0.16)] bg-[rgba(55,190,174,0.055)] px-3.5 py-3 text-[10px] leading-[1.6] text-[#a9c3c8]">
        <ShieldCheck size={17} className="shrink-0 text-teal" />

        <span>
          <strong className="font-bold text-[#5bd2bd]">
            Prototype with synthetic data.
          </strong>{' '}
          No real patient information or clinically validated predictions are shown.
        </span>
      </div>

      {/* Patient Strip */}
      <section className={`${panelClass} mb-5.25 flex items-center justify-between gap-5 max-[800px]:flex-col max-[800px]:items-stretch`}>
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-xl border border-[rgba(55,190,174,0.2)] bg-[rgba(55,190,174,0.09)] font-[Manrope] text-[12px] font-extrabold text-[#5bd2bd]">
            P1
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-[11px] font-bold text-[#e7f1f2]">
                Patient P-001
              </strong>

              <span className="rounded-full border border-white/8 bg-white/5 px-2 py-2 text-[8px] font-bold text-muted">
                Demo profile
              </span>
            </div>

            <div className="mt-1.25 text-[9px] text-[#829aa4]">
              52 years · Female · Breast cancer · Updated 09 Dec 2026
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-around gap-4 border-x border-white/8 px-5 max-[800px]:border-x-0 max-[800px]:border-y max-[800px]:py-3 max-[480px]:flex-wrap max-[480px]:justify-start max-[480px]:px-0">
          <div>
            <span className="block text-[8px] text-[#78919c]">
              Clinical stage
            </span>
            <strong className="mt-1.25 block text-[10px] font-bold text-[#dce8ea]">
              Stage II
            </strong>
          </div>

          <div>
            <span className="block text-[8px] text-[#78919c]">
              Receptor profile
            </span>
            <strong className="mt-1.25 block text-[10px] font-bold text-[#dce8ea]">
              ER+ / PR+ / HER2−
            </strong>
          </div>

          <div>
            <span className="block text-[8px] text-[#78919c]">
              Care status
            </span>
            <strong className="mt-1.25 block text-[10px] font-bold text-[#5bd2bd]">
              Follow-up
            </strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewPatients}
          className="inline-flex shrink-0 items-center gap-1.25 text-[9px] font-bold text-teal transition-colors hover:text-[#80e0d0]"
        >
          View patients
          <ChevronRight size={15} />
        </button>
      </section>

      {/* Clinical Snapshot Heading */}
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            Clinical snapshot
          </h2>

          <p className="mt-2 text-[9px] text-[#829aa4]">
            Key information from the current patient record
          </p>
        </div>

        <button
          type="button"
          onClick={onViewPatients}
          className="inline-flex items-center gap-1.25 text-[9px] font-bold text-teal transition-colors hover:text-[#80e0d0]"
        >
          View directory
          <ChevronRight size={15} />
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-4.25 grid grid-cols-4 gap-3.25 max-[1000px]:grid-cols-2 max-[480px]:grid-cols-1">
        <article className={statCardClass}>
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            <span>Patients in demo directory</span>
            <Users size={17} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[26px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            {patients.length.toString().padStart(2, '0')}
          </div>

          <div className="relative z-10 mt-1.25 text-[9px] text-[#78919c]">
            Synthetic profiles
          </div>
        </article>

        <article className={statCardClass}>
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            <span>Clinical documents</span>
            <FileText size={17} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[26px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            08
          </div>

          <div className="relative z-10 mt-1.25 text-[9px] text-[#78919c]">
            Illustrative sample count
          </div>
        </article>

        <article className={statCardClass}>
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            <span>Biomarkers recorded</span>
            <Dna size={17} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[26px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            03
          </div>

          <div className="relative z-10 mt-1.25 text-[9px] text-[#78919c]">
            ER, PR and HER2
          </div>
        </article>

        <article className={statCardClass}>
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            <span>Twin updates</span>
            <HeartPulse size={17} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[26px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            04
          </div>

          <div className="relative z-10 mt-1.25 text-[9px] text-[#78919c]">
            Illustrative timeline events
          </div>
        </article>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 gap-3.5 min-[900px]:grid-cols-[1.5fr_1fr]">

        {/* Longitudinal Observations */}
        <article className={panelClass}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
                Longitudinal observations
              </h3>

              <p className="mt-1.25 text-[9px] text-[#829aa4]">
                Illustrative trend · not a real clinical measurement
              </p>
            </div>

            <button
              type="button"
              aria-label="More chart information"
              className="flex h-6.75 w-6.75 items-center justify-center rounded-lg text-[13px] text-[#829aa4] transition-colors hover:bg-white/5 hover:text-[#e7f1f2]"
            >
              •••
            </button>
          </div>

          <div className="mt-4.25 flex items-center gap-1.75">
            <span className="h-2.75 w-2.75 rounded-full bg-teal" />
            <span className="text-[9px] text-muted">
              Example clinical measurement
            </span>
          </div>

          <div className="mt-3 h-57.5 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendData}
                margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="fillTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#75caff" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#65d9cc" stopOpacity={0.01} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="rgba(151,184,193,.13)"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#78939e', fontSize: 11 }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#78939e', fontSize: 11 }}
                />

                <Tooltip
                  contentStyle={{
                    background: '#142635',
                    border: '1px solid rgba(117,202,255,.25)',
                    borderRadius: 10,
                    color: '#e7f0f3',
                    fontSize: 11,
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="marker"
                  stroke="#75caff"
                  strokeWidth={2.5}
                  fill="url(#fillTrend)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* AI Prediction Workspace */}
        <article className={panelClass}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
                AI prediction workspace
              </h3>

              <p className="mt-1.25 text-[9px] text-[#829aa4]">
                Model outputs after validation and integration
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-white/8 bg-white/5 px-2 py-1.25 text-[8px] font-bold text-muted">
              Not connected
            </span>
          </div>

          <div className="mt-6.25 flex items-start gap-3.25">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-[rgba(55,190,174,0.15)] bg-[rgba(55,190,174,0.07)] text-teal">
              <FlaskConical size={22} />
            </div>

            <div>
              <strong className="text-[10px] font-bold text-[#dce8ea]">
                No validated prediction available
              </strong>

              <p className="mt-2.5 text-[9px] leading-[1.7] text-[#829aa4]">
                Connect a trained model and approved input schema to display a research prediction.
              </p>
            </div>
          </div>

          <div className="mt-5.5 flex items-center gap-2 border-t border-white/8 pt-3.25 text-[9px] text-muted">
            <ShieldCheck size={15} className="shrink-0 text-teal" />
            Research outputs are not clinical recommendations.
          </div>
        </article>
      </div>
    </>
  );
}
