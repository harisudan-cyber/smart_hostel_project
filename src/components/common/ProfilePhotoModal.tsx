import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  X,
  Camera,
  Upload,
  Link as LinkIcon,
  Check,
  User,
  Sparkles,
  RefreshCw
} from 'lucide-react';

interface ProfilePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode?: boolean;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300'
];

export const ProfilePhotoModal: React.FC<ProfilePhotoModalProps> = ({
  isOpen,
  onClose
}) => {
  const { user, updateProfilePhoto } = useAuth();
  const [selectedPhoto, setSelectedPhoto] = useState<string>(
    user?.profilePhoto || PRESET_AVATARS[0]
  );
  const [customUrl, setCustomUrl] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'upload' | 'preset' | 'url'>('upload');
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setSelectedPhoto(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyUrl = () => {
    if (customUrl.trim()) {
      setSelectedPhoto(customUrl.trim());
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    await updateProfilePhoto(selectedPhoto);
    setIsSaving(false);
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="rounded-3xl max-w-lg w-full shadow-2xl border overflow-hidden flex flex-col dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 border-b dark:border-[#2A2D35] dark:bg-[#0F1115] border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic text-lg font-medium">
                Change Profile Photo
              </h3>
              <p className="text-xs dark:text-[#8E9299] text-slate-500">
                Update avatar for your {user?.role || 'account'} profile
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-colors dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative group">
              <img
                src={selectedPhoto}
                alt="Selected Profile"
                className="w-28 h-28 rounded-full object-cover ring-4 ring-[#C5A059] shadow-xl"
              />
              <div className="absolute inset-0 rounded-full bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold text-[#C5A059] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Current Preview
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex p-1 rounded-2xl border dark:bg-[#0F1115] dark:border-[#2A2D35] bg-slate-100 border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'upload'
                  ? 'bg-[#C5A059] text-slate-950 shadow-md'
                  : 'dark:text-[#8E9299] dark:hover:text-white text-slate-600 hover:text-slate-900'
              }`}
            >
              <Upload className="w-3.5 h-3.5" /> Upload File
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('preset')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'preset'
                  ? 'bg-[#C5A059] text-slate-950 shadow-md'
                  : 'dark:text-[#8E9299] dark:hover:text-white text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" /> Presets
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('url')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'url'
                  ? 'bg-[#C5A059] text-slate-950 shadow-md'
                  : 'dark:text-[#8E9299] dark:hover:text-white text-slate-600 hover:text-slate-900'
              }`}
            >
              <LinkIcon className="w-3.5 h-3.5" /> Image URL
            </button>
          </div>

          {/* Tab 1: Upload File */}
          {activeTab === 'upload' && (
            <div className="p-6 border-2 border-dashed rounded-2xl text-center flex flex-col items-center justify-center transition-all dark:border-[#2A2D35] dark:bg-[#0F1115]/50 dark:hover:border-[#C5A059]/50 border-slate-300 bg-slate-50 hover:border-[#C5A059]">
              <Upload className="w-8 h-8 text-[#C5A059] mb-2 animate-bounce" />
              <p className="text-xs font-bold dark:text-white text-slate-900">
                Click to browse photo from device
              </p>
              <p className="text-[11px] mt-1 dark:text-[#8E9299] text-slate-500">
                PNG, JPG, WEBP up to 5MB
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="mt-3 text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#C5A059] file:text-slate-950 hover:file:bg-[#b08d48] cursor-pointer"
              />
            </div>
          )}

          {/* Tab 2: Presets */}
          {activeTab === 'preset' && (
            <div className="space-y-2">
              <p className="text-xs font-medium dark:text-slate-400 text-slate-600">
                Select from curated avatar collection:
              </p>
              <div className="grid grid-cols-4 gap-3 max-h-48 overflow-y-auto p-1">
                {PRESET_AVATARS.map((avatar, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhoto(avatar)}
                    className={`relative rounded-2xl overflow-hidden aspect-square border-2 transition-all group ${
                      selectedPhoto === avatar
                        ? 'border-[#C5A059] ring-2 ring-[#C5A059]/50 scale-105'
                        : 'dark:border-[#2A2D35] dark:hover:border-[#C5A059]/40 border-slate-200 hover:border-[#C5A059]'
                    }`}
                  >
                    <img src={avatar} alt={`Preset ${idx}`} className="w-full h-full object-cover" />
                    {selectedPhoto === avatar && (
                      <div className="absolute inset-0 bg-[#C5A059]/30 backdrop-blur-[1px] flex items-center justify-center">
                        <Check className="w-5 h-5 text-slate-950 font-bold bg-[#C5A059] rounded-full p-0.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: URL */}
          {activeTab === 'url' && (
            <div className="space-y-3">
              <label className="block text-xs font-medium dark:text-slate-300 text-slate-700">
                Paste Direct Image Web Link
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={customUrl}
                  onChange={e => setCustomUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:border-[#C5A059] dark:bg-[#0F1115] dark:border-[#2A2D35] dark:text-white bg-slate-100 border-slate-300 text-slate-900"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-4 py-2 bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold text-xs rounded-xl transition-all"
                >
                  Apply
                </button>
              </div>
            </div>
          )}

          {/* Success Banner */}
          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center justify-center gap-2 font-semibold animate-in fade-in">
              <Check className="w-4 h-4" /> Profile photo updated successfully!
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t flex items-center justify-end gap-3 dark:border-[#2A2D35] dark:bg-[#0F1115] border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-colors dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 transition-all flex items-center gap-1.5 shadow-md shadow-[#C5A059]/20"
          >
            {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            Save Photo
          </button>
        </div>
      </div>
    </div>
  );
};
