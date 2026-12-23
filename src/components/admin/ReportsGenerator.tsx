import React, { useState } from 'react';
import { AttendanceRecord, HomePass, Complaint, Student } from '../../types';
import { FileSpreadsheet, Download, Printer, Filter, Calendar, CheckCircle2 } from 'lucide-react';

interface ReportsGeneratorProps {
  attendance: AttendanceRecord[];
  homePasses: HomePass[];
  complaints: Complaint[];
  students: Student[];
}

export const ReportsGenerator: React.FC<ReportsGeneratorProps> = ({
  attendance,
  homePasses,
  complaints,
  students
}) => {
  const [reportType, setReportType] = useState<'attendance' | 'homepass' | 'complaints' | 'occupancy'>('attendance');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';

    if (reportType === 'attendance') {
      csvContent += 'Date,Time,Student Name,Register No,Block,Room,Status,Method,Marked By\n';
      attendance.forEach(a => {
        csvContent += `"${a.date}","${a.time}","${a.studentName}","${a.registerNumber}","${a.blockName}","${a.roomNumber}","${a.status}","${a.method}","${a.markedByWardenName}"\n`;
      });
    } else if (reportType === 'homepass') {
      csvContent += 'Pass No,Student Name,Reg No,Type,Reason,Destination,Start Date,End Date,Parent Status,Warden Status,Stage\n';
      homePasses.forEach(p => {
        csvContent += `"${p.passNo}","${p.studentName}","${p.registerNumber}","${p.leaveType}","${p.reason}","${p.destination}","${p.startDate}","${p.endDate}","${p.parentStatus}","${p.wardenStatus}","${p.currentStage}"\n`;
      });
    } else if (reportType === 'complaints') {
      csvContent += 'Ticket No,Student Name,Room,Block,Category,Priority,Status,Description,Logged Date\n';
      complaints.forEach(c => {
        csvContent += `"${c.ticketNo}","${c.studentName}","${c.roomNumber}","${c.blockName}","${c.category}","${c.priority}","${c.status}","${c.description}","${c.createdAt}"\n`;
      });
    } else {
      csvContent += 'Student Name,Reg No,Dept,Year,Block,Room,Bed,Status,Gate Location\n';
      students.forEach(s => {
        csvContent += `"${s.name}","${s.registerNumber}","${s.department}","${s.year}","${s.hostelBlockName}","${s.roomNumber}","${s.bedNumber}","${s.accountStatus}","${s.isInsideHostel ? 'Inside' : 'Outside'}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Hostel_${reportType}_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportNotice(`CSV Report for ${reportType.toUpperCase()} generated & downloaded successfully!`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Administrative Reports & Export Generator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Generate and export official hostel compliance reports for attendance, leave logs, and complaints
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/20"
          >
            <Download className="w-4 h-4" /> Download CSV Report
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-all"
          >
            <Printer className="w-4 h-4" /> Print PDF View
          </button>
        </div>
      </div>

      {exportNotice && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {exportNotice}
        </div>
      )}

      {/* Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { id: 'attendance', label: 'Attendance Audit Logs' },
          { id: 'homepass', label: 'Home Pass & Leave Logs' },
          { id: 'complaints', label: 'Complaints Resolution Log' },
          { id: 'occupancy', label: 'Room Occupancy Master' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setReportType(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border shrink-0 ${
              reportType === tab.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report Data Preview Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
            Live Preview: {reportType.toUpperCase()} Report
          </h3>
          <span className="text-[11px] text-slate-400">
            Total Records: {reportType === 'attendance' ? attendance.length : reportType === 'homepass' ? homePasses.length : reportType === 'complaints' ? complaints.length : students.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          {reportType === 'attendance' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="p-3">Date & Time</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Register No</th>
                  <th className="p-3">Block & Room</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Verified By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {attendance.map(a => (
                  <tr key={a.id}>
                    <td className="p-3 font-medium">{a.date} {a.time}</td>
                    <td className="p-3 font-bold">{a.studentName}</td>
                    <td className="p-3 font-mono">{a.registerNumber}</td>
                    <td className="p-3">{a.blockName} ({a.roomNumber})</td>
                    <td className="p-3 capitalize">{a.method}</td>
                    <td className="p-3 text-slate-500">{a.markedByWardenName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'homepass' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="p-3">Pass No</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Reason & Destination</th>
                  <th className="p-3">Leave Dates</th>
                  <th className="p-3">Parent Approval</th>
                  <th className="p-3">Warden Approval</th>
                  <th className="p-3">Current Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {homePasses.map(p => (
                  <tr key={p.id}>
                    <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{p.passNo}</td>
                    <td className="p-3 font-semibold">{p.studentName} ({p.roomNumber})</td>
                    <td className="p-3">{p.reason} → <strong>{p.destination}</strong></td>
                    <td className="p-3">{p.startDate} to {p.endDate}</td>
                    <td className="p-3 capitalize font-semibold">{p.parentStatus}</td>
                    <td className="p-3 capitalize font-semibold">{p.wardenStatus}</td>
                    <td className="p-3 capitalize font-bold text-indigo-600 dark:text-indigo-400">{p.currentStage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'complaints' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="p-3">Ticket No</th>
                  <th className="p-3">Student & Room</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Logged At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {complaints.map(c => (
                  <tr key={c.id}>
                    <td className="p-3 font-mono font-bold text-rose-600">{c.ticketNo}</td>
                    <td className="p-3">{c.studentName} (Room {c.roomNumber})</td>
                    <td className="p-3 capitalize">{c.category}</td>
                    <td className="p-3 uppercase font-bold text-[10px]">{c.priority}</td>
                    <td className="p-3 capitalize font-semibold">{c.status}</td>
                    <td className="p-3 text-slate-500">{c.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'occupancy' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Register No</th>
                  <th className="p-3">Department & Year</th>
                  <th className="p-3">Hostel Block</th>
                  <th className="p-3">Room & Bed</th>
                  <th className="p-3">Inside/Outside</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map(s => (
                  <tr key={s.id}>
                    <td className="p-3 font-bold">{s.name}</td>
                    <td className="p-3 font-mono">{s.registerNumber}</td>
                    <td className="p-3">{s.department} - {s.year}</td>
                    <td className="p-3">{s.hostelBlockName}</td>
                    <td className="p-3">Room {s.roomNumber} ({s.bedNumber})</td>
                    <td className="p-3 font-semibold">{s.isInsideHostel ? 'Inside' : 'Outside'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
