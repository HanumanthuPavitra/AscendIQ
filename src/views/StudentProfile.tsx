import React, { useState, useEffect } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Building, Briefcase, CheckCircle2, 
  AlertCircle, Loader2, Save, Sparkles, ShieldCheck,
  Upload, Download, ExternalLink, FileText, RefreshCw
} from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function StudentProfile() {
  const { userProfile, updateProfile, reloadProfile, currentUser, isMockMode } = useAuth();

  // Inputs
  const [name, setName] = useState('');
  const [dreamCompaniesJoined, setDreamCompaniesJoined] = useState('');
  const [dreamRolesJoined, setDreamRolesJoined] = useState('');

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Resume upload states
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const persistClientAnalyses = async (results: any[], uid: string) => {
    if (!Array.isArray(results) || results.length === 0) return;
    if (isMockMode) {
      localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(results));
      return;
    }
    for (const r of results) {
      try {
        await setDoc(doc(db, 'resume_analyses', `${uid}_${r.companyId}`), r);
      } catch (dbErr) {
        console.warn('Client resume_analyses sync skipped:', dbErr);
      }
    }
  };

  const validateAndUploadFile = async (file: File) => {
    setUploadError('');

    // Client pre-checks before hitting backend
    if (file.size === 0) {
      setUploadError('This file is empty (0 bytes) and cannot be analyzed. Please upload a valid PDF or DOCX resume.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.');
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx') {
      setUploadError('Unsupported file format. Only PDF and DOCX resume files are accepted.');
      return;
    }

    setUploading(true);
    setUploadProgress(20);

    try {
      const uid = currentUser?.uid || userProfile?.uid || '';
      const formData = new FormData();
      formData.append('userId', uid);
      formData.append('resume', file);
      
      const compList = dreamCompaniesJoined
        .split(',')
        .map(x => x.trim())
        .filter(x => x.length > 0);

      const rolesList = dreamRolesJoined
        .split(',')
        .map(x => x.trim())
        .filter(x => x.length > 0);

      formData.append('dreamCompany', compList[0] || 'Google');
      formData.append('dreamCompanies', JSON.stringify(compList.length > 0 ? compList : ['Google']));
      formData.append('targetRole', rolesList[0] || 'Software Engineer');

      setUploadProgress(50);
      const res = await fetch('/api/upload-and-analyze', {
        method: 'POST',
        body: formData
      });

      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        // Validation failed -> do NOT modify userProfile or previous resume_analyses
        throw new Error(resData.error || 'Server rejected file upload & analysis');
      }

      await updateProfile({
        resumeUrl: resData.resumeUrl,
        resumeFileName: resData.resumeFileName || file.name,
        resumeUploadedAt: resData.resumeUploadedAt || new Date().toISOString(),
        resumeParsed: true
      });
      await persistClientAnalyses(resData.results || [], uid);

      setUploadProgress(100);
      setUploading(false);
      setShowUpload(false);
      setStatusMsg('Resume verified and analyzed successfully across your target companies!');
      setTimeout(() => setStatusMsg(''), 4000);
      
      await reloadProfile();

    } catch (err: any) {
      console.error("Resume update error:", err);
      setUploadError(err.message || 'File upload failed. Existing resume data has been preserved.');
      setUploading(false);
      setUploadProgress(null);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndUploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndUploadFile(e.target.files[0]);
    }
  };

  const handleBrowseFiles = () => {
    fileInputRef.current?.click();
  };

  const handleViewResume = () => {
    if (userProfile?.resumeUrl) {
      window.open(userProfile.resumeUrl, '_blank', 'noreferrer');
    }
  };

  const handleDownloadResume = () => {
    if (userProfile?.resumeUrl) {
      const link = document.createElement('a');
      link.href = userProfile.resumeUrl;
      link.setAttribute('download', userProfile.resumeFileName || 'Resume.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Load values from Firestore profile hook
  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || '');
      setDreamCompaniesJoined(userProfile.dreamCompanies?.join(', ') || '');
      setDreamRolesJoined(userProfile.dreamRoles?.join(', ') || '');
    }
  }, [userProfile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');

    // Validations
    if (!name.trim()) {
      setErrorMsg('Full Name is required.');
      return;
    }

    setSaving(true);
    try {
      // Split and clean comma lists
      const compList = dreamCompaniesJoined
        .split(',')
        .map(x => x.trim())
        .filter(x => x.length > 0);

      const rolesList = dreamRolesJoined
        .split(',')
        .map(x => x.trim())
        .filter(x => x.length > 0);

      const oldCompanies = userProfile?.dreamCompanies || [];
      const oldRoles = userProfile?.dreamRoles || [];
      
      const didCompanyChange = JSON.stringify([...compList].sort()) !== JSON.stringify([...oldCompanies].sort());
      const didRoleChange = JSON.stringify([...rolesList].sort()) !== JSON.stringify([...oldRoles].sort());

      await updateProfile({
        name: name.trim(),
        dreamCompanies: compList,
        dreamRoles: rolesList
      });

      if (didCompanyChange || didRoleChange) {
        setStatusMsg('Initiating automated AI re-analysis for your new target profile...');
        const uid = currentUser?.uid || userProfile?.uid || '';
        
        const formData = new FormData();
        formData.append('userId', uid);
        formData.append('dreamCompany', compList[0] || 'Google');
        formData.append('dreamCompanies', JSON.stringify(compList.length > 0 ? compList : ['Google']));
        formData.append('targetRole', rolesList[0] || 'Software Engineer');

        const reAnalyzeRes = await fetch('/api/upload-and-analyze', {
          method: 'POST',
          body: formData
        });

        const reAnalyzeData = await reAnalyzeRes.json().catch(() => ({}));
        if (!reAnalyzeRes.ok) {
          if (reAnalyzeRes.status === 400) {
            setStatusMsg('Profile updated! Upload a PDF or DOCX resume to generate target analysis.');
          } else {
            throw new Error(reAnalyzeData.error || 'Automated background alignment analysis could not be completed.');
          }
        } else {
          await persistClientAnalyses(reAnalyzeData.results || [], uid);
          setStatusMsg('Your Student Profile has been saved and resume successfully re-analyzed matching your new targets!');
        }
      } else {
        setStatusMsg('Your Student Profile has been synchronized with the cloud database successfully!');
      }
      
      // Clear status message after 3.5 seconds
      setTimeout(() => setStatusMsg(''), 3500);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred during transaction updates. Please retry.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col md:flex-row relative ambient-light-bg overflow-x-hidden">
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      <StudentSidebar activeTab="profile" />

      <main className="flex-grow p-6 md:p-10 max-w-6xl w-full mx-auto md:h-screen overflow-y-auto relative z-10" id="profile-workspace">
        <div className="space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 dark:border-slate-800/80 pb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">Profile Settings</h1>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Customize your professional career parameters and synchronize your resume targets.
              </p>
            </div>
            <div className="glass-pill flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-700 dark:text-indigo-300 shrink-0">
              <User className="w-3.5 h-3.5 mr-1" />
              <span>Configure Identity</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Column 1: Identity & Credentials */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSave} className="glass-panel rounded-3xl p-8 space-y-6" id="profile-form">
                <h3 className="text-xs font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Personal Credentials</h3>

                {statusMsg && (
                  <div className="bg-emerald-50/90 border border-emerald-200 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200 p-4 rounded-2xl flex items-center space-x-2 text-xs text-left shadow-2xs" id="profile-success-box">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mr-1 shrink-0" />
                    <span>{statusMsg}</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="bg-rose-50/90 border border-rose-200 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200 p-4 rounded-2xl flex items-center space-x-2 text-xs text-left shadow-2xs" id="profile-error-box">
                    <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mr-1 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="space-y-4">
                  
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">Full Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-semibold"
                        placeholder="Your First & Last Name"
                        id="profile-input-name"
                        required
                      />
                    </div>
                  </div>

                  {/* Email (Locked) */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex justify-between">
                      <span>Registered Email Address</span>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Locked
                      </span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        value={userProfile?.email || ''}
                        className="glass-inset block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 cursor-not-allowed outline-none"
                        disabled
                        id="profile-input-email"
                      />
                    </div>
                  </div>

                  {/* Target Company CSV */}
                  <div className="space-y-1 pt-2 border-t border-slate-200/60 dark:border-slate-800/80">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">Dream Companies (Comma Separated)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                        <Building className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={dreamCompaniesJoined}
                        onChange={(e) => setDreamCompaniesJoined(e.target.value)}
                        className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-semibold"
                        placeholder="Google, Meta, Stripe"
                        id="profile-input-companies"
                      />
                    </div>
                  </div>

                  {/* Dream Roles CSV */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">Dream Workforce Roles (Comma Separated)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                        <Briefcase className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={dreamRolesJoined}
                        onChange={(e) => setDreamRolesJoined(e.target.value)}
                        className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-semibold"
                        placeholder="Fullstack Engineer, Back-End Architect"
                        id="profile-input-roles"
                      />
                    </div>
                  </div>

                </div>

                {/* Action save buttons */}
                <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/80 flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="glass-btn-primary inline-flex items-center py-2.5 px-6 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50"
                    id="btn-profile-save"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                        <span>Writing fields...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5 mr-2" />
                        <span>Synchronize Profile</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

            {/* Column 2: Resume Management */}
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-3xl p-6 space-y-6">
                <div>
                  <h3 className="text-xs font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Professional Resume</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Manage and sync your active applicant qualifications file.</p>
                </div>

                {uploadError && (
                  <div className="bg-rose-50/90 border border-rose-200 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200 p-4 rounded-xl flex items-center space-x-2 text-xs" id="resume-error-box">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {userProfile?.resumeFileName && !showUpload ? (
                  <div className="space-y-4" id="view-active-resume">
                    {/* Active File Marker */}
                    <div className="glass-inset rounded-2xl p-4 flex items-center space-x-3 w-full overflow-hidden">
                      <div className="w-10 h-10 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-xl flex items-center justify-center border border-indigo-200/60 dark:border-indigo-800/50 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block truncate" title={userProfile.resumeFileName}>
                          {userProfile.resumeFileName}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">
                          Uploaded: {userProfile.resumeUploadedAt || 'Historical Record'}
                        </span>
                      </div>
                    </div>

                    {/* Actions Row */}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleViewResume}
                        disabled={!userProfile.resumeUrl}
                        className="glass-btn-secondary flex-1 inline-flex items-center justify-center py-2 px-3 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        <span>View</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadResume}
                        disabled={!userProfile.resumeUrl}
                        className="glass-btn-secondary flex-1 inline-flex items-center justify-center py-2 px-3 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        <span>Download</span>
                      </button>
                    </div>

                    {/* Trigger Update */}
                    <button
                      type="button"
                      onClick={() => setShowUpload(true)}
                      className="glass-btn-secondary w-full inline-flex items-center justify-center py-2 px-4 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                      <span>Update Resume File</span>
                    </button>
                  </div>
                ) : (
                  /* Standard Drag and Drop / Browser Upload input */
                  <div className="space-y-4">
                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={handleBrowseFiles}
                      className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer relative ${
                        dragActive 
                          ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40' 
                          : 'glass-inset border-slate-300/80 dark:border-slate-700/70 hover:border-indigo-400'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileSelect}
                        accept=".pdf,.docx"
                        className="hidden"
                        id="profile-file-picker"
                      />

                      {uploading ? (
                        <div className="space-y-3 py-1">
                          <Loader2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto" />
                          <div className="space-y-1.5 max-w-xs mx-auto text-center">
                            <span className="text-[11px] font-bold block text-slate-900 dark:text-white">Syncing to cloud storage...</span>
                            <div className="w-full bg-slate-200/80 dark:bg-slate-800 rounded-full h-1 overflow-hidden">
                              <div 
                                className="bg-indigo-600 h-1 rounded-full transition-all duration-150" 
                                style={{ width: `${uploadProgress || 10}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                              {uploadProgress}% completed
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mx-auto" />
                          <div className="space-y-0.5">
                            <span className="text-[11px] font-bold text-slate-900 dark:text-white block">
                              Drag & Drop Resume Here
                            </span>
                            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold block hover:underline">
                              or Browse Files
                            </span>
                          </div>
                          <p className="text-[9px] text-slate-500 dark:text-slate-400">PDF or DOCX standard files up to 10 MB</p>
                        </div>
                      )}
                    </div>

                    {userProfile?.resumeFileName && (
                      <button
                        type="button"
                        onClick={() => setShowUpload(false)}
                        disabled={uploading}
                        className="glass-btn-secondary w-full py-2 px-4 rounded-xl text-center text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}
