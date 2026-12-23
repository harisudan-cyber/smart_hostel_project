import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Plus,
  Search,
  X
} from 'lucide-react';
import { MaintenanceRequest } from '../../types';
import { hmsApi } from '../../services/api';


interface MaintenanceModuleProps {
  role?: string;
  darkMode?: boolean;
}

export const MaintenanceModule: React.FC<MaintenanceModuleProps> = ({
  role = 'student'
}) => {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Ticket State
  const [category, setCategory] = useState<'electrical' | 'plumbing' | 'furniture' | 'internet' | 'cleaning' | 'room'>('plumbing');
  const [description, setDescription] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [blockName, setBlockName] = useState('Alpha Block (Boys)');

  useEffect(() => {
    hmsApi.getMaintenance().then(setRequests).catch(err => console.error('Failed to load maintenance requests:', err));
  }, []);

  const filteredRequests = requests.filter(r => {
    const matchesSearch = r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.blockName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !roomNumber.trim()) return;

    try {
      const newTicket = await hmsApi.addMaintenanceRequest({
        category,
        description: description.trim(),
        blockName,
        roomNumber: roomNumber.trim(),
        reportedBy: 'Resident Student'
      });
      setRequests([newTicket, ...requests]);
    } catch (err) {
      console.error('Failed to create maintenance ticket:', err);
    }

    setDescription('');
    setRoomNumber('');
    setIsModalOpen(false);
  };

  const handleUpdateStatus = async (id: string, newStatus: 'in_progress' | 'completed') => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: newStatus } : r));
    try {
      await hmsApi.updateMaintenanceRequest(id, { status: newStatus });
    } catch (err) {
      console.error('Failed to update maintenance status:', err);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
              <Wrench className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-serif italic font-medium dark:text-white text-slate-900">Hostel Facilities & Maintenance</h1>
              <p className="text-xs mt-1 dark:text-[#8E9299] text-slate-500">
                Report plumbing, electrical, or carpentry issues and track resolution status
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-[#C5A059]/20 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Log Maintenance Ticket
          </button>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-5 border-t border-dashed dark:border-slate-700/50 border-slate-200">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by room, block or description..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'reported', 'assigned', 'in_progress', 'completed'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-2 text-xs rounded-xl border font-semibold capitalize whitespace-nowrap transition-all ${
                  statusFilter === st
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]'
                    : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] border-slate-200 dark:text-slate-400 text-slate-600'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRequests.length === 0 ? (
          <div className="col-span-full p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200">
            <Wrench className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-sm font-semibold dark:text-white text-slate-900">No maintenance tickets found</p>
            <p className="text-xs text-slate-500 mt-1">All facilities running smoothly!</p>
          </div>
        ) : (
          filteredRequests.map(req => (
            <div
              key={req.id}
              className="p-5 rounded-3xl border transition-all flex flex-col justify-between dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md font-bold">
                    {req.id}
                  </span>
                  <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                    req.status === 'completed'
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                      : req.status === 'in_progress' || req.status === 'assigned'
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                      : 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                  }`}>
                    {req.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-xs mb-3 font-semibold dark:text-white text-slate-900">
                  {req.description}
                </p>

                <div className="p-3 rounded-2xl text-xs space-y-1.5 mb-4 dark:bg-[#0F1115] bg-slate-50">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Location:</span>
                    <span className="font-semibold dark:text-white text-slate-900">{req.blockName} • Room {req.roomNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Category:</span>
                    <span className="capitalize font-medium text-[#C5A059]">{req.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Reported By:</span>
                    <span className="font-medium dark:text-slate-300 text-slate-700">{req.reportedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Date:</span>
                    <span className="font-mono dark:text-slate-300 text-slate-700">{req.reportedAt}</span>
                  </div>
                </div>
              </div>

              {(role === 'admin' || role === 'warden') && req.status !== 'completed' && (
                <div className="flex gap-2">
                  {req.status === 'reported' && (
                    <button
                      onClick={() => handleUpdateStatus(req.id, 'in_progress')}
                      className="flex-1 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 font-bold text-xs border border-amber-500/30 transition-all"
                    >
                      Assign Staff
                    </button>
                  )}
                  <button
                    onClick={() => handleUpdateStatus(req.id, 'completed')}
                    className="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs transition-all shadow-md"
                  >
                    Mark Resolved
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Log Ticket Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="rounded-3xl max-w-md w-full p-6 border shadow-2xl dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900">
            <div className="flex items-center justify-between pb-4 border-b dark:border-slate-700/50 border-slate-200 mb-4">
              <h3 className="font-serif italic text-lg font-bold">Log Maintenance Ticket</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                >
                  <option value="plumbing">Plumbing & Water</option>
                  <option value="electrical">Electrical & Lighting</option>
                  <option value="furniture">Furniture & Carpentry</option>
                  <option value="internet">WiFi & Internet</option>
                  <option value="cleaning">Cleaning & Hygiene</option>
                  <option value="room">Room Fixtures</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Hostel Block</label>
                  <select
                    value={blockName}
                    onChange={e => setBlockName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                  >
                    <option value="Alpha Block (Boys)">Alpha Block (Boys)</option>
                    <option value="Beta Block (Girls)">Beta Block (Girls)</option>
                    <option value="Gamma Block (Boys)">Gamma Block (Boys)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Room Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. A-101"
                    value={roomNumber}
                    onChange={e => setRoomNumber(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Description of Issue</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the issue in detail..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-[#C5A059] text-slate-950 hover:bg-[#b08d48] transition-all flex items-center gap-1.5"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
