import React, { useState, useEffect } from 'react';
import {
  Megaphone,
  Bell,
  Search,
  Pin,
  User,
  Plus,
  Send,
  X
} from 'lucide-react';
import { Announcement } from '../../types';
import { hmsApi } from '../../services/api';


interface AnnouncementsModuleProps {
  role?: string;
  darkMode?: boolean;
}

export const AnnouncementsModule: React.FC<AnnouncementsModuleProps> = ({
  role = 'student'
}) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [isCreating, setIsCreating] = useState(false);

  // New Announcement Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<'info' | 'warning' | 'urgent'>('info');
  const [targetAudience, setTargetAudience] = useState<'all' | 'students' | 'wardens' | 'parents'>('all');

  useEffect(() => {
    hmsApi.getAnnouncements().then(setAnnouncements).catch(err => console.error('Failed to load announcements:', err));
  }, []);

  const filteredAnnouncements = announcements.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      const newNotice = await hmsApi.createAnnouncement({
        title: title.trim(),
        content: content.trim(),
        priority,
        authorName: role === 'admin' ? 'Hostel Administration' : 'Block Warden Desk',
        isPinned: priority === 'urgent',
        targetAudience
      });
      setAnnouncements([newNotice, ...announcements]);
    } catch (err) {
      console.error('Failed to create announcement:', err);
    }

    setTitle('');
    setContent('');
    setIsCreating(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
              <Megaphone className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-serif italic font-medium dark:text-white text-slate-900">KAHE University Notice Board</h1>
              <p className="text-xs mt-1 dark:text-[#8E9299] text-slate-500">
                Official circulars, urgent maintenance updates, and campus event broadcasts
              </p>
            </div>
          </div>

          {(role === 'admin' || role === 'warden') && (
            <button
              onClick={() => setIsCreating(true)}
              className="px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-[#C5A059]/20 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" /> Broadcast Notice
            </button>
          )}
        </div>

        {/* Search & Filter */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-5 border-t border-dashed dark:border-slate-700/50 border-slate-200">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search announcements..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'urgent', 'warning', 'info'].map(prio => (
              <button
                key={prio}
                onClick={() => setFilterPriority(prio)}
                className={`px-3 py-2 text-xs rounded-xl border font-semibold capitalize whitespace-nowrap transition-all ${
                  filterPriority === prio
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]'
                    : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] border-slate-200 dark:text-slate-400 text-slate-600'
                }`}
              >
                {prio}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200">
            <Bell className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-sm font-semibold dark:text-white text-slate-900">No announcements found</p>
            <p className="text-xs text-slate-500 mt-1">Check back later for fresh updates</p>
          </div>
        ) : (
          filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              className={`p-6 rounded-3xl border transition-all ${
                item.isPinned || item.priority === 'urgent'
                  ? 'border-[#C5A059] bg-[#C5A059]/5 shadow-lg shadow-[#C5A059]/5'
                  : 'dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  {item.isPinned && (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold text-[#C5A059] bg-[#C5A059]/20 rounded-md border border-[#C5A059]/30 flex items-center gap-1">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                  <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                    item.priority === 'urgent'
                      ? 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                      : item.priority === 'warning'
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                      : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                  }`}>
                    {item.priority}
                  </span>
                </div>
                <span className="text-[11px] font-mono dark:text-slate-400 text-slate-500">
                  {item.createdAt}
                </span>
              </div>

              <h2 className="text-base font-bold dark:text-white text-slate-900 mb-2">{item.title}</h2>
              <p className="text-xs leading-relaxed mb-4 dark:text-slate-300 text-slate-700">
                {item.content}
              </p>

              <div className="pt-3 border-t flex items-center justify-between text-[11px] dark:border-slate-800 dark:text-slate-400 border-slate-100 text-slate-500">
                <span className="flex items-center gap-1.5 font-medium">
                  <User className="w-3.5 h-3.5 text-[#C5A059]" /> {item.authorName}
                </span>
                <span className="capitalize">Audience: {item.targetAudience}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Broadcast Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="rounded-3xl max-w-lg w-full p-6 border shadow-2xl dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900">
            <div className="flex items-center justify-between pb-4 border-b dark:border-slate-700/50 border-slate-200 mb-4">
              <h3 className="font-serif italic text-lg font-bold">Broadcast New Notice</h3>
              <button onClick={() => setIsCreating(false)} className="p-1 rounded-lg dark:hover:bg-slate-800 hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Notice Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Scheduled Water Maintenance Block Alpha"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Priority</label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                  >
                    <option value="info">General Info</option>
                    <option value="warning">Important Warning</option>
                    <option value="urgent">Urgent Alert</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Target Audience</label>
                  <select
                    value={targetAudience}
                    onChange={e => setTargetAudience(e.target.value as any)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                  >
                    <option value="all">Everyone</option>
                    <option value="students">Students Only</option>
                    <option value="wardens">Staff & Wardens</option>
                    <option value="parents">Parents</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 dark:text-slate-300 text-slate-700">Notice Content</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detailed instructions or information..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 text-xs font-semibold dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-[#C5A059] text-slate-950 hover:bg-[#b08d48] transition-all flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
