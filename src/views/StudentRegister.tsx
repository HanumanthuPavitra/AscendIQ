import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth, db } from '../lib/firebase';
import { doc, updateDoc, setDoc } from 'firebase/firestore';
import { 
  Cpu, Mail, Lock, User, Phone, AlertCircle, ArrowLeft, ArrowRight, 
  Eye, EyeOff, Loader2, Upload, FileText, Building, Briefcase, CheckCircle2,
  ChevronDown, Search, X
} from 'lucide-react';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';

const rawSeedNames = getFullyFormedSeedCompanies().map(c => c.name);
const PREDEFINED_COMPANIES = Array.from(new Set([
  ...rawSeedNames,
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Zoho', 'TCS', 'Infosys', 'Wipro', 
  'Cognizant', 'Accenture', 'Flipkart', 'Zomato', 'Swiggy', 'Razorpay', 'CRED'
])).sort();

const PREDEFINED_ROLES = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Data Analyst', 'Data Scientist', 'Cyber Security Analyst', 'Cloud Engineer', 'DevOps Engineer', 'Product Manager'
];

export default function StudentRegister() {
  const navigate = useNavigate();
  const { register, reloadProfile, isMockMode } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Target Role & Company Fields
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(['Google']);
  const [companySearch, setCompanySearch] = useState('');
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const companyDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedRole, setSelectedRole] = useState('Software Engineer');

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(event.target as Node)) {
        setShowCompanyDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [companyDropdownRef]);

  // Resume File Fields
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    // Name validation
    if (!name.trim()) {
      setError('Full Name is required.');
      return false;
    }

    // Email validation
    if (!email) {
      setError('Email address is required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email format (e.g. yourname@domain.com).');
      return false;
    }

    // Mobile validation: 10 digits
    if (!mobile) {
      setError('Mobile Number is required.');
      return false;
    }
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobile)) {
      setError('Mobile Number must be exactly 10 digits.');
      return false;
    }

    // Password validation: minimum 8 characters
    if (!password) {
      setError('Password is required.');
      return false;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return false;
    }

    // Confirm password validation: must match
    if (password !== confirmPassword) {
      setError('Confirm Password must exactly match safety password.');
      return false;
    }

    // Resume validation
    if (!resumeFile) {
      setError('Please select or drag-and-drop your Resume (PDF or DOCX) to complete registration.');
      return false;
    }

    if (selectedCompanies.length === 0) {
      setError('Please select at least one dream company from the selection panel.');
      return false;
    }

    return true;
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
      const file = e.dataTransfer.files[0];
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (file.size === 0) {
        setError('This file is empty (0 bytes) and cannot be analyzed. Please upload a valid PDF or DOCX resume.');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.');
        return;
      }
      if (ext === 'pdf' || ext === 'docx') {
        setResumeFile(file);
        setError('');
      } else {
        setError('Unsupported file type. Please upload a valid PDF or DOCX resume.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (file.size === 0) {
        setError('This file is empty (0 bytes) and cannot be analyzed. Please upload a valid PDF or DOCX resume.');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File size exceeds the 10 MB limit. Please upload a smaller PDF or DOCX resume.');
        return;
      }
      if (ext === 'pdf' || ext === 'docx') {
        setResumeFile(file);
        setError('');
      } else {
        setError('Unsupported file type. Please upload a valid PDF or DOCX resume.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;
    if (!resumeFile) return;

    setLoading(true);
    try {
      // 0. Strictly validate document BEFORE creating account or writing any data
      const preValData = new FormData();
      preValData.append('resume', resumeFile);
      const valRes = await fetch('/api/validate-resume', {
        method: 'POST',
        body: preValData
      });
      const valPayload = await valRes.json().catch(() => ({}));
      if (!valRes.ok || !valPayload.valid) {
        throw new Error(
          valPayload.error ||
            'This file does not appear to be a valid resume. Please upload a clear PDF or DOCX resume.'
        );
      }

      // 1. Create Firebase Authentication account and initial local/online profile
      await register(
        name.trim(), 
        email.trim(), 
        mobile.trim(), 
        password,
        selectedCompanies,
        [selectedRole],
        '',
        resumeFile.name,
        true
      );

      // 2. Fetch user uid (real or fallback mock ID)
      let uid = auth.currentUser ? auth.currentUser.uid : '';
      if (!uid) {
        try {
          const cachedStudent = JSON.parse(localStorage.getItem('ascendiq_student') || '{}');
          uid = cachedStudent.id || `s-${Date.now()}`;
        } catch {
          uid = `s-${Date.now()}`;
        }
      }

      // 3. Perform validated file upload, extraction, and multi-stage analysis
      const formData = new FormData();
      formData.append('userId', uid);
      formData.append('dreamCompany', selectedCompanies[0] || 'Google');
      formData.append('dreamCompanies', JSON.stringify(selectedCompanies));
      formData.append('targetRole', selectedRole);
      formData.append('resume', resumeFile);

      const res = await fetch('/api/upload-and-analyze', {
        method: 'POST',
        body: formData
      });

      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(resData.error || 'Server rejected resume upload');
      }

      // 4. Sync client Firestore / localStorage so Starter Tier projects also stay updated
      if (auth.currentUser && !isMockMode) {
        try {
          await updateDoc(doc(db, 'users', auth.currentUser.uid), {
            resumeUrl: resData.resumeUrl,
            resumeFileName: resData.resumeFileName || resumeFile.name,
            resumeUploadedAt: resData.resumeUploadedAt || new Date().toISOString(),
            resumeParsed: true
          });
          if (Array.isArray(resData.results)) {
            for (const r of resData.results) {
              await setDoc(doc(db, 'resume_analyses', `${auth.currentUser.uid}_${r.companyId}`), r);
            }
          }
          await reloadProfile();
        } catch (syncErr) {
          console.warn('Client Firestore sync after registration:', syncErr);
        }
      } else {
        try {
          const cachedStudent = JSON.parse(localStorage.getItem('ascendiq_student') || '{}');
          localStorage.setItem(
            'ascendiq_student',
            JSON.stringify({
              ...cachedStudent,
              resumeUrl: resData.resumeUrl,
              resumeFileName: resData.resumeFileName || resumeFile.name,
              resumeUploadedAt: resData.resumeUploadedAt,
              resumeParsed: true
            })
          );
          if (Array.isArray(resData.results)) {
            localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(resData.results));
          }
        } catch {
          // ignore storage quota
        }
      }

      // 5. Navigate to Student Dashboard Overview
      navigate('/student/dashboard');

    } catch (err: any) {
      console.error('Registration Error:', err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email address is already associated with another student account.');
      } else if (err.code === 'auth/weak-password') {
        setError('The password is too weak. Please use a stronger string.');
      } else if (err.code === 'auth/invalid-email') {
        setError('The format of your email address is invalid.');
      } else {
        setError(err.message || 'An error occurred during database allocation. Please retry.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col justify-center items-center py-12 px-4 relative overflow-y-auto" id="student-register-view">
      {/* Background soft lighting */}
      <div className="absolute top-1/4 right-1/4 w-[480px] h-[380px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-[380px] h-[340px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Launcher Logo */}
      <div 
        onClick={() => navigate('/')} 
        className="flex items-center space-x-2.5 cursor-pointer group mb-6"
        id="student-register-logo"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <span className="font-sans font-extrabold tracking-tight text-xl text-slate-900 dark:text-white">
          Ascend<span className="text-indigo-600 dark:text-indigo-400">IQ</span>
        </span>
      </div>

      {/* Register Panel */}
      <div className="glass-panel p-8 rounded-3xl max-w-xl w-full space-y-6 relative" id="student-register-card">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Student Registration</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
            Create your account, upload your resume, and configure target parameters for direct Gemini-backed career alignment metrics.
          </p>
        </div>

        {error && (
          <div className="bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-4 rounded-xl flex items-center space-x-2 text-rose-700 dark:text-rose-300 text-xs text-left" id="register-error-box">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-500 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" id="register-form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full name input */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs placeholder:text-slate-400"
                  placeholder="Sarah Jenkins"
                  id="register-input-name"
                  required
                />
              </div>
            </div>

            {/* Email input */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs placeholder:text-slate-400"
                  placeholder="sarah@jenkins.com"
                  id="register-input-email"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Mobile phone input */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Mobile Number (10 Digits)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Phone className="h-4 w-4" />
                </span>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  maxLength={10}
                  className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs placeholder:text-slate-400"
                  placeholder="9876543210"
                  id="register-input-mobile"
                  required
                />
              </div>
            </div>

            {/* Target Dream Company Selection */}
            <div className="space-y-1.5 col-span-1" ref={companyDropdownRef}>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Dream Companies (Select one or more)</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
                  className="glass-input w-full inline-flex items-center justify-between pl-10 pr-4 py-2.5 rounded-xl text-xs cursor-pointer text-left font-medium"
                  id="register-input-company-toggle"
                >
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                    <Building className="h-4 w-4" />
                  </span>
                  <span className="truncate">
                    {selectedCompanies.length === 0 
                      ? 'Select Companies' 
                      : selectedCompanies.length === 1 
                        ? selectedCompanies[0] 
                        : `${selectedCompanies.length} Companies Selected`}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-150 shrink-0 ${showCompanyDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showCompanyDropdown && (
                  <div className="glass-dropdown absolute z-30 mt-1.5 w-full rounded-2xl p-3 space-y-2.5" id="company-picker-popover">
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                        <Search className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="text"
                        value={companySearch}
                        onChange={(e) => setCompanySearch(e.target.value)}
                        placeholder="Search available brands..."
                        className="glass-input block w-full pl-8 pr-3 py-1.5 rounded-lg text-[11px]"
                        id="company-search-box"
                      />
                    </div>

                    <div className="max-h-48 overflow-y-auto space-y-1 pr-1 font-sans text-xs">
                      {PREDEFINED_COMPANIES.filter(comp => comp.toLowerCase().includes(companySearch.toLowerCase())).map(comp => {
                        const isChecked = selectedCompanies.includes(comp);
                        return (
                          <label key={comp} className="flex items-center space-x-2 px-2.5 py-1.5 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 rounded-lg cursor-pointer transition-colors">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                if (isChecked) {
                                  setSelectedCompanies(selectedCompanies.filter(c => c !== comp));
                                } else {
                                  setSelectedCompanies([...selectedCompanies, comp]);
                                }
                              }}
                              className="w-3.5 h-3.5 text-indigo-600 border-slate-300 dark:border-slate-600 rounded focus:ring-indigo-500 cursor-pointer"
                            />
                            <span className="text-slate-700 dark:text-slate-200 font-medium text-[11px]">{comp}</span>
                          </label>
                        );
                      })}
                      {PREDEFINED_COMPANIES.filter(comp => comp.toLowerCase().includes(companySearch.toLowerCase())).length === 0 && (
                        <div className="text-center text-[10px] text-slate-400 py-4">No matching companies found.</div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Selected Companies Tags */}
              {selectedCompanies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1.5" id="selected-companies-tags">
                  {selectedCompanies.map(comp => (
                    <span key={comp} className="inline-flex items-center space-x-1 px-2.5 py-1 bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/50 rounded-full text-[10px] text-indigo-700 dark:text-indigo-300 font-bold">
                      <span>{comp}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedCompanies(selectedCompanies.filter(c => c !== comp))}
                        className="text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-200 transition-colors focus:outline-none cursor-pointer"
                        aria-label={`Remove ${comp}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Target Role Selection */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Target Role</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="glass-input block w-full pl-10 pr-4 py-2.5 rounded-xl text-xs cursor-pointer"
                  id="register-input-role"
                  required
                >
                  {PREDEFINED_ROLES.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password input */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password (Min. 8 Chars)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  className="glass-input block w-full pl-10 pr-10 py-2.5 rounded-xl text-xs placeholder:text-slate-400"
                  placeholder="••••••••"
                  id="register-input-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  id="register-btn-password-toggle"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Confirm Password complex field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Confirm Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="glass-input block w-full pl-10 pr-10 py-2.5 rounded-xl text-xs placeholder:text-slate-400"
                placeholder="••••••••"
                id="register-input-confirm"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                id="register-btn-confirm-toggle"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Styled Drag-and-Drop Resume File Upload field (ST_1 / ST_2 / ST_3) */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Upload Professional Resume (PDF or DOCX)</label>
            
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 text-center ${
                dragActive ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40' : 
                resumeFile ? 'border-emerald-400/80 bg-emerald-50/40 dark:bg-emerald-950/25' : 'glass-inset border-slate-300/80 dark:border-slate-700/80 hover:border-indigo-400'
              }`}
              id="resume-dropzone"
            >
              <input 
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {resumeFile ? (
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-10 h-10 bg-emerald-100/80 dark:bg-emerald-950/60 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1">{resumeFile.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">{(resumeFile.size / (1024 * 1024)).toFixed(2)} MB • Ready</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 flex flex-col items-center text-slate-500 dark:text-slate-400">
                  <div className="w-10 h-10 bg-indigo-50/90 dark:bg-indigo-950/50 rounded-full flex items-center justify-center border border-indigo-200/60 dark:border-indigo-800/50">
                    <Upload className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Drag & drop your resume file here or <span className="text-indigo-600 dark:text-indigo-400 underline">browse</span></p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Supports standard PDF or Microsoft Word Document (.pdf, .docx)</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glass-btn-primary w-full inline-flex items-center justify-center py-3 px-4 text-xs font-bold rounded-xl mt-2 font-sans cursor-pointer disabled:opacity-50"
            id="register-btn-submit"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Running Server-Side Text Extraction & AI Analysis...</span>
              </>
            ) : (
              <>
                <span>Register & Analyze Resume</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-800/70 pt-4">
          <span>Already registered with us? </span>
          <Link to="/student/login" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-bold underline" id="link-to-login">
            Sign In Here
          </Link>
        </div>
      </div>

      <button 
        onClick={() => navigate('/auth')}
        className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pt-6 hover:underline gap-1.5 cursor-pointer"
        id="register-back-auth"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Change Workspace Type</span>
      </button>
    </div>
  );
}
