import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, Briefcase, Sparkles, CheckCircle2, ChevronRight, ChevronLeft, Cpu, 
  ArrowRight, ShieldAlert, LogOut, Loader2, Search, Check, FileText, Upload
} from 'lucide-react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { doc, setDoc } from 'firebase/firestore';
import { storage, db, isMockFirebase } from '../lib/firebase';

const PRODUCT_COMPANIES = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Oracle', 'Adobe', 'Cisco', 
  'NVIDIA', 'Intel', 'Qualcomm', 'PayPal', 'Salesforce', 'Uber', 'Atlassian', 'SAP', 'VMware', 
  'ServiceNow', 'Zoho'
];

const SERVICE_COMPANIES = [
  'TCS', 'Infosys', 'Wipro', 'HCLTech', 'Tech Mahindra', 'Accenture', 'Cognizant', 'Capgemini', 
  'IBM', 'Deloitte', 'PwC', 'EY', 'KPMG', 'DXC Technology', 'LTIMindtree', 'Mphasis', 'Hexaware', 
  'Persistent Systems', 'Virtusa'
];

const STARTUP_COMPANIES = [
  'Flipkart', 'Swiggy', 'Zomato', 'Razorpay', 'PhonePe', 'Freshworks', 'Meesho', 'CRED', 
  'Groww', 'Myntra'
];

const ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Data Scientist',
  'Cyber Security Analyst',
  'Cloud Engineer',
  'DevOps Engineer',
  'Product Manager'
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { userProfile, updateProfile, logout, loading, currentUser, isMockMode } = useAuth();

  const [step, setStep] = useState(1);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [companySearch, setCompanySearch] = useState('');
  const [roleSearch, setRoleSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'product' | 'service' | 'startup'>('all');
  
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Resume upload states
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeUploadedAt, setResumeUploadedAt] = useState('');

  useEffect(() => {
    if (!loading && !userProfile) {
      navigate('/student/login');
    } else if (userProfile?.onboardingCompleted) {
      navigate('/student/dashboard');
    }
  }, [userProfile, loading, navigate]);

  const handleToggleCompany = (companyName: string) => {
    setSelectedCompanies(prev => 
      prev.includes(companyName) 
         ? prev.filter(c => c !== companyName) 
         : [...prev, companyName]
    );
  };

  const handleToggleRole = (roleName: string) => {
    setSelectedRoles(prev => 
      prev.includes(roleName) 
         ? prev.filter(r => r !== roleName) 
         : [...prev, roleName]
    );
  };

  const handleNextStep = () => {
    setError('');
    if (step === 1) {
      if (selectedCompanies.length === 0) {
        setError('Please select at least one Dream Company to configure your target profile.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (selectedRoles.length === 0) {
        setError('Please select at least one tech role to align your syllabus tracks.');
        return;
      }
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setError('');
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const validateAndUploadFile = async (file: File) => {
    setError('');

    // 1. Client-side pre-checks: empty file, max 10 MB, PDF/DOCX extension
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
      setError('Unsupported format. Please upload a valid PDF or DOCX resume.');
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
        setError(valData.error || 'This document does not appear to be a valid resume.');
        setUploading(false);
        setUploadProgress(null);
        return;
      }
    } catch (valErr: any) {
      setError(valErr?.message || 'Unable to validate this document. Please check your connection and try again.');
      setUploading(false);
      setUploadProgress(null);
      return;
    }

    setUploadProgress(45);
    const uploadedAtString = new Date().toLocaleString();
    const shouldUseMock = isMockMode || isMockFirebase || !storage || !currentUser;

    // Also persist & analyze on server disk so Dashboard scans can always access the validated file
    const uid = currentUser?.uid || userProfile?.uid || `s-${Date.now()}`;
    const persistToServer = async () => {
      const fd = new FormData();
      fd.append('userId', uid);
      fd.append('dreamCompany', selectedCompanies[0] || 'Google');
      fd.append('dreamCompanies', JSON.stringify(selectedCompanies.length > 0 ? selectedCompanies : ['Google']));
      fd.append('targetRole', selectedRoles[0] || 'Software Engineer');
      fd.append('resume', file);
      const res = await fetch('/api/upload-and-analyze', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Resume verification failed on server.');
      }
      if (Array.isArray(data.results)) {
        if (shouldUseMock) {
          try {
            localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(data.results));
          } catch {
            // ignore
          }
        } else if (currentUser?.uid) {
          for (const r of data.results) {
            await setDoc(doc(db, 'resume_analyses', `${currentUser.uid}_${r.companyId}`), r).catch((dbErr) =>
              console.warn('Client resume_analyses save skipped in onboarding:', dbErr)
            );
          }
        }
      }
      return data;
    };

    if (shouldUseMock) {
      try {
        setUploadProgress(75);
        const serverData = await persistToServer();
        setUploadProgress(100);
        setResumeUrl(serverData.resumeUrl || URL.createObjectURL(file));
        setResumeFileName(file.name);
        setResumeUploadedAt(uploadedAtString);
        setResumeUploaded(true);
        setUploading(false);
      } catch (err: any) {
        setError(err?.message || 'Resume validation failed.');
        setUploading(false);
        setUploadProgress(null);
      }
    } else {
      // Real Storage upload + server analysis backup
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
              await persistToServer().catch(() => null);
              setResumeUrl(url);
              setResumeFileName(file.name);
              setResumeUploadedAt(uploadedAtString);
              setResumeUploaded(true);
              setUploading(false);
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

  const handleCompleteSetup = async () => {
    if (selectedCompanies.length === 0 || selectedRoles.length === 0) {
      setError('Please review your selected targets before confirming.');
      return;
    }
    if (!resumeUrl || !resumeFileName) {
      setError('Please upload your resume successfully to complete onboarding.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await updateProfile({
        dreamCompanies: selectedCompanies,
        dreamRoles: selectedRoles,
        resumeUrl,
        resumeFileName,
        resumeUploadedAt: resumeUploadedAt || new Date().toLocaleString(),
        onboardingCompleted: true
      });
      navigate('/student/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Failed to sync onboarding properties. Please check network state.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !userProfile) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6">
        <div className="glass-panel rounded-2xl px-8 py-7 flex flex-col items-center space-y-3 text-center">
          <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">Preparing student onboarding channel...</p>
        </div>
      </div>
    );
  }

  // Filter Company List
  const filteredProducts = PRODUCT_COMPANIES.filter(c => 
    c.toLowerCase().includes(companySearch.toLowerCase())
  );
  const filteredServices = SERVICE_COMPANIES.filter(c => 
    c.toLowerCase().includes(companySearch.toLowerCase())
  );
  const filteredStartups = STARTUP_COMPANIES.filter(c => 
    c.toLowerCase().includes(companySearch.toLowerCase())
  );

  const showProducts = activeCategory === 'all' || activeCategory === 'product';
  const showServices = activeCategory === 'all' || activeCategory === 'service';
  const showStartups = activeCategory === 'all' || activeCategory === 'startup';

  const totalFilteredCount = 
    (showProducts ? filteredProducts.length : 0) + 
    (showServices ? filteredServices.length : 0) + 
    (showStartups ? filteredStartups.length : 0);

  // Filter Roles List
  const filteredRoles = ROLES.filter(r => 
    r.toLowerCase().includes(roleSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col relative overflow-hidden" id="onboarding-container">
      {/* Dynamic atmospheric design blobs */}
      <div className="absolute top-0 right-1/4 w-[540px] h-[500px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-[420px] h-[420px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[110px] pointer-events-none"></div>

      {/* Header Bar */}
      <header className="glass-nav sticky top-0 z-50 px-6 py-4 flex justify-between items-center" id="onboarding-header">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">
            Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span> <span className="text-[10px] bg-indigo-50/90 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md text-indigo-600 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/50 font-mono font-bold ml-2">SETUP WIZARD</span>
          </span>
        </div>

        <button 
          onClick={logout}
          className="glass-btn-secondary flex items-center space-x-2 text-xs font-semibold hover:text-rose-600 dark:hover:text-rose-400 py-1.5 px-3.5 rounded-xl cursor-pointer"
          id="btn-onboarding-logout"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </header>

      {/* Onboarding steps progress indicator */}
      <div className="w-full bg-white/50 dark:bg-slate-900/40 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 py-3" id="onboarding-tracker">
        <div className="max-w-3xl mx-auto px-6 flex items-center justify-between text-xs font-mono font-bold">
          <div className="flex items-center space-x-6 w-full">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>1</span>
              <span className="hidden sm:inline">DREAM COMPANIES</span>
            </div>
            <div className="h-px bg-slate-200/80 dark:bg-slate-700/80 flex-1"></div>
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>2</span>
              <span className="hidden sm:inline">DREAM ROLES</span>
            </div>
            <div className="h-px bg-slate-200/80 dark:bg-slate-700/80 flex-1"></div>
            <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>3</span>
              <span className="hidden sm:inline">CONFIRMATION</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto w-full px-6 py-8 flex-1 flex flex-col justify-center" id="onboarding-main">
        <div className="space-y-6">
          
          {/* Welcome/Step Intro text */}
          <div className="text-left space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/50 px-2.5 py-1 rounded-full text-[10px] font-bold text-indigo-800 dark:text-indigo-200 uppercase tracking-wider font-mono">
              <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
              <span>Step {step} of 3</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {step === 1 && "Select the companies you're aiming for"}
              {step === 2 && "Which roles are you targeting?"}
              {step === 3 && "Let's review your final alignment"}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
              {step === 1 && "Choose from standard Product, Service, & Startup organizations to align your mock syllabus and evaluation benchmarks."}
              {step === 2 && "Format core focus parameters matching targeted workforce tiers."}
              {step === 3 && "Confirm selections. We will finalize your custom dashboard and redirect you to upload your resume."}
            </p>
          </div>

          {error && (
            <div className="bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-4 rounded-xl flex items-center space-x-2 text-rose-700 dark:text-rose-300 text-xs" id="onboarding-error-box">
              <ShieldAlert className="w-4 h-4 text-rose-500 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Interactive Steps Card Wrapper */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl" id="onboarding-wizard-step-card">
            
            <AnimatePresence mode="wait">
              {/* Step 1: Dream Company Selection */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-baseline sm:items-center">
                    {/* Search Field */}
                    <div className="relative w-full sm:max-w-sm">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                        <Search className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={companySearch}
                        onChange={(e) => setCompanySearch(e.target.value)}
                        className="glass-input block w-full pl-9 pr-3 py-2 rounded-xl text-xs"
                        placeholder="Search standard companies..."
                        id="company-search-input"
                      />
                    </div>

                    {/* Filter Category Tabs */}
                    <div className="glass-inset flex flex-wrap gap-1 p-1 rounded-xl text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      <button
                        type="button"
                        onClick={() => setActiveCategory('all')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${activeCategory === 'all' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold' : 'hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        All ({PRODUCT_COMPANIES.length + SERVICE_COMPANIES.length + STARTUP_COMPANIES.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('product')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${activeCategory === 'product' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold' : 'hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        Product ({PRODUCT_COMPANIES.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('service')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${activeCategory === 'service' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold' : 'hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        Service ({SERVICE_COMPANIES.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('startup')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${activeCategory === 'startup' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold' : 'hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        Startups ({STARTUP_COMPANIES.length})
                      </button>
                    </div>
                  </div>

                  {/* Summary of items picked */}
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    Selected: <span className="text-indigo-600 dark:text-indigo-400 font-bold font-mono">{selectedCompanies.length} selected</span>
                  </div>

                  {/* Companies selectable cards */}
                  <div className="space-y-6 max-h-[380px] overflow-y-auto pr-1">
                    
                    {/* Category A: Product-Based */}
                    {showProducts && filteredProducts.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">Product-Based Companies</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                          {filteredProducts.map(company => {
                            const isSelected = selectedCompanies.includes(company);
                            return (
                              <button
                                key={company}
                                type="button"
                                onClick={() => handleToggleCompany(company)}
                                className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                                  isSelected 
                                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/40' 
                                    : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-700/60'
                                }`}
                                id={`onboarding-company-${company.toLowerCase()}`}
                              >
                                <span className={`text-xs font-bold ${isSelected ? 'text-indigo-950 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-200'}`}>{company}</span>
                                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                                  isSelected ? 'bg-indigo-600 border-transparent text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                                }`}>
                                  {isSelected && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Category B: Service-Based */}
                    {showServices && filteredServices.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">Service-Based Companies</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                          {filteredServices.map(company => {
                            const isSelected = selectedCompanies.includes(company);
                            return (
                              <button
                                key={company}
                                type="button"
                                onClick={() => handleToggleCompany(company)}
                                className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                                  isSelected 
                                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/40' 
                                    : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-700/60'
                                }`}
                                id={`onboarding-company-${company.toLowerCase().replace(/\s+/g, '-')}`}
                              >
                                <span className={`text-xs font-bold ${isSelected ? 'text-indigo-950 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-200'}`}>{company}</span>
                                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                                  isSelected ? 'bg-indigo-600 border-transparent text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                                }`}>
                                  {isSelected && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Category C: Startups */}
                    {showStartups && filteredStartups.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">Startup Companies</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                          {filteredStartups.map(company => {
                            const isSelected = selectedCompanies.includes(company);
                            return (
                              <button
                                key={company}
                                type="button"
                                onClick={() => handleToggleCompany(company)}
                                className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                                  isSelected 
                                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/40' 
                                    : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-700/60'
                                }`}
                                id={`onboarding-company-${company.toLowerCase()}`}
                              >
                                <span className={`text-xs font-bold ${isSelected ? 'text-indigo-950 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-200'}`}>{company}</span>
                                <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                                  isSelected ? 'bg-indigo-600 border-transparent text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                                }`}>
                                  {isSelected && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {totalFilteredCount === 0 && (
                      <div className="py-12 text-center text-slate-400 space-y-2">
                        <Building className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
                        <p className="text-xs">No companies match "{companySearch}". Please refine your term.</p>
                      </div>
                    )}

                  </div>
                </motion.div>
              )}

              {/* Step 2: Dream Role Selection */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
                    <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">Engineering & Tech Roles</h3>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold font-mono">{selectedRoles.length} selected</span>
                  </div>

                  {/* Optional Search filter for roles */}
                  <div className="relative max-w-sm">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={roleSearch}
                      onChange={(e) => setRoleSearch(e.target.value)}
                      className="glass-input block w-full pl-9 pr-3 py-2 rounded-xl text-xs"
                      placeholder="Search roles..."
                      id="role-search-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
                    {filteredRoles.map(role => {
                      const isSelected = selectedRoles.includes(role);
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleToggleRole(role)}
                          className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                            isSelected 
                              ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50 ring-1 ring-indigo-500/40' 
                              : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-700/60'
                          }`}
                          id={`onboarding-role-${role.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300' : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                              <Briefcase className="w-4 h-4" />
                            </div>
                            <span className={`text-xs font-bold ${isSelected ? 'text-indigo-950 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-200'}`}>
                              {role}
                            </span>
                          </div>
                          
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                            isSelected ? 'bg-indigo-600 border-transparent text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3px]" />}
                          </div>
                        </button>
                      );
                    })}

                    {filteredRoles.length === 0 && (
                      <div className="col-span-2 py-10 text-center text-slate-400 text-xs">
                        No target roles match your term. Refer to original listings.
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirmation & Resume Upload Screen */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  <div className="glass-inset p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200/70 dark:border-slate-800/70 pb-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Summary of Your Selection
                    </h3>

                    {/* Selected Companies List */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block uppercase">Selected Companies ({selectedCompanies.length}):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCompanies.map(comp => (
                          <span 
                            key={comp} 
                            className="bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
                          >
                            <Building className="w-3 h-3" />
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Selected Roles List */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block uppercase">Selected Roles ({selectedRoles.length}):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedRoles.map(role => (
                          <span 
                            key={role} 
                            className="bg-emerald-50/90 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
                          >
                            <Briefcase className="w-3 h-3" />
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Core Resume Upload Container */}
                  <div className="glass-card p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white tracking-tight flex items-center">
                        <FileText className="w-4 h-4 mr-1.5 text-indigo-600 dark:text-indigo-400" />
                        Step 3: Upload Your Current Resume
                      </h4>
                      <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold uppercase">MANDATORY FLOW</span>
                    </div>

                    {resumeUploaded ? (
                      /* Resume already successfully uploaded */
                      <div className="bg-emerald-50/60 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/50 rounded-xl p-4 flex items-center space-x-4">
                        <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-xl flex items-center justify-center border border-emerald-200 dark:border-emerald-800/50">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                            {resumeFileName}
                          </span>
                          <span className="text-[9px] text-slate-500 dark:text-slate-400 font-mono block">
                            Status: Ready for automatic alignment
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeUploaded(false);
                            setResumeFileName('');
                            setResumeUrl('');
                          }}
                          className="glass-btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer shrink-0"
                        >
                          Change File
                        </button>
                      </div>
                    ) : (
                      /* Drag-and-drop input */
                      <div>
                        <div 
                          onDragEnter={handleDrag}
                          onDragOver={handleDrag}
                          onDragLeave={handleDrag}
                          onDrop={handleDrop}
                          onClick={handleBrowseFiles}
                          className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer relative ${
                            dragActive 
                              ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/40' 
                              : 'glass-inset border-slate-300/80 dark:border-slate-700/80 hover:border-indigo-400'
                          }`}
                        >
                          <input
                            ref={fileInputRef}
                            type="file"
                            onChange={handleFileSelect}
                            accept=".pdf,.docx"
                            className="hidden"
                            id="onboarding-file-picker"
                          />

                          {uploading ? (
                            <div className="space-y-3 py-2">
                              <Loader2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto" />
                              <div className="space-y-1 max-w-xs mx-auto">
                                <span className="text-xs font-bold block text-slate-900 dark:text-white">Uploading to Secure Storage...</span>
                                <div className="w-full bg-slate-200/70 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div 
                                    className="bg-indigo-600 h-1.5 rounded-full transition-all duration-150" 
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
                                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                                  Drag and Drop Resume Here
                                </span>
                                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold block hover:underline">
                                  or Browse local folders
                                </span>
                              </div>
                              <p className="text-[9px] text-slate-500 dark:text-slate-400">PDF or DOCX standard files up to 10 MB</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Informative text before syncing */}
                  <div className="p-4 bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200/70 dark:border-indigo-800/50 rounded-xl flex items-start space-x-3">
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                      Our system will instantly format personalized action roadmaps & generate custom technical portfolios to prepare you for interviews at <strong>{selectedCompanies[0]}</strong> and more, tailored for your dream <strong>{selectedRoles[0]}</strong> role!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination Controls */}
            <div className="mt-8 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between">
              {/* Back Button */}
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={submitting}
                  className="glass-btn-secondary inline-flex items-center py-2 px-4 text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50"
                  id="btn-onboarding-back"
                >
                  <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                  <span>Back</span>
                </button>
              ) : (
                <div /> // spacing block
              )}

              {/* Next/Finish Buttons */}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="glass-btn-primary inline-flex items-center py-2.5 px-5 text-xs font-bold rounded-xl cursor-pointer"
                  id="btn-onboarding-next"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompleteSetup}
                  disabled={submitting || !resumeUploaded}
                  className="glass-btn-primary inline-flex items-center py-2.5 px-6 text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  id="btn-onboarding-finish"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                      <span>Syncing Cloud Sync...</span>
                    </>
                  ) : (
                    <>
                      <span>Complete Onboarding</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </>
                  )}
                </button>
              )}
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
