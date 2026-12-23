import React, { useState, useRef } from 'react';
import { LostItem, LostItemCategory, UserRole } from '../../types';
import {
  PackageSearch,
  Plus,
  Search,
  Camera,
  Upload,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  UserCheck,
  X,
  Phone,
  Tag,
  MapPin,
  Calendar,
  FileCheck,
  RotateCcw,
  Eye,
  Trash2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface LostAndFoundModuleProps {
  lostItems: LostItem[];
  currentUserRole: UserRole;
  currentUserId: string;
  currentUserName: string;
  currentUserPhone?: string;
  onAddLostItem: (item: Omit<LostItem, 'id' | 'dateReported' | 'status'>) => Promise<void>;
  onSubmitClaim: (
    id: string,
    claim: {
      claimedByStudentId: string;
      claimedByStudentName: string;
      claimedByRegisterNo: string;
      claimedByPhone: string;
      proofPhoto: string;
      proofDescription: string;
    }
  ) => Promise<void>;
  onVerifyHandover: (
    id: string,
    verification: {
      wardenRemark?: string;
      handedOverByWardenName: string;
    }
  ) => Promise<void>;
  onDeleteLostItem?: (id: string) => Promise<void>;
}

export const LostAndFoundModule: React.FC<LostAndFoundModuleProps> = ({
  lostItems,
  currentUserRole,
  currentUserId,
  currentUserName,
  currentUserPhone = '+91 98765 43210',
  onAddLostItem,
  onSubmitClaim,
  onVerifyHandover,
  onDeleteLostItem
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'found' | 'lost' | 'pending_verification' | 'handed_over'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedItemForClaim, setSelectedItemForClaim] = useState<LostItem | null>(null);
  const [selectedItemForInspection, setSelectedItemForInspection] = useState<LostItem | null>(null);

  // Form State - Report Item
  const [reportType, setReportType] = useState<'found' | 'lost'>('found');
  const [itemTitle, setItemTitle] = useState('');
  const [category, setCategory] = useState<LostItemCategory>('electronics');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [blockName, setBlockName] = useState('Central Hostel');
  const [itemPhoto, setItemPhoto] = useState<string>('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  // Form State - Claim Item
  const [claimStudentName, setClaimStudentName] = useState(currentUserName || '');
  const [claimRegisterNo, setClaimRegisterNo] = useState('CS2024-8841');
  const [claimPhone, setClaimPhone] = useState(currentUserPhone || '');
  const [proofPhoto, setProofPhoto] = useState<string>('');
  const [proofDescription, setProofDescription] = useState('');
  const [isSubmittingClaim, setIsSubmittingClaim] = useState(false);

  // Form State - Handover Verification
  const [wardenRemark, setWardenRemark] = useState('');
  const [isSubmittingHandover, setIsSubmittingHandover] = useState(false);

  // Camera Capture logic
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraTarget, setCameraTarget] = useState<'report' | 'claim' | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const startCamera = async (target: 'report' | 'claim') => {
    setCameraTarget(target);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access error or unsupported:', err);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
    setCameraTarget(null);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        if (cameraTarget === 'report') {
          setItemPhoto(dataUrl);
        } else if (cameraTarget === 'claim') {
          setProofPhoto(dataUrl);
        }
      }
    }
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'report' | 'claim') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          if (target === 'report') setItemPhoto(reader.result);
          if (target === 'claim') setProofPhoto(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Filter Items
  const filteredItems = lostItems.filter(item => {
    const matchesSearch =
      item.itemTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.locationFoundOrLost.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reportedBy.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    let matchesFilter = true;
    if (activeFilter === 'found') matchesFilter = item.itemType === 'found';
    if (activeFilter === 'lost') matchesFilter = item.itemType === 'lost';
    if (activeFilter === 'pending_verification') matchesFilter = item.status === 'claim_submitted';
    if (activeFilter === 'handed_over') matchesFilter = item.status === 'handed_over';

    return matchesSearch && matchesCategory && matchesFilter;
  });

  const pendingClaimsCount = lostItems.filter(i => i.status === 'claim_submitted').length;

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemTitle.trim() || !location.trim() || !description.trim()) return;

    setIsSubmittingReport(true);
    await onAddLostItem({
      itemTitle,
      category,
      description,
      locationFoundOrLost: location,
      itemType: reportType,
      itemPhoto: itemPhoto || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=400&auto=format&fit=crop&q=80',
      reportedBy: currentUserName || 'KAHE Resident',
      reporterRole: currentUserRole,
      reporterId: currentUserId || 'usr_101',
      reporterContact: currentUserPhone,
      blockName
    });

    setIsSubmittingReport(false);
    setIsReportModalOpen(false);
    setItemTitle('');
    setDescription('');
    setLocation('');
    setItemPhoto('');
  };

  const handleClaimSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForClaim || !proofPhoto || !proofDescription.trim()) return;

    setIsSubmittingClaim(true);
    await onSubmitClaim(selectedItemForClaim.id, {
      claimedByStudentId: currentUserId || 'std_101',
      claimedByStudentName: claimStudentName,
      claimedByRegisterNo: claimRegisterNo,
      claimedByPhone: claimPhone,
      proofPhoto,
      proofDescription
    });

    setIsSubmittingClaim(false);
    setSelectedItemForClaim(null);
    setProofPhoto('');
    setProofDescription('');
  };

  const handleHandoverSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForInspection) return;

    setIsSubmittingHandover(true);
    await onVerifyHandover(selectedItemForInspection.id, {
      wardenRemark,
      handedOverByWardenName: currentUserName || 'Block Warden'
    });

    setIsSubmittingHandover(false);
    setSelectedItemForInspection(null);
    setWardenRemark('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <PackageSearch className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-serif italic font-medium dark:text-white text-slate-900">
                {currentUserRole === 'warden'
                  ? 'Warden Lost & Found Inspection & Handover Hub'
                  : currentUserRole === 'student'
                  ? 'Student Lost & Found Portal'
                  : 'KAHE University Lost & Found Registry'}
              </h1>
              {pendingClaimsCount > 0 && (
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/30 animate-pulse">
                  {pendingClaimsCount} Pending Handover{pendingClaimsCount > 1 ? 's' : ''}
                </span>
              )}
            </div>
            <p className="text-xs mt-1 dark:text-[#8E9299] text-slate-500 max-w-2xl">
              {currentUserRole === 'warden'
                ? 'Review student photo proofs, compare found belongings, and authorize physical handovers.'
                : 'Report items found across campus, upload photo proof of ownership to claim lost belongings, and receive items from the warden.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsReportModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs shadow-md transition-all shrink-0"
        >
          <Camera className="w-4 h-4" />
          <span>Report Found / Lost Item</span>
        </button>
      </div>

      {/* Control Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Type Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 overflow-x-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-[#C5A059] text-slate-950 shadow-sm'
                : 'dark:text-[#8E9299] text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            All Items ({lostItems.length})
          </button>
          <button
            onClick={() => setActiveFilter('found')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'found'
                ? 'bg-[#C5A059] text-slate-950 shadow-sm'
                : 'dark:text-[#8E9299] text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            Found Items ({lostItems.filter(i => i.itemType === 'found').length})
          </button>
          <button
            onClick={() => setActiveFilter('pending_verification')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all relative ${
              activeFilter === 'pending_verification'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'dark:text-[#8E9299] text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            Pending Handover ({pendingClaimsCount})
          </button>
          <button
            onClick={() => setActiveFilter('handed_over')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeFilter === 'handed_over'
                ? 'bg-emerald-500 text-slate-950 shadow-sm font-bold'
                : 'dark:text-[#8E9299] text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            Handed Over ({lostItems.filter(i => i.status === 'handed_over').length})
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search items, locations..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
          >
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="wallet">Wallet & Cash</option>
            <option value="keys">Keys & Badges</option>
            <option value="documents">Documents & IDs</option>
            <option value="clothing">Clothing & Bags</option>
            <option value="books">Books & Stationery</option>
            <option value="other">Other Items</option>
          </select>
        </div>
      </div>

      {/* Item Grid */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 text-slate-400 text-xs">
          <PackageSearch className="w-10 h-10 mx-auto mb-2 opacity-30 text-[#C5A059]" />
          <p className="font-semibold text-slate-600 dark:text-slate-300">No lost or found items match your criteria.</p>
          <p className="text-[11px] text-slate-400 mt-1">Try resetting filters or report a new item with photo details.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-[#C5A059]/50 transition-all"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-48 bg-slate-900 overflow-hidden">
                  <img
                    src={item.itemPhoto}
                    alt={item.itemTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md ${
                        item.itemType === 'found'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}
                    >
                      {item.itemType === 'found' ? 'Found Item' : 'Missing Item'}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize bg-slate-900/80 text-white border border-slate-700">
                      {item.category}
                    </span>
                  </div>

                  {/* Handover Badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="flex items-center gap-1 font-mono text-[11px] bg-slate-950/80 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-slate-800">
                      <MapPin className="w-3 h-3 text-[#C5A059]" /> {item.locationFoundOrLost}
                    </span>
                    {item.status === 'handed_over' && (
                      <span className="flex items-center gap-1 bg-emerald-500 text-slate-950 font-bold px-2.5 py-1 rounded-lg text-[10px] uppercase shadow-lg">
                        <CheckCircle2 className="w-3 h-3" /> Handed Over
                      </span>
                    )}
                    {item.status === 'claim_submitted' && (
                      <span className="flex items-center gap-1 bg-amber-500 text-slate-950 font-bold px-2.5 py-1 rounded-lg text-[10px] uppercase shadow-lg animate-pulse">
                        <Clock className="w-3 h-3" /> Claim Submitted
                      </span>
                    )}
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-5 space-y-3">
                  <h3 className="font-serif italic text-lg font-medium dark:text-white text-slate-900 line-clamp-1">
                    {item.itemTitle}
                  </h3>
                  <p className="text-xs dark:text-slate-300 text-slate-600 line-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>

                  <div className="pt-2 border-t dark:border-[#2A2D35] border-slate-100 flex items-center justify-between text-[11px] dark:text-[#8E9299] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#C5A059]" /> {item.dateReported}
                    </span>
                    <span>By: {item.reportedBy} ({item.reporterRole})</span>
                  </div>

                  {/* Claim Details if present */}
                  {item.claimedByStudentName && (
                    <div className="p-3 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-semibold text-[#C5A059] text-[11px]">
                        <span className="flex items-center gap-1"><UserCheck className="w-3.5 h-3.5" /> Claimed by Student</span>
                        <span className="font-mono text-[10px] text-slate-400">{item.claimDate}</span>
                      </div>
                      <p className="dark:text-white text-slate-900 font-medium">
                        {item.claimedByStudentName} ({item.claimedByRegisterNo})
                      </p>
                      {item.proofPhoto && (
                        <div className="flex items-center gap-2 pt-1">
                          <img
                            src={item.proofPhoto}
                            alt="Student Proof Photo"
                            className="w-10 h-10 object-cover rounded-lg border border-[#C5A059]/40"
                          />
                          <p className="text-[10px] dark:text-slate-300 text-slate-600 line-clamp-2 italic">
                            "{item.proofDescription}"
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-4 border-t dark:border-[#2A2D35] border-slate-100 dark:bg-[#0F1115] bg-slate-50 flex items-center justify-between gap-2">
                {/* Warden Verification Action */}
                {currentUserRole === 'warden' || currentUserRole === 'admin' ? (
                  <button
                    onClick={() => setSelectedItemForInspection(item)}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Inspect Proof & Handover</span>
                  </button>
                ) : (
                  /* Student Claim Action */
                  item.status === 'handed_over' ? (
                    <span className="w-full text-center text-emerald-500 font-semibold text-xs py-2 flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4" /> Item Handed Over
                    </span>
                  ) : item.status === 'claim_submitted' ? (
                    <span className="w-full text-center text-amber-500 font-semibold text-xs py-2 flex items-center justify-center gap-1">
                      <Clock className="w-4 h-4" /> Claim Under Warden Review
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedItemForClaim(item);
                        setClaimStudentName(currentUserName || '');
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <FileCheck className="w-4 h-4" />
                      <span>Claim Item & Upload Proof Photo</span>
                    </button>
                  )
                )}

                {onDeleteLostItem && (currentUserRole === 'admin' || currentUserRole === 'warden') && (
                  <button
                    onClick={() => onDeleteLostItem(item.id)}
                    className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors shrink-0"
                    title="Delete Record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CAMERA CAPTURE OVERLAY MODAL */}
      {isCameraActive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-[#2A2D35] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif italic font-medium text-lg dark:text-white text-slate-900 flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#C5A059]" /> Snap Live Item / Proof Photo
              </h3>
              <button onClick={stopCamera} className="text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black h-64 flex items-center justify-center border border-slate-800">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <canvas ref={canvasRef} className="hidden" />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={stopCamera}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={capturePhoto}
                className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Camera className="w-4 h-4" /> Take Picture Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: REPORT FOUND / LOST ITEM */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-[#2A2D35] overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-[#2A2D35] flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <div className="flex items-center gap-2 text-[#C5A059] font-serif italic font-medium text-base">
                <PackageSearch className="w-5 h-5" /> Report Found or Missing Item
              </div>
              <button onClick={() => setIsReportModalOpen(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleReportSubmit} className="p-6 space-y-4 text-xs">
              {/* Type Switcher */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Report Category Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReportType('found')}
                    className={`py-2.5 rounded-xl font-bold transition-all border ${
                      reportType === 'found'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
                        : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] text-slate-400'
                    }`}
                  >
                    I Found an Item on Campus
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportType('lost')}
                    className={`py-2.5 rounded-xl font-bold transition-all border ${
                      reportType === 'lost'
                        ? 'bg-rose-500/20 text-rose-400 border-rose-500/50'
                        : 'dark:bg-[#0F1115] bg-slate-100 dark:border-[#2A2D35] text-slate-400'
                    }`}
                  >
                    I Lost an Item (Missing)
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Item Title / Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fastrack Black Watch, HP Blue Pen Drive"
                  value={itemTitle}
                  onChange={e => setItemTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as LostItemCategory)}
                    className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="electronics">Electronics</option>
                    <option value="wallet">Wallet & Cash</option>
                    <option value="keys">Keys & Badges</option>
                    <option value="documents">Documents & IDs</option>
                    <option value="clothing">Clothing & Bags</option>
                    <option value="books">Books & Stationery</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Location Found / Lost *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Library 1st Floor, Mess 2"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Item Description & Identification Marks *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Color, brand name, scratch marks, key ring design..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              {/* PHOTO CAPTURE / UPLOAD */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Item Photo (Take Picture or Upload) *
                </label>
                {itemPhoto ? (
                  <div className="relative rounded-2xl overflow-hidden border border-[#C5A059] h-36 bg-black flex items-center justify-center">
                    <img src={itemPhoto} alt="Captured Item" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setItemPhoto('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white shadow-md hover:bg-rose-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera('report')}
                      className="p-4 rounded-2xl border border-dashed dark:border-[#2A2D35] border-slate-300 dark:bg-[#0F1115] bg-slate-50 flex flex-col items-center justify-center gap-1 hover:border-[#C5A059] transition-all text-slate-400 hover:text-[#C5A059]"
                    >
                      <Camera className="w-5 h-5" />
                      <span className="font-semibold text-[11px]">Take Photo with Camera</span>
                    </button>

                    <label className="p-4 rounded-2xl border border-dashed dark:border-[#2A2D35] border-slate-300 dark:bg-[#0F1115] bg-slate-50 flex flex-col items-center justify-center gap-1 hover:border-[#C5A059] transition-all text-slate-400 hover:text-[#C5A059] cursor-pointer">
                      <Upload className="w-5 h-5" />
                      <span className="font-semibold text-[11px]">Upload Image File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => handleFileUpload(e, 'report')}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingReport}
                  className="px-6 py-2.5 bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold rounded-xl transition-colors shadow-md"
                >
                  {isSubmittingReport ? 'Submitting...' : 'Post Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: STUDENT SUBMIT OWNERSHIP PROOF */}
      {selectedItemForClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-[#2A2D35] overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-[#2A2D35] flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <div className="flex items-center gap-2 text-[#C5A059] font-serif italic font-medium text-base">
                <FileCheck className="w-5 h-5" /> Claim Item & Upload Ownership Proof
              </div>
              <button onClick={() => setSelectedItemForClaim(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleClaimSubmit} className="p-6 space-y-4 text-xs">
              <div className="p-3 rounded-2xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div className="text-[11px]">
                  <p className="font-bold text-[#C5A059]">Item: {selectedItemForClaim.itemTitle}</p>
                  <p className="dark:text-slate-300 text-slate-700">
                    To claim this item, please upload proof photo (purchase receipt, photo of item, matching box) and describe unique identifying details.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Student Name</label>
                  <input
                    type="text"
                    required
                    value={claimStudentName}
                    onChange={e => setClaimStudentName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Register No.</label>
                  <input
                    type="text"
                    required
                    value={claimRegisterNo}
                    onChange={e => setClaimRegisterNo(e.target.value)}
                    className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Contact Phone Number</label>
                <input
                  type="text"
                  required
                  value={claimPhone}
                  onChange={e => setClaimPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900"
                />
              </div>

              {/* PROOF PHOTO UPLOAD / SNAPSHOT */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Upload Photo Proof of Ownership *
                </label>
                {proofPhoto ? (
                  <div className="relative rounded-2xl overflow-hidden border border-[#C5A059] h-36 bg-black flex items-center justify-center">
                    <img src={proofPhoto} alt="Captured Proof" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setProofPhoto('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white shadow-md hover:bg-rose-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera('claim')}
                      className="p-4 rounded-2xl border border-dashed dark:border-[#2A2D35] border-slate-300 dark:bg-[#0F1115] bg-slate-50 flex flex-col items-center justify-center gap-1 hover:border-[#C5A059] transition-all text-slate-400 hover:text-[#C5A059]"
                    >
                      <Camera className="w-5 h-5" />
                      <span className="font-semibold text-[11px]">Take Proof Photo</span>
                    </button>

                    <label className="p-4 rounded-2xl border border-dashed dark:border-[#2A2D35] border-slate-300 dark:bg-[#0F1115] bg-slate-50 flex flex-col items-center justify-center gap-1 hover:border-[#C5A059] transition-all text-slate-400 hover:text-[#C5A059] cursor-pointer">
                      <Upload className="w-5 h-5" />
                      <span className="font-semibold text-[11px]">Upload Proof Receipt/Pic</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => handleFileUpload(e, 'claim')}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Proof Description / Unique Identifiers *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Provide serial numbers, specific wallpaper/stickers, or purchase invoice details..."
                  value={proofDescription}
                  onChange={e => setProofDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedItemForClaim(null)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingClaim || !proofPhoto}
                  className="px-6 py-2.5 bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold rounded-xl transition-colors shadow-md disabled:opacity-50"
                >
                  {isSubmittingClaim ? 'Submitting Claim...' : 'Submit Claim to Warden'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: WARDEN INSPECT PROOF & HANDOVER */}
      {selectedItemForInspection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-[#2A2D35] overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-[#2A2D35] flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <div className="flex items-center gap-2 text-[#C5A059] font-serif italic font-medium text-base">
                <ShieldCheck className="w-5 h-5" /> Warden Inspection & Handover Verification
              </div>
              <button onClick={() => setSelectedItemForInspection(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleHandoverSubmit} className="p-6 space-y-5 text-xs">
              {/* Comparison Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Found Item Photo Card */}
                <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 space-y-2">
                  <span className="font-bold text-[#C5A059] block text-[11px] uppercase tracking-wider">
                    📸 Reported Found Item
                  </span>
                  <div className="h-40 rounded-xl overflow-hidden bg-black border border-slate-800">
                    <img
                      src={selectedItemForInspection.itemPhoto}
                      alt="Found Item"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold dark:text-white text-slate-900 text-sm">
                    {selectedItemForInspection.itemTitle}
                  </h4>
                  <p className="dark:text-slate-300 text-slate-600 line-clamp-2">
                    {selectedItemForInspection.description}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Location: {selectedItemForInspection.locationFoundOrLost}
                  </p>
                </div>

                {/* Student Ownership Proof Photo Card */}
                <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 space-y-2">
                  <span className="font-bold text-emerald-500 block text-[11px] uppercase tracking-wider">
                    📜 Student Proof Photo
                  </span>
                  {selectedItemForInspection.proofPhoto ? (
                    <div className="h-40 rounded-xl overflow-hidden bg-black border border-emerald-500/40">
                      <img
                        src={selectedItemForInspection.proofPhoto}
                        alt="Student Proof"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-40 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 text-[11px] italic">
                      No proof photo uploaded yet
                    </div>
                  )}
                  {selectedItemForInspection.claimedByStudentName ? (
                    <div>
                      <p className="font-bold text-emerald-400">
                        {selectedItemForInspection.claimedByStudentName} ({selectedItemForInspection.claimedByRegisterNo})
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Phone: {selectedItemForInspection.claimedByPhone}
                      </p>
                      <p className="text-[11px] dark:text-slate-300 text-slate-600 mt-1 italic">
                        "{selectedItemForInspection.proofDescription || 'No description note provided.'}"
                      </p>
                    </div>
                  ) : (
                    <p className="text-[#8E9299] italic text-[11px]">No student has submitted a claim for this item yet.</p>
                  )}
                </div>
              </div>

              {/* Handover Remarks */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Warden Verification Remarks / Handover Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Verified ID card, student signed register, item handed over safely..."
                  value={wardenRemark}
                  onChange={e => setWardenRemark(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-2 text-[11px]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  By confirming, you certify that student identity and ownership proof match, and the item is physically handed over.
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedItemForInspection(null)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingHandover || selectedItemForInspection.status === 'handed_over'}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl transition-colors shadow-md disabled:opacity-50 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isSubmittingHandover ? 'Processing...' : 'Verify Proof & Hand Over Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
