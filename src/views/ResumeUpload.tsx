import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Upload, CheckCircle2, AlertCircle, Loader2, 
  ArrowRight, Download, ExternalLink, RefreshCw, Cpu, LogOut, Trash2, Check
} from 'lucide-react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { doc, setDoc } from 'firebase/firestore';
import { storage, db, isMockFirebase } from '../lib/firebase';

export default function ResumeUpload() {
  const navigate = useNavigate();
  const { userProfile, updateProfile, logout, loading, isMockMode, currentUser } = useAuth();
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [isUpdating, setIsUpdating] = useState(false); // Used to toggle upload view even if resume exists

  // If user completed onboarding, they edit resume on the Profile page. If onboarding not done, protect step
  useEffect(() => {
    if (!loading && !userProfile) {
      navigate('/student/login');
    } else if (userProfile && !userProfile.onboardingCompleted) {
      navigate('/onboarding');
    } else if (userProfile) {
      navigate('/profile', { replace: true });
    }
  }, [userProfile, loading, navigate]);

  // Handle toast timers
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
  };

  const validateAndUploadFile = async (file: File) => {
    setError('');
    setSuccess(false);

    // 1. Validation: Empty, Max 10 MB, PDF/DOCX
    if (file.size === 0) {
      setError('This file is empty (0 bytes) and cannot be analyzed. Please upload a valid PDF or DOCX resume.');
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError('File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.');
      return;
    }

    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (fileExtension !== 'pdf' && fileExtension !== 'docx') {
      setError('Unsupported format. Please upload a valid PDF or DOCX file.');
      return;
    }

    // 2. Server-side validation (MIME/magic bytes + extraction/OCR + document classification)
    setUploading(true);
    setUploadProgress(15);

    try {
      const valForm = new FormData();
      valForm.append('resume', file);
      const valRes = await fetch('/api/validate-resume', {
        method: 'POST',
        body: valForm
      });
      const valData = await valRes.json().catch(() => ({}));
      if (!valRes.ok || !valData.valid) {
        setError(valData.error || 'This file does not appear to be a valid resume.');
        setUploading(false);
        setUploadProgress(null);
        return;
      }
    } catch (valErr: any) {
      setError(valErr?.message || 'Unable to validate this file. Please try again.');
      setUploading(false);
      setUploadProgress(null);
      return;
    }

    setUploadProgress(45);
    const uploadedAtString = new Date().toLocaleString();
    const shouldUseMock = isMockMode || isMockFirebase || !storage || !currentUser;
    const uid = currentUser?.uid || userProfile?.uid || `s-${Date.now()}`;
    const compList = userProfile?.dreamCompanies?.length ? userProfile.dreamCompanies : ['Google'];
    const targetRole = userProfile?.dreamRoles?.[0] || 'Software Engineer';

    const syncServerAndAnalyses = async () => {
      const fd = new FormData();
      fd.append('userId', uid);
      fd.append('dreamCompany', compList[0]);
      fd.append('dreamCompanies', JSON.stringify(compList));
      fd.append('targetRole', targetRole);
      fd.append('resume', file);
      const res = await fetch('/api/upload-and-analyze', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Resume validation failed.');
      }
      if (Array.isArray(data.results)) {
        if (shouldUseMock) {
          localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(data.results));
        } else if (currentUser?.uid) {
          for (const r of data.results) {
            await setDoc(doc(db, 'resume_analyses', `${currentUser.uid}_${r.companyId}`), r).catch(() => null);
          }
        }
      }
      return data;
    };

    if (shouldUseMock) {
      try {
        setUploadProgress(75);
        const serverData = await syncServerAndAnalyses();
        setUploadProgress(100);
        await updateProfile({
          resumeFileName: file.name,
          resumeUrl: serverData.resumeUrl || URL.createObjectURL(file),
          resumeUploadedAt: uploadedAtString,
          resumeParsed: true
        });
        setSuccess(true);
        setUploading(false);
        setIsUpdating(false);
        triggerToast('Resume Uploaded & Verified Successfully');
      } catch (err: any) {
        setError(err?.message || 'Upload failed.');
        setUploading(false);
        setUploadProgress(null);
      }
    } else {
      // Real Firebase Storage upload
      try {
        const fileRef = ref(storage, `resumes/${currentUser.uid}/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(fileRef, file);

        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const pct = Math.max(45, Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
            setUploadProgress(pct);
          },
          (err) => {
            console.error('Firebase Storage upload error:', err);
            setError(`Upload error: ${err.message}. Please retry.`);
            setUploading(false);
            setUploadProgress(null);
          },
          async () => {
            try {
              const url = await getDownloadURL(uploadTask.snapshot.ref);
              await syncServerAndAnalyses().catch(() => null);
              await updateProfile({
                resumeFileName: file.name,
                resumeUrl: url,
                resumeUploadedAt: uploadedAtString,
                resumeParsed: true
              });

              setSuccess(true);
              setUploading(false);
              setIsUpdating(false);
              triggerToast('Resume Uploaded & Verified Successfully');
            } catch (err: any) {
              setError(`Profile synchronization failed: ${err.message}`);
              setUploading(false);
            }
          }
        );
      } catch (err: any) {
        setError(`Unexpected Storage instantiation error: ${err.message}`);
        setUploading(false);
      }
    }
  };

  // Drag operations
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
      window.open(userProfile.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      triggerToast('Unable to view. No resume URL cached.');
    }
  };

  const handleDownloadResume = () => {
    if (userProfile?.resumeUrl) {
      const link = document.createElement('a');
      link.href = userProfile.resumeUrl;
      link.setAttribute('download', userProfile.resumeFileName || 'resume.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      triggerToast('No document cached for download.');
    }
  };

  const handleNavigateDashboard = () => {
    navigate('/student/dashboard');
  };

  if (loading || !userProfile) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6">
        <div className="glass-panel rounded-2xl px-8 py-7 flex flex-col items-center space-y-3 text-center">
          <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Authorizing application profile parameters...</p>
        </div>
      </div>
    );
  }

  // Determine if we should display the resume details OR the upload screen
  // If the user has a resume cached AND is not actively seeking to update it
  const hasResume = !!userProfile.resumeFileName;
  const showDetailView = hasResume && !isUpdating;

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col relative overflow-hidden" id="resume-upload-container">
      {/* Dynamic atmospheric design blobs */}
      <div className="absolute top-0 right-1/4 w-[540px] h-[500px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-[420px] h-[420px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[110px] pointer-events-none"></div>

      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 glass-dropdown bg-emerald-50/90 dark:bg-emerald-950/85 text-emerald-800 dark:text-emerald-200 font-sans text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 border border-emerald-200/80 dark:border-emerald-800/60"
            id="success-toast"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bar */}
      <header className="glass-nav sticky top-0 z-50 px-6 py-4 flex justify-between items-center" id="onboarding-header">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">
            Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span> <span className="text-[10px] glass-pill px-2 py-0.5 rounded-md text-indigo-600 dark:text-indigo-300 font-mono font-bold ml-2">PREP CENTER</span>
          </span>
        </div>

        <button
          type="button"
          onClick={logout}
          className="glass-btn-secondary flex items-center space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 py-1.5 px-3.5 rounded-xl cursor-pointer"
          id="btn-onboarding-logout"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </header>

      {/* Step Progress visual bar */}
      <div className="w-full bg-white/50 dark:bg-slate-900/40 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 py-3" id="onboarding-tracker">
        <div className="max-w-3xl mx-auto px-6 flex items-center justify-between text-xs font-mono font-bold">
          <div className="flex items-center space-x-6 w-full pb-0.5">
            <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300"><Check className="w-3 h-3 stroke-[3px]" /></span>
              <span>DREAM COMPANIES & ROLES</span>
            </div>
            <div className="h-px bg-indigo-200/80 dark:bg-indigo-800/60 flex-1"></div>
            <div className={`flex items-center space-x-2 ${showDetailView ? 'text-indigo-600 dark:text-indigo-400' : 'text-indigo-600 dark:text-indigo-400 font-extrabold'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${showDetailView ? 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300' : 'bg-indigo-600 text-white'}`}>2</span>
              <span>RESUME PROFILE VERIFICATION</span>
            </div>
            <div className="h-px bg-slate-200/80 dark:bg-slate-700/80 flex-1 col-span-1"></div>
            <div className={`flex items-center space-x-2 ${showDetailView ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${showDetailView ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>3</span>
              <span>AI ANALYSIS DASHBOARD</span>
            </div>
          </div>
        </div>
      </div>

      {/* Centered screen container */}
      <main className="max-w-md mx-auto w-full px-6 py-12 flex-1 flex flex-col justify-center" id="resume-upload-main">
        <div className="space-y-6">

          {/* Heading intro */}
          <div className="text-left space-y-1">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {showDetailView ? 'Review Target Career Portfolio' : 'Configure Technical Profile'}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {showDetailView 
                ? 'Your professional blueprint matches are mapped below. You can update this profile or enter the study workspace anytime.'
                : 'Upload your standard experience document as a PDF or Word file to calibrate corporate alignment scores and pinpoint skill gaps.'
              }
            </p>
          </div>

          {/* Error Alert Box */}
          {error && (
            <div className="bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-4 rounded-2xl flex items-start space-x-2.5 text-rose-800 dark:text-rose-200 text-xs shadow-xs" id="upload-error-box">
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold block">Validation Action Required</span>
                <p className="leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          {/* Core Panel Content */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6" id="resume-operation-card">

            {showDetailView ? (
              /* State B: Resume already exists */
              <div className="space-y-6" id="view-resume-exists">
                <div className="space-y-4">
                  
                  {/* Visual design file marker */}
                  <div className="glass-inset rounded-2xl p-4 flex items-center space-x-4">
                    <div className="w-12 h-12 bg-indigo-50/90 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl flex items-center justify-center border border-indigo-200/70 dark:border-indigo-800/50">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-900 dark:text-white block truncate" id="label-resume-filename">
                        {userProfile.resumeFileName}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block" id="label-resume-uploaddate">
                        Uploaded: {userProfile.resumeUploadedAt || 'Historical Record'}
                      </span>
                    </div>
                  </div>

                  {/* Informational tips */}
                  <div className="bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-800/50 p-3.5 rounded-xl">
                    <p className="text-[11px] text-indigo-950 dark:text-indigo-200 leading-relaxed">
                      <strong>Automatic Alignment Live:</strong> Our system has analyzed this resume block. It is configured to pair with your targets (<strong>{userProfile.dreamCompanies?.[0] || 'Google'}</strong> &bull; <strong>{userProfile.dreamRoles?.[0] || 'Software Engineer'}</strong>).
                    </p>
                  </div>

                </div>

                {/* Sub-actions container */}
                <div className="grid grid-cols-2 gap-2" id="resume-docs-actions">
                  <button
                    type="button"
                    onClick={handleViewResume}
                    className="glass-btn-secondary inline-flex items-center justify-center py-2.5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer"
                    id="btn-view-resume"
                  >
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    <span>View Resume</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="glass-btn-secondary inline-flex items-center justify-center py-2.5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer"
                    id="btn-download-resume"
                  >
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                    <span>Download</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleNavigateDashboard}
                    className="glass-btn-primary w-full inline-flex items-center justify-center py-3 px-5 text-xs font-bold rounded-xl cursor-pointer"
                    id="btn-action-viewdashboard"
                  >
                    <span>Analyze Resume & Go to Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsUpdating(true)}
                    className="glass-btn-secondary w-full inline-flex items-center justify-center py-2 px-4 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl cursor-pointer"
                    id="btn-trigger-update"
                  >
                    <RefreshCw className="w-3 h-3 mr-1.5" />
                    <span>Update Resume File</span>
                  </button>
                </div>

              </div>
            ) : success ? (
              /* State C: Successfully Uploaded State */
              <div className="text-center py-4 space-y-6" id="upload-success-state">
                <div className="w-14 h-14 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center border border-emerald-200/70 dark:border-emerald-800/50 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Resume Uploaded Successfully</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
                    We've configured your professional alignment parameters. Click below to inspect your match scorecard and competency pathways.
                  </p>
                </div>

                {/* Sub details */}
                <div className="glass-inset rounded-xl p-3 text-xs inline-block text-slate-700 dark:text-slate-200 font-mono">
                  File: {userProfile.resumeFileName}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleNavigateDashboard}
                    className="glass-btn-primary w-full inline-flex items-center justify-center py-3 px-6 text-xs font-bold rounded-xl cursor-pointer"
                    id="btn-success-dashboard"
                  >
                    <span>Analyze Resume</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ) : (
              /* State A: Drag-and-drop & Uploading views */
              <div className="space-y-5" id="upload-primary-input-state">
                
                {/* Drag and Drop Container */}
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all relative ${
                    dragActive 
                      ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20' 
                      : 'glass-inset border-slate-300/80 dark:border-slate-700/80 hover:border-indigo-400'
                  }`}
                  id="drag-and-drop-container"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileSelect}
                    accept=".pdf,.docx"
                    className="hidden"
                    id="resume-file-picker-input"
                  />

                  {uploading ? (
                    <div className="space-y-4 py-3" id="inner-uploading-progress">
                      <div className="relative w-12 h-12 bg-indigo-50/90 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center border border-indigo-200/70 dark:border-indigo-800/50 mx-auto">
                        <Loader2 className="w-6 h-6 animate-spin" />
                      </div>
                      <div className="space-y-1.5 max-w-xs mx-auto">
                        <span className="text-xs font-bold block text-slate-900 dark:text-white">Uploading to Firebase Storage</span>
                        <div className="w-full bg-slate-200/70 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-150" 
                            style={{ width: `${uploadProgress || 10}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                          {uploadProgress}% completed...
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 cursor-pointer" onClick={handleBrowseFiles} id="inner-trigger-prompt">
                      <div className="w-12 h-12 bg-indigo-50/90 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center border border-indigo-200/70 dark:border-indigo-800/50 mx-auto transition-transform group-hover:scale-105">
                        <Upload className="w-5 h-5" />
                      </div>
                      
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block">
                          Drag and Drop Resume Here
                        </span>
                        <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold block hover:underline">
                          or Browse Files
                        </span>
                      </div>

                      <div className="pt-2 text-[10px] text-slate-500 dark:text-slate-400 space-y-0.5">
                        <p>Accepted formats: PDF or DOCX only</p>
                        <p>Maximum archive size is 10 MB</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cancel Updating State button */}
                {isUpdating && (
                  <button
                    type="button"
                    onClick={() => setIsUpdating(false)}
                    disabled={uploading}
                    className="glass-btn-secondary w-full py-2 px-4 rounded-xl text-center text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-50 cursor-pointer"
                  >
                    Cancel update
                  </button>
                )}

              </div>
            )}

          </div>

          {/* Quick info caption */}
          <div className="text-center font-mono text-[9px] text-slate-500 dark:text-slate-400">
            SECURE VERIFIED ENDPOINT &bull; COMPLIANT INTEGRITY METRICS
          </div>

        </div>
      </main>
    </div>
  );
}
