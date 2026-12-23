import React, { useState } from 'react';
import { HomePass, UserRole } from '../../types';
import { FileKey2, Search, CheckCircle2, XCircle, Clock, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

interface HomePassModuleProps {
  homePasses: HomePass[];
  role: UserRole;
  onUpdatePass: (id: string, updates: Partial<HomePass>) => Promise<void>;
  onOpenApplyModal?: () => void;
}

export const HomePassModule: React.FC<HomePassModuleProps> = ({
  homePasses,
  role,
  onUpdatePass,
  onOpenApplyModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');

  const filteredPasses = homePasses.filter(p => {
    const matchesSearch =
      p.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.passNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === 'all' || p.currentStage === stageFilter;
    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <FileKey2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-medium dark:text-white text-slate-900 flex items-center gap-2">
              Digital Home Pass & Leave Approval Hub
            </h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
              Automated parent consent, warden sign-off, gate departure timestamps, and return verification
            </p>
          </div>
        </div>

        {role === 'student' && onOpenApplyModal && (
          <button
            onClick={onOpenApplyModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs transition-all shadow-md shrink-0"
          >
            <FileKey2 className="w-4 h-4" /> Apply New Pass +
          </button>
        )}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student name, pass #, or destination..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
          />
        </div>

        <select
          value={stageFilter}
          onChange={e => setStageFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059] shrink-0"
        >
          <option value="all">All Approval Stages</option>
          <option value="parent_review">Pending Parent Consent</option>
          <option value="warden_review">Pending Warden Review</option>
          <option value="approved">Approved & Ready</option>
          <option value="departed">Departed Campus</option>
          <option value="returned">Returned & Signed In</option>
          <option value="rejected">Rejected Passes</option>
        </select>
      </div>

      {/* Cards List */}
      <div className="space-y-4">
        {filteredPasses.length === 0 ? (
          <div className="p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 text-slate-400 text-xs">
            No home passes found matching your criteria.
          </div>
        ) : (
          filteredPasses.map(pass => (
            <div
              key={pass.id}
              className="p-5 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b dark:border-[#2A2D35] border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm dark:text-white text-slate-900">{pass.studentName}</span>
                  <span className="text-xs text-slate-500 font-mono">({pass.registerNumber} • Room {pass.roomNumber})</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-2.5 py-1 rounded-lg">
                    Pass #{pass.passNo}
                  </span>
                  <span className="capitalize text-[11px] font-bold px-2.5 py-1 rounded-full dark:bg-[#0F1115] bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-[#2A2D35] border-slate-200">
                    {pass.currentStage.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs dark:text-slate-300 text-slate-600">
                <div className="p-3 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase tracking-wider mb-1">Leave Category & Reason</span>
                  <strong className="dark:text-white text-slate-800 capitalize">{pass.leaveType.replace('_', ' ')}</strong> - {pass.reason}
                </div>

                <div className="p-3 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase tracking-wider mb-1">Destination</span>
                  <strong className="dark:text-white text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> {pass.destination}
                  </strong>
                </div>

                <div className="p-3 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase tracking-wider mb-1">Duration Window</span>
                  <strong className="dark:text-white text-slate-800">{pass.startDate} to {pass.endDate}</strong>
                </div>
              </div>

              {/* Status Pills */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t dark:border-[#2A2D35] border-slate-100 text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] dark:text-slate-300 text-slate-600">
                    Parent: <strong className="capitalize text-emerald-500">{pass.parentStatus}</strong>
                  </span>
                  <span className="text-[11px] dark:text-slate-300 text-slate-600">
                    Warden: <strong className="capitalize text-[#C5A059]">{pass.wardenStatus}</strong>
                  </span>
                </div>

                {/* Quick Action Buttons for Roles */}
                <div className="flex items-center gap-2">
                  {role === 'parent' && pass.parentStatus === 'pending' && (
                    <>
                      <button
                        onClick={() => onUpdatePass(pass.id, { parentStatus: 'approved' })}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors"
                      >
                        Grant Parent Consent
                      </button>
                      <button
                        onClick={() => onUpdatePass(pass.id, { parentStatus: 'rejected' })}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors"
                      >
                        Decline
                      </button>
                    </>
                  )}

                  {(role === 'warden' || role === 'admin') && pass.wardenStatus === 'pending' && (
                    <>
                      <button
                        onClick={() => onUpdatePass(pass.id, { wardenStatus: 'approved', currentStage: 'approved' })}
                        className="px-3 py-1.5 rounded-lg bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs transition-colors"
                      >
                        Grant Warden Approval
                      </button>
                      <button
                        onClick={() => onUpdatePass(pass.id, { wardenStatus: 'rejected', currentStage: 'rejected' })}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors"
                      >
                        Reject Pass
                      </button>
                    </>
                  )}

                  {(role === 'warden' || role === 'admin') && pass.currentStage === 'approved' && (
                    <button
                      onClick={() => onUpdatePass(pass.id, { currentStage: 'departed', gateCheckOutTime: new Date().toLocaleTimeString() })}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors"
                    >
                      Sign Out at Gate (Departed)
                    </button>
                  )}

                  {(role === 'warden' || role === 'admin') && pass.currentStage === 'departed' && (
                    <button
                      onClick={() => onUpdatePass(pass.id, { currentStage: 'returned', gateCheckInTime: new Date().toLocaleTimeString() })}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                    >
                      Sign In at Gate (Returned)
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
