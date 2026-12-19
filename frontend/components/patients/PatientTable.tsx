import type { Patient } from '@/types/patient';
import {
  ArrowUpRight,
  Filter,
  Users,
} from 'lucide-react';

type PatientTableProps = {
  patients: Patient[];
  filteredPatients: Patient[];
  stageFilter: string;
  statusFilter: string;
  onStageFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onSelectPatient: (patient: Patient | null) => void;
};

const selectClass =
  'h-[34px] w-full bg-transparent text-[10px] text-[#c2d1d5] outline-none cursor-pointer [&>option]:bg-[#142432] [&>option]:text-[#e7f1f2]';

const filterClass =
  'flex h-[34px] items-center gap-[7px] rounded-[9px] border border-[rgba(148,188,197,0.13)] bg-[rgba(6,16,25,0.35)] px-[9px] shadow-[var(--inset)]';


export default function PatientTable({
  patients,
  filteredPatients,
  stageFilter,
  statusFilter,
  onStageFilterChange,
  onStatusFilterChange,
  onSelectPatient,
}: PatientTableProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] pt-4.5 shadow-(--shadow) backdrop-blur-lg">

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3.5 px-4.75 pb-4 max-[800px]:flex-col max-[800px]:items-stretch">

        <div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
                Patient directory
              </h3>

              <p className="mt-1.25 text-[9px] text-[#829aa4]">
                {filteredPatients.length} of {patients.length} records
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2.25 max-[800px]:w-full">

          <label className={`${filterClass} flex-1`} htmlFor="patient-stage-filter">
            <Filter
              size={14}
              className="shrink-0 text-[#829aa4]"
            />

            <select
              id="patient-stage-filter"
              name="patientStageFilter"
              value={stageFilter}
              onChange={event =>
                onStageFilterChange(event.target.value)
              }
              className={selectClass}
            >
              <option>All stages</option>
              <option>Stage I</option>
              <option>Stage II</option>
              <option>Stage III</option>
              <option>Stage IV</option>
            </select>
          </label>

          <label className={`${filterClass} flex-1`} htmlFor="patient-status-filter">
            <select
              id="patient-status-filter"
              name="patientStatusFilter"
              value={statusFilter}
              onChange={event =>
                onStatusFilterChange(event.target.value)
              }
              className={selectClass}
            >
              <option>All statuses</option>
              <option>Active treatment</option>
              <option>Follow-up</option>
              <option>Under review</option>
            </select>
          </label>

        </div>
      </div>

      {/* Patient Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse whitespace-nowrap">

          <thead>
            <tr className="border-y border-[rgba(148,188,197,0.09)] bg-[rgba(5,18,27,0.22)]">
              {[
                'Patient',
                'Stage',
                'Receptor profile',
                'Care status',
                'Last updated',
                '',
              ].map((heading, index) => (
                <th
                  key={index}
                  className={`px-3.25 py-2.75 text-left text-[8px] font-bold uppercase tracking-[0.8px] text-[#78919c] ${
                    index === 0 ? 'pl-4.75' : ''
                  }`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredPatients.map(patient => (
              <tr
                key={patient.patientId}
                className="border-b border-[rgba(148,188,197,0.07)] transition-colors duration-200 hover:bg-[rgba(55,190,174,0.045)]"
              >

                {/* Patient */}
                <td className="px-3.25 py-3 pl-4.75">
                  <button
                    type="button"
                    className="flex items-center gap-2.5 text-left"
                    onClick={() => onSelectPatient(patient)}
                  >
                    <span className="flex h-7.25 w-7.25 shrink-0 items-center justify-center rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-[rgba(55,190,174,0.09)] font-[Manrope] text-[9px] font-extrabold text-[#5bd2bd]">
                      {patient.name
                        .split(' ')
                        .map(n => n[0])
                        .slice(0, 2)
                        .join('')}
                    </span>

                    <span className="flex flex-col gap-1">
                      <strong className="text-[10px] font-bold text-[#dce8ea] transition-colors hover:text-teal">
                        {patient.name}
                      </strong>

                      <small className="text-[8px] text-[#78919c]">
                        {patient.patientId} · {patient.age} years
                      </small>
                    </span>
                  </button>
                </td>

                {/* Stage */}
                <td className="px-3.25 py-3">
                  <span className="inline-flex rounded-md border border-[rgba(55,190,174,0.15)] bg-[rgba(55,190,174,0.07)] px-2 py-2.25 text-[9px] font-bold text-[#5bd2bd]">
                    {patient.stage}
                  </span>
                </td>

                {/* Receptor Profile */}
                <td className="px-3.25 py-3">
                  <span className="text-[9px] text-[#a5b9bf]">
                    ER {patient.er === 'Positive' ? '+' : '−'} /
                    PR {patient.pr === 'Positive' ? '+' : '−'} /
                    HER2 {patient.her2 === 'Positive' ? '+' : '−'}
                  </span>
                </td>

                {/* Care Status */}
                <td className="px-3.25 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.25 py-1.25 text-[8px] font-bold ${
                      patient.status === 'Follow-up'
                        ? 'border border-[rgba(88,166,255,0.17)] bg-[rgba(88,166,255,0.09)] text-[#80baff]'
                        : patient.status === 'Active treatment'
                          ? 'border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.09)] text-[#5bd2bd]'
                          : 'border border-[rgba(238,184,96,0.17)] bg-[rgba(238,184,96,0.09)] text-[#e9bd75]'
                    }`}
                  >
                    {patient.status}
                  </span>
                </td>

                {/* Last Updated */}
                <td className="px-3.25 py-3 text-[9px] text-[#829aa4]">
                  {patient.updated}
                </td>

                {/* Open Patient */}
                <td className="px-3.25 py-3">
                  <button
                    type="button"
                    className="flex h-6.75 w-6.75 items-center justify-center rounded-lg border border-transparent text-[#78919c] transition-all duration-200 hover:border-[rgba(55,190,174,0.2)] hover:bg-[rgba(55,190,174,0.09)] hover:text-[#5bd2bd]"
                    onClick={() => onSelectPatient(patient)}
                    aria-label={`Open ${patient.name}`}
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredPatients.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2.25 py-12 text-center">
            <Users size={25} className="text-[#78919c]" />

            <strong className="text-[11px] font-bold text-[#c2d1d5]">
              No matching patients
            </strong>

            <span className="text-[9px] text-[#78919c]">
              Try changing your search or filters.
            </span>
          </div>
        )}

      </div>
    </section>
  );
}
