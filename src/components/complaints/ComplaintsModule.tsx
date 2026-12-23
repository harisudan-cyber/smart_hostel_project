import React, { useState } from 'react';
import { Complaint, UserRole } from '../../types';
import { AlertCircle, Search, CheckCircle2, Clock, Wrench, ShieldAlert } from 'lucide-react';

interface ComplaintsModuleProps {
  complaints: Complaint[];
  role: UserRole;
  onUpdateComplaint: (id: string, updates: Partial<Complaint>) => Promise<void>;
  onOpenComplaintModal?: () => void;
}

export const ComplaintsModule: React.FC<ComplaintsModuleProps> = ({
  complaints,
  role,
  onUpdateComplaint,
  onOpenComplaintModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [resolutionNote, setResolutionNote] = useState<{ [ticketId: string]: string }>({});

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch =
      c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.ticketNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/30">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-medium dark:text-white text-slate-900 flex items-center gap-2">
              Maintenance Complaints & Service Desk
            </h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
              Log room issues, electrical failures, plumbing repairs, and track maintenance resolution
            </p>
          </div>
        </div>

        {role === 'student' && onOpenComplaintModal && (
          <button
            onClick={onOpenComplaintModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-all shadow-md shrink-0"
          >
            <AlertCircle className="w-4 h-4" /> Submit Ticket +
          </button>
        )}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student, ticket # or issue description..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059] shrink-0"
        >
          <option value="all">All Ticket Statuses</option>
          <option value="pending">Pending Assignment</option>
          <option value="in_progress">In Progress / Under Repair</option>
          <option value="resolved">Resolved & Closed</option>
          <option value="rejected">Declined</option>
        </select>
      </div>

      {/* Complaints List */}
      <div className="space-y-3">
        {filteredComplaints.length === 0 ? (
          <div className="p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 text-slate-400 text-xs">
            No maintenance tickets found matching your filter.
          </div>
        ) : (
          filteredComplaints.map(cmp => (
            <div
              key={cmp.id}
              className="p-5 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b dark:border-[#2A2D35] border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm dark:text-white text-slate-900">{cmp.studentName}</span>
                  <span className="text-xs text-slate-500 font-medium">(Room {cmp.roomNumber} • {cmp.blockName})</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-rose-500 bg-rose-500/10 border border-rose-500/30 px-2.5 py-1 rounded-lg">
                    {cmp.ticketNo}
                  </span>
                  <span className="uppercase text-[10px] font-extrabold px-2 py-0.5 rounded-full dark:bg-[#0F1115] bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-[#2A2D35] border-slate-200">
                    {cmp.priority} Priority
                  </span>
                  <span className="capitalize text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
                    {cmp.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="text-xs dark:text-slate-300 text-slate-700 leading-relaxed">
                <p className="font-semibold dark:text-white text-slate-900 mb-1">
                  Category: <span className="capitalize text-[#C5A059]">{cmp.category}</span>
                </p>
                <p>{cmp.description}</p>
              </div>

              {cmp.response && (
                <div className="p-3.5 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 text-xs dark:text-slate-300 text-slate-600">
                  <strong className="dark:text-white text-slate-900 block mb-0.5">Warden / Admin Response:</strong>
                  {cmp.response}
                </div>
              )}

              {/* Resolution Controls for Warden / Admin */}
              {(role === 'admin' || role === 'warden') && cmp.status !== 'resolved' && (
                <div className="pt-3 border-t dark:border-[#2A2D35] border-slate-100 flex flex-col sm:flex-row items-center gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Add resolution notes..."
                    value={resolutionNote[cmp.id] || ''}
                    onChange={e => setResolutionNote({ ...resolutionNote, [cmp.id]: e.target.value })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        onUpdateComplaint(cmp.id, {
                          status: 'in_progress',
                          response: resolutionNote[cmp.id] || 'Assigned to technician'
                        })
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() =>
                        onUpdateComplaint(cmp.id, {
                          status: 'resolved',
                          response: resolutionNote[cmp.id] || 'Issue inspected and resolved'
                        })
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                    >
                      Mark Resolved
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
