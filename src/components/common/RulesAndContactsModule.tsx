import React, { useState } from 'react';
import {
  BookOpen,
  Phone,
  Shield,
  Clock,
  AlertTriangle,
  Search,
  CheckCircle2,
  Copy,
  Check,
  Building2,
  PhoneCall,
  Mail,
  User,
  ShieldAlert,
  Info,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface RulesAndContactsModuleProps {
  darkMode?: boolean;
}

interface RuleCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  rules: {
    title: string;
    description: string;
    severity: 'mandatory' | 'important' | 'general';
    timing?: string;
  }[];
}

interface ContactEntry {
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  location: string;
  availability: string;
  isEmergency?: boolean;
}

export const RulesAndContactsModule: React.FC<RulesAndContactsModuleProps> = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'directory' | 'emergency'>('rules');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const ruleCategories: RuleCategory[] = [
    {
      id: 'curfew',
      title: 'Curfew & Gate Timings',
      icon: <Clock className="w-5 h-5 text-amber-500" />,
      description: 'Strict adherence to campus ingress and egress deadlines.',
      rules: [
        {
          title: 'Night Curfew In-Time',
          description: 'All resident students must report back inside hostel premises before 9:30 PM. Late arrivals require Warden written sign-off.',
          severity: 'mandatory',
          timing: '9:30 PM Daily'
        },
        {
          title: 'Morning Gate Opening',
          description: 'Hostel main gates open at 6:00 AM. Early morning movement for sports or academic trips requires prior approval.',
          severity: 'general',
          timing: '6:00 AM Daily'
        },
        {
          title: 'Digital Gate QR Scanning',
          description: 'Every exit and entry must be logged at the security gate by scanning student QR code via the Gate Scanner.',
          severity: 'mandatory'
        }
      ]
    },
    {
      id: 'homepass',
      title: 'Home Pass & Leave Policy',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
      description: 'Process for weekend leaves, local outings, and semester breaks.',
      rules: [
        {
          title: 'Two-Tier Digital Approval',
          description: 'Home pass applications require initial digital consent from verified parent account followed by Block Warden sign-off.',
          severity: 'mandatory'
        },
        {
          title: 'Outing Cutoff Time',
          description: 'Local day outings are permitted between 8:00 AM and 7:00 PM on weekends with valid digital pass.',
          severity: 'important',
          timing: '7:00 PM Return'
        },
        {
          title: 'Unannounced Absence Penalty',
          description: 'Overnight absence without an approved Home Pass is treated as a security breach and reported to university administration.',
          severity: 'mandatory'
        }
      ]
    },
    {
      id: 'discipline',
      title: 'Room & Premises Discipline',
      icon: <ShieldAlert className="w-5 h-5 text-rose-500" />,
      description: 'Maintaining a safe, peaceful, and respectful residential environment.',
      rules: [
        {
          title: 'Quiet Hours & Noise Policy',
          description: 'Strict silent study hours from 10:00 PM to 6:00 AM. Loud music, shouting, or gatherings in corridors are prohibited.',
          severity: 'important',
          timing: '10:00 PM - 6:00 AM'
        },
        {
          title: 'Zero Tolerance Policy',
          description: 'Smoking, alcohol, drugs, or hazardous items are strictly prohibited. Violators face immediate suspension.',
          severity: 'mandatory'
        },
        {
          title: 'Visitor Lounge Access',
          description: 'Outside guests and family members are allowed only in the ground floor visitor lounge until 7:00 PM.',
          severity: 'general',
          timing: 'Until 7:00 PM'
        }
      ]
    },
    {
      id: 'mess',
      title: 'Mess & Dining Ethics',
      icon: <BookOpen className="w-5 h-5 text-indigo-500" />,
      description: 'Schedules and guidelines for hygienic dining hall operations.',
      rules: [
        {
          title: 'Mess Meal Schedules',
          description: 'Breakfast (7:30 - 9:00 AM), Lunch (12:30 - 2:00 PM), Evening Snacks (5:00 - 6:00 PM), Dinner (7:30 - 9:00 PM).',
          severity: 'general',
          timing: 'Fixed Timings'
        },
        {
          title: 'Self-Service & Tray Return',
          description: 'Students must clear their dining trays and deposit utensils at the designated cleaning counter after meals.',
          severity: 'general'
        },
        {
          title: 'Food Wastage Prevention',
          description: 'Take only what you eat. Excessive food waste is monitored to promote sustainable dining practices.',
          severity: 'important'
        }
      ]
    }
  ];

  const emergencyContacts: ContactEntry[] = [
    {
      name: 'Central Security Gate',
      role: 'Chief Security Guard Desk',
      department: 'Campus Security',
      phone: '+1 (555) 019-1100',
      email: 'security@smarthostel.edu',
      location: 'Main Gate Control Room',
      availability: '24/7 Active',
      isEmergency: true
    },
    {
      name: 'Hostel Health Center',
      role: 'Emergency Medical & Ambulance',
      department: 'Healthcare Desk',
      phone: '+1 (555) 911-0022',
      email: 'medical@smarthostel.edu',
      location: 'Block A - Ground Floor Health Hub',
      availability: '24/7 Resident Doctor',
      isEmergency: true
    },
    {
      name: 'Anti-Ragging Helpline',
      role: 'Student Welfare Cell',
      department: 'Disciplinary Committee',
      phone: '+1 (555) 080-8899',
      email: 'antiragging@smarthostel.edu',
      location: 'Admin Building Room 102',
      availability: '24/7 Confidential Line',
      isEmergency: true
    }
  ];

  const staffDirectory: ContactEntry[] = [
    {
      name: 'Dr. Arthur Pendelton',
      role: 'Chief Hostel Warden',
      department: 'Hostel Administration',
      phone: '+1 (555) 019-2834',
      email: 'admin@smarthostel.edu',
      location: 'Chief Warden Office - Admin Wing',
      availability: '9:00 AM - 5:00 PM (Mon-Sat)'
    },
    {
      name: 'Marcus Vance',
      role: 'Block Warden - Alpha Block',
      department: 'Alpha Block Management',
      phone: '+1 (555) 014-9988',
      email: 'warden.alpha@smarthostel.edu',
      location: 'Block Alpha Room G-01',
      availability: 'Resident Warden (24 Hours)'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Block Warden - Beta Block',
      department: 'Beta Block Management',
      phone: '+1 (555) 018-7733',
      email: 'warden.beta@smarthostel.edu',
      location: 'Block Beta Room G-02',
      availability: 'Resident Warden (24 Hours)'
    },
    {
      name: 'Maintenance Support Hub',
      role: 'Electrical & Plumbing Desk',
      department: 'Facilities Management',
      phone: '+1 (555) 012-4455',
      email: 'maintenance@smarthostel.edu',
      location: 'Basement Service Room',
      availability: '8:00 AM - 8:00 PM Daily'
    }
  ];

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  const filteredCategories = ruleCategories.map(cat => ({
    ...cat,
    rules: cat.rules.filter(r =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat =>
    selectedCategory === 'all' ? cat.rules.length > 0 : cat.id === selectedCategory && cat.rules.length > 0
  );

  const filteredDirectory = [...emergencyContacts, ...staffDirectory].filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-serif italic font-medium dark:text-white text-slate-900">KAHE University Hostel Directory & Rules</h1>
                <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase font-bold rounded-md bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/30">
                  Official Policy
                </span>
              </div>
              <p className="text-xs mt-1 dark:text-[#8E9299] text-slate-500">
                Resident guidelines, safety protocols, and emergency campus contacts
              </p>
            </div>
          </div>

          {/* Quick Action Tabs */}
          <div className="flex p-1 rounded-2xl border dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] border-slate-200">
            <button
              onClick={() => setActiveTab('rules')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'rules'
                  ? 'bg-[#C5A059] text-slate-950 shadow-md'
                  : 'dark:text-[#8E9299] text-slate-600 dark:hover:text-white hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Hostel Rules
            </button>
            <button
              onClick={() => setActiveTab('directory')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'directory'
                  ? 'bg-[#C5A059] text-slate-950 shadow-md'
                  : 'dark:text-[#8E9299] text-slate-600 dark:hover:text-white hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Staff Directory
            </button>
            <button
              onClick={() => setActiveTab('emergency')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'emergency'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-rose-500 dark:hover:bg-rose-500/10 hover:bg-rose-50'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" /> Emergency Contacts
            </button>
          </div>
        </div>

        {/* Search & Sub-Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 pt-5 border-t border-dashed dark:border-slate-700/50 border-slate-200">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={activeTab === 'rules' ? 'Search hostel rules or policies...' : 'Search staff or emergency contacts...'}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
            />
          </div>

          {activeTab === 'rules' && (
            <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 text-xs rounded-xl border font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]'
                    : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] border-slate-200 dark:text-slate-400 text-slate-600'
                }`}
              >
                All Policies
              </button>
              {ruleCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 text-xs rounded-xl border font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]'
                      : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] border-slate-200 dark:text-slate-400 text-slate-600'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'rules' && (
        <div className="space-y-6">
          {filteredCategories.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200">
              <BookOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <p className="text-sm font-semibold dark:text-white text-slate-900">No matching rules found</p>
              <p className="text-xs text-slate-500 mt-1">Try tweaking your search term or select "All Policies"</p>
            </div>
          ) : (
            filteredCategories.map(category => (
              <div
                key={category.id}
                className="p-6 rounded-3xl border transition-all dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b dark:border-slate-700/40 border-slate-200">
                  <div className="p-2.5 rounded-xl dark:bg-slate-800/80 bg-slate-100 border dark:border-slate-700 border-slate-200">
                    {category.icon}
                  </div>
                  <div>
                    <h2 className="text-base font-serif italic font-semibold dark:text-white text-slate-900">{category.title}</h2>
                    <p className="text-xs dark:text-[#8E9299] text-slate-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.rules.map((rule, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border flex flex-col justify-between transition-all hover:border-[#C5A059]/50 dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                            rule.severity === 'mandatory'
                              ? 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                              : rule.severity === 'important'
                              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                              : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                          }`}>
                            {rule.severity}
                          </span>
                          {rule.timing && (
                            <span className="text-[10px] font-mono text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md">
                              {rule.timing}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xs font-bold dark:text-white text-slate-900 mb-1.5 flex items-center gap-1.5">
                          <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                          {rule.title}
                        </h3>
                        <p className="text-xs leading-relaxed dark:text-[#8E9299] text-slate-600">
                          {rule.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Directory Tab */}
      {activeTab === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDirectory.map((contact, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                contact.isEmergency
                  ? 'bg-rose-500/10 border-rose-500/30'
                  : 'dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl ${
                      contact.isEmergency
                        ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30'
                        : 'bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30'
                    }`}>
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold dark:text-white text-slate-900">{contact.name}</h3>
                      <p className="text-xs font-medium text-[#C5A059]">{contact.role}</p>
                      <p className="text-[11px] dark:text-slate-400 text-slate-500">{contact.department}</p>
                    </div>
                  </div>
                  {contact.isEmergency && (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold text-rose-500 bg-rose-500/20 rounded-md border border-rose-500/30 animate-pulse">
                      24/7 Helpline
                    </span>
                  )}
                </div>

                <div className="space-y-2 p-3.5 rounded-2xl text-xs mb-4 dark:bg-[#0F1115] bg-slate-50">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Office Location:</span>
                    <span className="font-medium dark:text-white text-slate-900">{contact.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Availability:</span>
                    <span className="font-medium text-emerald-500">{contact.availability}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Official Email:</span>
                    <span className="font-mono dark:text-slate-300 text-slate-700">{contact.email}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleCopyPhone(contact.phone)}
                  className="flex-1 py-2 px-3 rounded-xl dark:bg-[#1F232A] bg-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 border dark:border-[#2A2D35] border-slate-300 dark:text-white text-slate-900 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                >
                  {copiedPhone === contact.phone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy Number
                    </>
                  )}
                </button>
                <a
                  href={`tel:${contact.phone}`}
                  className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-[#C5A059]/20"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Call
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Emergency Tab */}
      {activeTab === 'emergency' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-rose-950/30 border border-rose-500/40 text-rose-200">
            <div className="flex items-center gap-3 mb-2">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
              <h2 className="text-lg font-serif italic font-bold text-white">Campus Emergency Support Desk</h2>
            </div>
            <p className="text-xs leading-relaxed text-rose-200/80">
              For immediate medical emergencies, fire alerts, security threats, or critical block assistance, reach out directly to our 24/7 hotlines below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#16191E] border border-rose-500/30 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400 w-fit mb-3 border border-rose-500/20">
                    <PhoneCall className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white">{contact.name}</h3>
                  <p className="text-xs text-rose-400 font-semibold">{contact.role}</p>
                  <p className="text-xs text-slate-400 mt-2">{contact.location}</p>
                </div>

                <div className="space-y-2">
                  <a
                    href={`tel:${contact.phone}`}
                    className="w-full py-3 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20"
                  >
                    <PhoneCall className="w-4 h-4" /> Dial {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
