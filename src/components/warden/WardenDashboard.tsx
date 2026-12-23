import React from 'react';
import { Warden, Student, HomePass, Complaint, AttendanceRecord } from '../../types';
import {
  UserCheck,
  Building2,
  QrCode,
  FileKey2,
  AlertCircle,
  Users,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  ShieldAlert,
  PackageSearch
} from 'lucide-react';

interface WardenDashboardProps {
  warden: Warden | null;
  students: Student[];
  homePasses: HomePass[];
  complaints: Complaint[];
  attendance: AttendanceRecord[];
  onOpenQrScanner: () => void;
  onUpdateHomePass: (id: string, updates: Partial<HomePass>) => Promise<void>;
  onUpdateComplaint: (id: string, updates: Partial<Complaint>) => Promise<void>;
  onNavigateTab: (tab: string) => void;
}

export const WardenDashboard: React.FC<WardenDashboardProps> = ({
  warden,
  students,
  homePasses,
  complaints,
  attendance,
  onOpenQrScanner,
  onUpdateHomePass,
  onUpdateComplaint,
  onNavigateTab
}) => {
  const blockName = warden?.assignedBlockName || 'Alpha Block (Boys)';
  const blockStudents = students.filter(
    s => s.hostelBlockId === warden?.assignedBlockId || s.hostelBlockName === blockName
  );

  const pendingBlockPasses = homePasses.filter(
    p => p.currentStage === 'warden_review' || (p.wardenStatus === 'pending' && p.parentStatus === 'approved')
  );

  const pendingBlockComplaints = complaints.filter(
    c => c.blockName === blockName && c.status === 'pending'
  );

  const insideCount = blockStudents.filter(s => s.isInsideHostel).length;
  const outsideCount = blockStudents.filter(s => !s.isInsideHostel).length;

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Banner */}
      <div className="p-8 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 text-xs font-semibold mb-3">
            <Building2 className="w-3.5 h-3.5" /> Assigned: {blockName}
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif italic dark:text-white text-slate-900 leading-tight">Warden Command Desk</h2>
          <p className="text-xs dark:text-[#8E9299] text-slate-600 mt-2 max-w-xl leading-relaxed">
            Welcome, {warden?.name || 'Chief Warden'}. Monitor daily block attendance, approve student home passes, and resolve maintenance tickets.
          </p>
        </div>

        <button
          onClick={onOpenQrScanner}
          className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-[#0F1115] font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#C5A059]/20 shrink-0"
        >
          <QrCode className="w-5 h-5" /> Launch Attendance QR Scanner
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl">
          <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Assigned Residents</span>
          <p className="text-4xl font-serif text-[#C5A059] mt-3">{blockStudents.length}</p>
          <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-2 font-mono">{blockName}</p>
        </div>

        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl">
          <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Inside Block</span>
          <p className="text-4xl font-serif text-emerald-500 mt-3">{insideCount}</p>
          <p className="text-[11px] text-emerald-600 mt-2 font-mono">Checked in</p>
        </div>

        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl">
          <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Outside / On Leave</span>
          <p className="text-4xl font-serif text-amber-500 mt-3">{outsideCount}</p>
          <p className="text-[11px] text-amber-600 mt-2 font-mono">Signed out</p>
        </div>

        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl">
          <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Pending Approvals</span>
          <p className="text-4xl font-serif dark:text-white text-slate-900 mt-3">{pendingBlockPasses.length}</p>
          <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-2 font-mono">Warden Sign-off</p>
        </div>
      </div>

      {/* Pending Leave Requests for Warden Approval */}
      <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
            <FileKey2 className="w-5 h-5 text-[#C5A059]" />
            Home Passes Pending Sign-off ({pendingBlockPasses.length})
          </h3>
          <button onClick={() => onNavigateTab('homepass')} className="text-xs text-[#C5A059] font-semibold uppercase tracking-widest hover:underline">
            View All →
          </button>
        </div>

        {pendingBlockPasses.length === 0 ? (
          <p className="text-xs dark:text-[#8E9299] text-slate-500 py-6 text-center border border-dashed dark:border-[#2A2D35] border-slate-300 rounded-2xl">No pending leave requests for warden review.</p>
        ) : (
          <div className="space-y-4">
            {pendingBlockPasses.map(pass => (
              <div
                key={pass.id}
                className="p-5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 font-semibold dark:text-white text-slate-900 text-sm">
                    <span>{pass.studentName} (Room {pass.roomNumber})</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-[10px] font-mono border border-[#C5A059]/30">
                      {pass.passNo}
                    </span>
                  </div>
                  <p className="dark:text-[#8E9299] text-slate-600 mt-1.5">
                    Reason: <strong className="dark:text-white text-slate-900">{pass.reason}</strong> • Destination: <strong className="dark:text-white text-slate-900">{pass.destination}</strong>
                  </p>
                  <p className="dark:text-[#8E9299] text-slate-500 text-[11px] mt-1 font-mono">
                    Dates: {pass.startDate} to {pass.endDate} • Parent Approval: <strong className="text-emerald-500 capitalize">{pass.parentStatus}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => onUpdateHomePass(pass.id, { wardenStatus: 'approved' })}
                    className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 font-semibold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve
                  </button>
                  <button
                    onClick={() => onUpdateHomePass(pass.id, { wardenStatus: 'rejected' })}
                    className="px-4 py-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30 font-semibold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Block Complaints */}
      <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Active Block Complaints ({pendingBlockComplaints.length})
          </h3>
          <button onClick={() => onNavigateTab('complaints')} className="text-xs text-[#C5A059] font-semibold uppercase tracking-widest hover:underline">
            Manage Complaints →
          </button>
        </div>

        {pendingBlockComplaints.length === 0 ? (
          <p className="text-xs dark:text-[#8E9299] text-slate-500 py-6 text-center border border-dashed dark:border-[#2A2D35] border-slate-200 rounded-2xl">No active complaints in your block.</p>
        ) : (
          <div className="space-y-3">
            {pendingBlockComplaints.map(cmp => (
              <div
                key={cmp.id}
                className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <span className="font-semibold dark:text-white text-slate-900 text-sm">{cmp.studentName} (Room {cmp.roomNumber})</span>
                  <p className="dark:text-[#8E9299] text-slate-600 mt-1">{cmp.description}</p>
                </div>
                <button
                  onClick={() => onUpdateComplaint(cmp.id, { status: 'in_progress', response: 'Inspected by Warden' })}
                  className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs uppercase tracking-wider shrink-0 transition-all"
                >
                  In Progress
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lost & Found Inspection Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-[#C5A059]/10 to-amber-500/5 border border-[#C5A059]/30 shadow-md flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059] text-slate-950 font-bold">
            <PackageSearch className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif italic font-medium text-lg dark:text-white text-slate-900">
              Lost & Found Claims & Handover Hub
            </h3>
            <p className="text-xs dark:text-[#8E9299] text-slate-600 mt-0.5">
              Inspect student photo proofs, compare found belongings, and verify handovers.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateTab('lostfound')}
          className="px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs transition-all shadow-md shrink-0"
        >
          Open Lost & Found Hub →
        </button>
      </div>
    </div>
  );
};
