import React, { useState } from 'react';
import { Parent, Student, HomePass, AttendanceRecord, FoodMenuItem } from '../../types';
import {
  Heart,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  FileKey2,
  QrCode,
  UtensilsCrossed,
  Phone,
  Building2,
  Calendar
} from 'lucide-react';

interface ParentDashboardProps {
  parent: Parent | null;
  student: Student | null;
  homePasses: HomePass[];
  attendance: AttendanceRecord[];
  foodMenu: FoodMenuItem[];
  onUpdateHomePass: (id: string, updates: Partial<HomePass>) => Promise<void>;
  onNavigateTab: (tab: string) => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  parent,
  student,
  homePasses,
  attendance,
  foodMenu,
  onUpdateHomePass,
  onNavigateTab
}) => {
  const [rejectReason, setRejectReason] = useState<{ [passId: string]: string }>({});

  if (!student) {
    return (
      <div className="p-8 text-center dark:bg-[#16191E] bg-white rounded-3xl border dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <Heart className="w-12 h-12 mx-auto text-[#C5A059] mb-3" />
        <h3 className="font-serif text-xl dark:text-white text-slate-900">Parent Portal Initializing...</h3>
        <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">Student record associated with this parent account loading.</p>
      </div>
    );
  }

  // Child's pending home pass requests needing parent consent
  const pendingConsentPasses = homePasses.filter(
    p => p.studentId === student.id && (p.parentStatus === 'pending' || p.currentStage === 'parent_review')
  );

  // Child attendance records
  const childAttendance = attendance.filter(a => a.studentId === student.id);

  // Today menu
  const todayMenu = foodMenu[0];

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Parent Welcome Banner */}
      <div className="p-8 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={student.profilePhoto}
            alt={student.name}
            className="w-20 h-20 rounded-2xl object-cover ring-2 ring-[#C5A059] shrink-0"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 text-xs font-semibold mb-2">
              <Heart className="w-3.5 h-3.5 text-[#C5A059]" /> Parent Portal
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic dark:text-white text-slate-900 leading-tight">Supervision for {student.name}</h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1 font-mono">
              Reg: {student.registerNumber} • Room {student.roomNumber} ({student.hostelBlockName})
            </p>
          </div>
        </div>

        {/* Live Location Status Indicator */}
        <div className="shrink-0 text-right">
          <span className="text-[10px] uppercase font-bold tracking-widest dark:text-[#8E9299] text-slate-500 block mb-2">Current Gate Status</span>
          {student.isInsideHostel ? (
            <div className="px-5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Inside Hostel Campus
            </div>
          ) : (
            <div className="px-5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold inline-flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Signed Out / Outside
            </div>
          )}
        </div>
      </div>

      {/* Pending Home Pass Approvals Requiring Parent Action */}
      <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
            <FileKey2 className="w-5 h-5 text-[#C5A059]" />
            Leave Requests Requiring Your Consent ({pendingConsentPasses.length})
          </h3>
        </div>

        {pendingConsentPasses.length === 0 ? (
          <p className="text-xs dark:text-[#8E9299] text-slate-500 py-6 text-center border border-dashed dark:border-[#2A2D35] border-slate-300 rounded-2xl">No pending leave requests requiring parent approval.</p>
        ) : (
          <div className="space-y-4">
            {pendingConsentPasses.map(pass => (
              <div
                key={pass.id}
                className="p-5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 font-semibold dark:text-white text-slate-900 text-sm">
                    <span>{student.name} requested Leave ({pass.leaveType.replace('_', ' ')})</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-[10px] font-mono border border-[#C5A059]/30">
                      Pass #{pass.passNo}
                    </span>
                  </div>
                  <p className="dark:text-[#8E9299] text-slate-600 mt-1.5">
                    Reason: <strong className="dark:text-white text-slate-900">{pass.reason}</strong>
                  </p>
                  <p className="dark:text-[#8E9299] text-slate-500 text-[11px] mt-1 font-mono">
                    Destination: <strong className="dark:text-white text-slate-900">{pass.destination}</strong> • Dates: <strong className="dark:text-white text-slate-900">{pass.startDate} to {pass.endDate}</strong>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                  <button
                    onClick={() => onUpdateHomePass(pass.id, { parentStatus: 'approved' })}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Grant Consent
                  </button>

                  <button
                    onClick={() => onUpdateHomePass(pass.id, { parentStatus: 'rejected' })}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <XCircle className="w-4 h-4" /> Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Child Attendance Log */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
              <QrCode className="w-5 h-5 text-[#C5A059]" />
              Recent Attendance Check-Ins
            </h3>
            <span className="text-xs font-mono font-semibold text-emerald-500">96% Monthly Rate</span>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {childAttendance.map(a => (
              <div
                key={a.id}
                className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-semibold dark:text-white text-slate-900 text-sm">{a.date} at {a.time}</span>
                  <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-0.5">Verified by {a.markedByWardenName}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-[11px] font-mono font-semibold">
                  Present
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts Directory */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-4">
          <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
            <Phone className="w-5 h-5 text-amber-500" />
            Hostel Helpdesk & Directory
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold dark:text-white text-slate-900 text-sm">Chief Warden Vance (Alpha Block)</span>
                <p className="dark:text-[#8E9299] text-slate-500 text-[11px] mt-0.5 font-mono">+1 (555) 014-9988</p>
              </div>
              <a
                href="tel:+15550149988"
                className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Call
              </a>
            </div>

            <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold dark:text-white text-slate-900 text-sm">Hostel Emergency Medical Desk</span>
                <p className="dark:text-[#8E9299] text-slate-500 text-[11px] mt-0.5 font-mono">+1 (555) 998-1122</p>
              </div>
              <a
                href="tel:+15559981122"
                className="px-4 py-2 rounded-xl bg-rose-500/20 text-rose-500 border border-rose-500/30 hover:bg-rose-500/30 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Emergency
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
