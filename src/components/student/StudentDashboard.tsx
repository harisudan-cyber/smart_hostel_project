import React, { useState } from 'react';
import { Student, AttendanceRecord, HomePass, Complaint, FoodMenuItem } from '../../types';
import { ProfilePhotoModal } from '../common/ProfilePhotoModal';
import { QRCodeSVG } from 'qrcode.react';
import {
  GraduationCap,
  QrCode,
  FileKey2,
  AlertCircle,
  UtensilsCrossed,
  CheckCircle2,
  Clock,
  Printer,
  Plus,
  ShieldCheck,
  Building2,
  Calendar,
  Camera,
  PackageSearch
} from 'lucide-react';

interface StudentDashboardProps {
  student: Student | null;
  attendance: AttendanceRecord[];
  homePasses: HomePass[];
  complaints: Complaint[];
  foodMenu: FoodMenuItem[];
  onOpenApplyPassModal: () => void;
  onOpenComplaintModal: () => void;
  onNavigateTab: (tab: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  attendance,
  homePasses,
  complaints,
  foodMenu,
  onOpenApplyPassModal,
  onOpenComplaintModal,
  onNavigateTab
}) => {
  if (!student) {
    return (
      <div className="p-8 text-center dark:bg-[#16191E] bg-white rounded-3xl border dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <GraduationCap className="w-12 h-12 mx-auto text-[#C5A059] mb-3" />
        <h3 className="font-serif text-xl dark:text-white text-slate-900">Student Profile Loading...</h3>
        <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">Please switch to the Student Portal role using the top bar.</p>
      </div>
    );
  }

  // Today's attendance
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayAttendance = attendance.find(a => a.studentId === student.id && a.date === todayStr);

  // Active home pass
  const myPasses = homePasses.filter(p => p.studentId === student.id);
  const activePass = myPasses[0];

  // My complaints
  const myComplaints = complaints.filter(c => c.studentId === student.id);

  // Today's food menu
  const todayMenu = foodMenu[0] || {
    dayOfWeek: 'Wednesday',
    breakfast: 'Puri Bhaji, Sprouted Moong, Tea/Coffee',
    lunch: 'Veg Pulao, Dum Aloo, Dal Fry, Roti, Buttermilk',
    snacks: 'Bread Pakora, Green Chutney, Coffee',
    dinner: 'Special Chicken Biryani / Malai Kofta, Naan, Ice Cream'
  };

  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Student Welcome Banner */}
      <div className="p-8 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative group cursor-pointer" onClick={() => setIsPhotoModalOpen(true)} title="Click to change profile photo">
            <img
              src={student.profilePhoto}
              alt={student.name}
              className="w-20 h-20 rounded-2xl object-cover ring-2 ring-[#C5A059] shrink-0"
            />
            <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-[#C5A059]" />
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 p-1 rounded-lg bg-[#C5A059] text-slate-950 font-bold shadow-md hover:scale-110 transition-transform"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> Enrolled Resident • Reg: {student.registerNumber}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic dark:text-white text-slate-900 leading-tight">Welcome back, {student.name}!</h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1 font-mono">
              Room {student.roomNumber} ({student.bedNumber}) • {student.hostelBlockName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenApplyPassModal}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-[#0F1115] font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#C5A059]/20"
          >
            <FileKey2 className="w-4 h-4" /> Apply Home Pass
          </button>
          <button
            onClick={onOpenComplaintModal}
            className="flex items-center gap-2 px-5 py-3 rounded-xl dark:bg-[#1F232A] bg-slate-100 dark:hover:bg-white/5 hover:bg-slate-200 dark:text-white text-slate-900 font-semibold text-xs border dark:border-[#2A2D35] border-slate-300 hover:border-[#C5A059] transition-all"
          >
            <AlertCircle className="w-4 h-4 text-amber-500" /> File Complaint
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Digital Attendance QR Code Card */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl text-center space-y-6">
          <div className="flex items-center justify-between border-b dark:border-[#2A2D35] border-slate-200 pb-4">
            <h3 className="font-serif text-lg dark:text-white text-slate-900 flex items-center gap-2">
              <QrCode className="w-5 h-5 text-[#C5A059]" />
              Daily Attendance QR Code
            </h3>
            <span className="text-[10px] font-mono font-semibold text-[#C5A059] bg-[#C5A059]/10 px-2.5 py-1 rounded-full border border-[#C5A059]/30">
              Active Code
            </span>
          </div>

          <div className="p-5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 inline-block shadow-inner">
            <QRCodeSVG value={student.qrCode} size={160} level="H" includeMargin />
            <p className="text-xs font-mono font-bold text-[#C5A059] mt-3 tracking-widest">
              {student.qrCode}
            </p>
          </div>

          <p className="text-xs dark:text-[#8E9299] text-slate-500 leading-relaxed">
            Show this personal QR code to your Warden daily to record your official hostel attendance.
          </p>

          <button
            onClick={() => window.print()}
            className="w-full py-3 rounded-xl dark:bg-[#1F232A] bg-slate-100 dark:hover:bg-white/5 hover:bg-slate-200 border dark:border-[#2A2D35] border-slate-300 hover:border-[#C5A059] dark:text-white text-slate-900 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4 text-[#C5A059]" /> Print Daily Attendance QR Card
          </button>
        </div>

        {/* Attendance Status & Active Home Pass Workflow */}
        <div className="lg:col-span-2 space-y-8">
          {/* Attendance Today Card */}
          <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div
                className={`p-3.5 rounded-2xl ${
                  todayAttendance
                    ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                }`}
              >
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest dark:text-[#8E9299] text-slate-500">
                  Today's Roll Call Status
                </span>
                <h4 className="font-serif text-xl dark:text-white text-slate-900 mt-0.5">
                  {todayAttendance ? `Present (Marked at ${todayAttendance.time})` : 'Pending Night Roll Call'}
                </h4>
                <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
                  {todayAttendance
                    ? `Verified by ${todayAttendance.markedByWardenName} via Daily QR scan`
                    : 'Daily QR roll call is open for scanning by your block Warden'}
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateTab('attendance')}
              className="text-xs font-semibold text-[#C5A059] hover:underline shrink-0 uppercase tracking-widest"
            >
              History →
            </button>
          </div>

          {/* Active Home Pass Stepper Tracker */}
          <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
                <FileKey2 className="w-5 h-5 text-[#C5A059]" />
                Active Leave Pass Progress
              </h3>
              <button onClick={onOpenApplyPassModal} className="text-xs text-[#C5A059] font-semibold uppercase tracking-widest hover:underline">
                New Request +
              </button>
            </div>

            {activePass ? (
              <div className="p-5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold dark:text-white text-slate-900">
                  <span className="font-serif text-sm">Pass #{activePass.passNo} ({activePass.leaveType.replace('_', ' ')})</span>
                  <span className="text-[#C5A059] font-mono">{activePass.startDate} to {activePass.endDate}</span>
                </div>
                <p className="text-xs dark:text-[#8E9299] text-slate-500">
                  Reason: <strong className="dark:text-white text-slate-900">{activePass.reason}</strong> • Destination: <strong className="dark:text-white text-slate-900">{activePass.destination}</strong>
                </p>

                {/* Stepper Progress */}
                <div className="grid grid-cols-4 gap-2 pt-3 border-t dark:border-[#2A2D35] border-slate-200 text-[11px] text-center font-mono">
                  <div className={`p-2.5 rounded-xl font-semibold border ${activePass.parentStatus === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : 'dark:bg-[#16191E] bg-white dark:text-[#8E9299] text-slate-500 dark:border-[#2A2D35] border-slate-200'}`}>
                    1. Parent: {activePass.parentStatus}
                  </div>
                  <div className={`p-2.5 rounded-xl font-semibold border ${activePass.wardenStatus === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : 'dark:bg-[#16191E] bg-white dark:text-[#8E9299] text-slate-500 dark:border-[#2A2D35] border-slate-200'}`}>
                    2. Warden: {activePass.wardenStatus}
                  </div>
                  <div className={`p-2.5 rounded-xl font-semibold border ${activePass.currentStage === 'departed' || activePass.currentStage === 'returned' ? 'bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/30' : 'dark:bg-[#16191E] bg-white dark:text-[#8E9299] text-slate-500 dark:border-[#2A2D35] border-slate-200'}`}>
                    3. Departed
                  </div>
                  <div className={`p-2.5 rounded-xl font-semibold border ${activePass.currentStage === 'returned' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : 'dark:bg-[#16191E] bg-white dark:text-[#8E9299] text-slate-500 dark:border-[#2A2D35] border-slate-200'}`}>
                    4. Returned
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 dark:text-[#8E9299] text-slate-500 text-xs border border-dashed dark:border-[#2A2D35] border-slate-300 rounded-2xl">
                No active leave pass. Click "Apply Home Pass" when planning to leave campus.
              </div>
            )}
          </div>

          {/* Quick Actions Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigateTab('lostfound')}
              className="p-5 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-md hover:border-[#C5A059] transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-slate-950 transition-colors">
                  <PackageSearch className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif italic font-medium dark:text-white text-slate-900 text-sm">
                    Lost & Found Hub
                  </h4>
                  <p className="text-[11px] dark:text-[#8E9299] text-slate-500">
                    Report missing items or upload photo proof to claim found items
                  </p>
                </div>
              </div>
              <span className="text-[#C5A059] text-xs font-bold font-mono group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <button
              onClick={onOpenComplaintModal}
              className="p-5 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-md hover:border-amber-500 transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif italic font-medium dark:text-white text-slate-900 text-sm">
                    Hostel Maintenance Ticket
                  </h4>
                  <p className="text-[11px] dark:text-[#8E9299] text-slate-500">
                    Report room repair, electrical, plumbing, or wifi issues
                  </p>
                </div>
              </div>
              <span className="text-amber-500 text-xs font-bold font-mono group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Today's Food Menu Preview */}
          <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl dark:text-white text-slate-900 flex items-center gap-2">
                <UtensilsCrossed className="w-5 h-5 text-amber-500" />
                Mess Menu ({todayMenu.dayOfWeek})
              </h3>
              <button onClick={() => onNavigateTab('food')} className="text-xs text-[#C5A059] font-semibold uppercase tracking-widest hover:underline">
                Full Weekly Menu →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                <span className="font-serif text-sm text-[#C5A059] block mb-1">Breakfast</span>
                <p className="dark:text-[#8E9299] text-slate-600 text-[11px] leading-relaxed">{todayMenu.breakfast}</p>
              </div>

              <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                <span className="font-serif text-sm text-[#C5A059] block mb-1">Lunch</span>
                <p className="dark:text-[#8E9299] text-slate-600 text-[11px] leading-relaxed">{todayMenu.lunch}</p>
              </div>

              <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                <span className="font-serif text-sm text-[#C5A059] block mb-1">Snacks</span>
                <p className="dark:text-[#8E9299] text-slate-600 text-[11px] leading-relaxed">{todayMenu.snacks}</p>
              </div>

              <div className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                <span className="font-serif text-sm text-[#C5A059] block mb-1">Dinner</span>
                <p className="dark:text-[#8E9299] text-slate-600 text-[11px] leading-relaxed">{todayMenu.dinner}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProfilePhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
      />
    </div>
  );
};
