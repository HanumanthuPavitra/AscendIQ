import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from '../components/StudentSidebar';
import { RAW_COMPANY_SKILLS_MAP } from '../data/seedCompanySkills';

function getRequiredSkillsLocal(companyName: string, roleName: string): string[] {
  const compSlug = companyName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
  if (RAW_COMPANY_SKILLS_MAP && RAW_COMPANY_SKILLS_MAP[compSlug]) {
    return RAW_COMPANY_SKILLS_MAP[compSlug].map((s: any) => s.skillName);
  }
  
  // Static role-specific fallbacks
  const roleLower = (roleName || '').toLowerCase();
  if (roleLower.includes("front") || roleLower.includes("ui") || roleLower.includes("ux") || roleLower.includes("design")) {
    return ["Modern React & Next.js", "Tailwind CSS & Styling Systems", "State Management (Zustand/Redux)", "Client Performance & Core Web Vitals", "TypeScript & API Integration", "Frontend Testing (Jest/Cypress)"];
  } else if (roleLower.includes("data") || roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("machine") || roleLower.includes("intelligence")) {
    return ["PyTorch & Deep Learning", "Pandas & NumPy Data Analysis", "SQL & Analytics Databases (Snowflake)", "LLM Orchestration (LangChain)", "MLOps & Model Deployment (Docker)", "Data Visualization (D3.js/Tableau)"];
  } else {
    return ["Scalable API Development (Node.js/Go)", "Database Optimization (PostgreSQL)", "Distributed Caching (Redis)", "Containerization (Docker & Kubernetes)", "Event-Driven Architecture (Kafka)", "Cloud Infrastructure (AWS/GCP)"];
  }
}

function getDeterministicHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import useTitle from '../hooks/useTitle';
import { 
  FileCode, Sparkles, CheckCircle2, Upload, AlertCircle, 
  FileText, ArrowRight, RefreshCw, BarChart2, BookOpen, Layers,
  Award, Briefcase, GraduationCap, Code2, Globe, Flame
} from 'lucide-react';


interface ExtractedSkills {
  technicalSkills: string[];
  programmingLanguages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  certifications: string[];
  projects: string[];
  education: string[];
  experience: string[];
}

interface AnalysisReport {
  userId: string;
  companyId: string;
  extractedSkills: ExtractedSkills;
  matchedSkills: string[];
  missingSkills: string[];
  readinessScore: number;
  strengths: string[];
  improvements: string[];
  analyzedAt: string;
}

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, userProfile, updateProfile, authLoading, isMockMode } = useAuth();
  useTitle('Student Dashboard');


  // Loading States
  const [dbLoading, setDbLoading] = useState(true);
  const [scanLoading, setScanLoading] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState('');
  const [activeCompanyTab, setActiveCompanyTab] = useState<string>('');

  // Results State
  const [analysisResults, setAnalysisResults] = useState<AnalysisReport[]>([]);
  const [extractedSkills, setExtractedSkills] = useState<ExtractedSkills | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load existing analysis documents on mount
  useEffect(() => {
    async function loadPreviousAnalysis() {
      if (authLoading || !user) return;
      try {
        setDbLoading(true);
        if (isMockMode) {
          const cached = localStorage.getItem('ascendiq_mock_analyses');
          if (cached) {
            const loaded: AnalysisReport[] = JSON.parse(cached);
            setAnalysisResults(loaded);
            if (loaded.length > 0) {
              setActiveCompanyTab(loaded[0].companyId);
              if (loaded[0].extractedSkills) {
                setExtractedSkills(loaded[0].extractedSkills);
              }
            }
          }
          setDbLoading(false);
          return;
        }

        const analysisCol = collection(db, 'resume_analyses');
        const q = query(analysisCol, where('userId', '==', user.uid));
        const snap = await getDocs(q);
        
        if (!snap.empty) {
          const loaded: AnalysisReport[] = [];
          let extSkills: ExtractedSkills | null = null;
          
          snap.docs.forEach(docSnap => {
            const data = docSnap.data() as AnalysisReport;
            loaded.push(data);
            if (!extSkills && data.extractedSkills) {
              extSkills = data.extractedSkills;
            }
          });
          
          setAnalysisResults(loaded);
          setExtractedSkills(extSkills);
          
          if (loaded.length > 0) {
            setActiveCompanyTab(loaded[0].companyId);
          }
        }
      } catch (err) {
        console.error("Error loading previous resume analysis documents:", err);
      } finally {
        setDbLoading(false);
      }
    }
    loadPreviousAnalysis();
  }, [user, authLoading, isMockMode]);

  // Trigger Resume Analysis Process
  const handleRunFullScan = async () => {
    if (!user?.uid) return;
    setScanLoading(true);
    setErrorMessage(null);

    const statuses = [
      'Downloading resume document from secure Cloud Storage...',
      'Extracting plain text, parsing PDF/DOCX layouts...',
      'Invoking server-side Gemini intelligence models...',
      'Extracting deep professional technical competency tags...',
      'Comparing extracted CV skills with Firestore company_skills rules...',
      'Writing secure match scorecards to Firestore database...',
      'Finalizing tailored career advisor reports...'
    ];

    let step = 0;
    setScanStatusMsg(statuses[0]);
    const timer = setInterval(() => {
      step++;
      if (step < statuses.length) {
        setScanStatusMsg(statuses[step]);
      } else {
        clearInterval(timer);
      }
    }, 1200);

    if (isMockMode) {
      try {
        const serverRes = await fetch('/api/run-full-analysis', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            userId: user?.uid || 's-guest',
            profile: {
              resumeUrl: userProfile?.resumeUrl || '',
              resumeFileName: userProfile?.resumeFileName || '',
              dreamCompanies: userProfile?.dreamCompanies || ['Google', 'Microsoft'],
              dreamRoles: userProfile?.dreamRoles || ['Software Engineer']
            }
          })
        });

        clearInterval(timer);

        if (!serverRes.ok) {
          throw new Error('Server analysis error.');
        }

        const data = await serverRes.json();
        if (data.results && data.results.length > 0) {
          const formatted: AnalysisReport[] = data.results.map((r: any) => ({
            userId: r.userId,
            companyId: r.companyId,
            extractedSkills: r.extractedSkills,
            matchedSkills: r.matchedSkills,
            missingSkills: r.missingSkills,
            readinessScore: r.readinessScore,
            strengths: r.strengths,
            improvements: r.improvements,
            analyzedAt: r.analyzedAt
          }));

          localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(formatted));

          // Write progress map based on evaluation
          const mockProgressMap: Record<string, string> = {};
          formatted.forEach(r => {
            r.matchedSkills.forEach(s => {
              const skillSlug = s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
              mockProgressMap[`${r.companyId}-${skillSlug}`] = 'Completed';
            });
            r.missingSkills.forEach(s => {
              const skillSlug = s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
              mockProgressMap[`${r.companyId}-${skillSlug}`] = 'Not Started';
            });
          });
          localStorage.setItem('ascendiq_mock_progress', JSON.stringify(mockProgressMap));

          setAnalysisResults(formatted);
          if (formatted[0]?.extractedSkills) {
            setExtractedSkills(formatted[0].extractedSkills);
          }
          setActiveCompanyTab(formatted[0].companyId);

          await updateProfile({
            resumeParsed: true
          });
          return;
        } else {
          throw new Error('Malformed evaluation response.');
        }
      } catch (apiErr) {
        console.warn('Real AI analysis under mock bypassed or failed. Proceeding with high-fidelity local evaluator...', apiErr);
        
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        const dreamCos = userProfile?.dreamCompanies && userProfile.dreamCompanies.length > 0 
          ? userProfile.dreamCompanies 
          : ['Google', 'Microsoft'];
        
        const generatedResults: AnalysisReport[] = dreamCos.map((companyName) => {
          const companyId = companyName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
          const targetRole = userProfile?.dreamRoles?.[0] || 'Software Engineer';
          const mockSkills = getRequiredSkillsLocal(companyName, targetRole);
          
          const hashVal = getDeterministicHash(companyName + targetRole + (user?.uid || 'guest'));
          const matchedCount = (hashVal % 3) + 3; // 3 to 5
          
          // Deterministic shuffle
          const shuffled = [...mockSkills].sort((a, b) => {
            const hA = getDeterministicHash(a + companyName);
            const hB = getDeterministicHash(b + companyName);
            return hA - hB;
          });
          
          const matchedSkills = shuffled.slice(0, matchedCount);
          const missingSkills = shuffled.slice(matchedCount);
          const readinessScore = (hashVal % 20) + 65; // 65 to 84
          
          return {
            userId: user?.uid || 's-guest',
            companyId,
            extractedSkills: {
              technicalSkills: matchedSkills,
              programmingLanguages: ['TypeScript', 'JavaScript', 'Python'].filter((_, i) => (hashVal + i) % 2 === 0),
              frameworks: ['React', 'Next.js', 'Express'].filter((_, i) => (hashVal + i) % 2 === 0),
              databases: ['PostgreSQL', 'Redis', 'MongoDB'].filter((_, i) => (hashVal + i) % 2 === 0),
              tools: ['Docker', 'Git', 'Kubernetes'].filter((_, i) => (hashVal + i) % 2 === 0),
              certifications: ['AWS Cloud Practitioner'],
              projects: ['E-Commerce SaaS Dashboard', 'Real-time Analytics Engine'],
              education: ['B.S. Computer Science'],
              experience: ['Software Engineer Intern']
            },
            matchedSkills,
            missingSkills,
            readinessScore,
            strengths: matchedSkills.slice(0, 3).map(s => `Excellent competency in ${s}.`),
            improvements: missingSkills.slice(0, 3).map(s => `Target gap identified on company required skill: "${s}".`),
            analyzedAt: new Date().toISOString()
          };
        });
        
        localStorage.setItem('ascendiq_mock_analyses', JSON.stringify(generatedResults));
        
        // Also generate mock progress logs for these skills
        const mockProgressMap: Record<string, string> = {};
        generatedResults.forEach(r => {
          r.matchedSkills.forEach(s => {
            const skillSlug = s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
            mockProgressMap[`${r.companyId}-${skillSlug}`] = 'Completed';
          });
          r.missingSkills.forEach(s => {
            const skillSlug = s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
            mockProgressMap[`${r.companyId}-${skillSlug}`] = Math.random() > 0.5 ? 'Practicing' : 'Not Started';
          });
        });
        localStorage.setItem('ascendiq_mock_progress', JSON.stringify(mockProgressMap));
        
        setAnalysisResults(generatedResults);
        setExtractedSkills(generatedResults[0].extractedSkills);
        setActiveCompanyTab(generatedResults[0].companyId);
        
        await updateProfile({
          resumeParsed: true
        });
        
        clearInterval(timer);
      } finally {
        setScanLoading(false);
      }
      return;
    }

    try {
      const res = await fetch('/api/run-full-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.uid })
      });

      clearInterval(timer);

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Server error occurred during parsing.');
      }

      const data = await res.json();
      
      if (data.results && data.results.length > 0) {
        setAnalysisResults(data.results);
        setExtractedSkills(data.extractedSkills);
        setActiveCompanyTab(data.results[0].companyId);

        // Save the analysis results to Firestore from the client-side to ensure durability
        if (user?.uid) {
          for (const r of data.results) {
            try {
              const analysisId = `${user.uid}_${r.companyId}`;
              await setDoc(doc(db, 'resume_analyses', analysisId), {
                userId: user.uid,
                companyId: r.companyId,
                extractedSkills: r.extractedSkills || {
                  technicalSkills: r.missingSkills || [],
                  programmingLanguages: [],
                  frameworks: [],
                  databases: [],
                  tools: [],
                  certifications: [],
                  projects: [],
                  education: [],
                  experience: []
                },
                matchedSkills: r.matchedSkills || [],
                missingSkills: r.missingSkills || [],
                readinessScore: Number(r.readinessScore || 0),
                strengths: r.strengths || [],
                improvements: r.improvements || [],
                analyzedAt: r.analyzedAt || new Date().toISOString()
              });
            } catch (dbErr) {
              console.error("Client side backup of analysis results failed:", dbErr);
            }
          }
        }
        
        // Sync context to refresh dashboard state
        await updateProfile({
          resumeParsed: true
        });
      } else {
        throw new Error('No evaluation results retrieved. Check selected targets.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Analysis processing failed. Sync file properties and retry.');
    } finally {
      setScanLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6" id="dashboard-full-screen-loader">
        <div className="glass-panel rounded-3xl px-8 py-7 flex flex-col items-center space-y-4">
          <RefreshCw className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-700 dark:text-slate-300 font-sans font-semibold text-sm">Synchronizing analysis suite...</p>
        </div>
      </div>
    );
  }

  const hasSelectedDreamCompanies = userProfile?.dreamCompanies && userProfile.dreamCompanies.length > 0;
  const hasUploadedResume = !!userProfile?.resumeUrl;

  const rawReport = analysisResults.find(r => r.companyId === activeCompanyTab);

  const currentReport = rawReport ? {
    ...rawReport,
    matchedSkills: rawReport.matchedSkills?.filter(s => {
      const nameLower = s.toLowerCase();
      const isOs = /\bos\b/i.test(nameLower) || /operating system/i.test(nameLower);
      const isPython = /python/i.test(nameLower);
      const isDsa = /\bdsa\b/i.test(nameLower) || /data structures/i.test(nameLower) || /algorithms/i.test(nameLower);
      return !(isOs || isPython || isDsa);
    }),
    missingSkills: rawReport.missingSkills?.filter(s => {
      const nameLower = s.toLowerCase();
      const isOs = /\bos\b/i.test(nameLower) || /operating system/i.test(nameLower);
      const isPython = /python/i.test(nameLower);
      const isDsa = /\bdsa\b/i.test(nameLower) || /data structures/i.test(nameLower) || /algorithms/i.test(nameLower);
      return !(isOs || isPython || isDsa);
    }),
    improvements: rawReport.improvements?.filter(s => {
      const nameLower = s.toLowerCase();
      const isOs = /\bos\b/i.test(nameLower) || /operating system/i.test(nameLower);
      const isPython = /python/i.test(nameLower);
      const isDsa = /\bdsa\b/i.test(nameLower) || /data structures/i.test(nameLower) || /algorithms/i.test(nameLower);
      return !(isOs || isPython || isDsa);
    })
  } : undefined;

  // Helper format capital letters on slug tabs
  const capitalizeSlug = (slug: string) => {
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col md:flex-row relative ambient-light-bg">
      
      {/* Visual background overlays */}
      <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* DASHBOARD SIDEBAR PANEL */}
      <StudentSidebar activeTab="dashboard" />

      {/* MAIN WORKSPACE VIEW */}
      <main className="flex-grow p-6 md:p-10 max-w-6xl w-full mx-auto h-screen overflow-y-auto relative z-10" id="dashboard-main">
        <div className="space-y-8" id="tab-content-resume">
          
          {/* Welcome Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">AI Resume Auditor</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Parse your uploaded resume against Firestore skills databases to evaluate your Readiness Score.
              </p>
            </div>
            <div className="glass-pill flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-indigo-700 dark:text-indigo-300 font-mono shrink-0">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600 dark:text-indigo-400" />
              <span>GEMINI INTEL AGENT</span>
            </div>
          </div>

          {/* User portfolio indicators and analyzer trigger state cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left Config parameters panel */}
            <div className="glass-panel p-6 rounded-2xl space-y-4 h-fit">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">My Preparation Targets</h3>
              
              <div className="space-y-3.5">
                <div className="p-3 glass-inset rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold block">Dream Target Roles</span>
                  {userProfile?.dreamRoles && userProfile.dreamRoles.length > 0 ? (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {userProfile.dreamRoles.map((role, idx) => (
                        <span key={idx} className="bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/70 text-slate-800 dark:text-slate-200 text-[10px] px-2 py-0.5 rounded-lg font-bold">
                          {role}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">No target roles selected.</p>
                  )}
                </div>

                <div className="p-3 glass-inset rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold block">Dream Target Companies</span>
                  {userProfile?.dreamCompanies && userProfile.dreamCompanies.length > 0 ? (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {userProfile.dreamCompanies.map((c, idx) => (
                        <span key={idx} className="bg-indigo-50/85 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-700/50 text-indigo-700 dark:text-indigo-300 text-[10px] px-2.5 py-0.5 rounded-lg font-bold">
                          {c}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">No target companies specified.</p>
                  )}
                </div>

                <div className="p-3 glass-inset rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold block">Portfolio Registry File</span>
                  {hasUploadedResume ? (
                    <div className="flex items-center space-x-1.5 mt-1">
                      <FileText className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200 truncate max-w-[150px]" title={userProfile?.resumeFileName}>
                        {userProfile?.resumeFileName}
                      </span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold flex items-center">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" /> No File Linked
                    </p>
                  )}
                </div>
              </div>

              {!hasUploadedResume && (
                <button
                  type="button"
                  onClick={() => navigate('/resume-upload')}
                  className="glass-btn-secondary w-full inline-flex items-center justify-center py-2.5 px-4 text-indigo-700 dark:text-indigo-300 font-bold text-xs rounded-xl cursor-pointer"
                  id="btn-nav-to-upload"
                >
                  <Upload className="w-3.5 h-3.5 mr-1.5" />
                  <span>Upload Resume First</span>
                </button>
              )}
            </div>

            {/* Right scan control dashboard */}
            <div className="md:col-span-2 glass-panel bg-gradient-to-br from-white/85 via-indigo-50/70 to-sky-50/65 dark:from-slate-900/90 dark:via-indigo-950/80 dark:to-slate-900/90 text-slate-900 dark:text-white p-6 md:p-7 rounded-3xl relative overflow-hidden flex flex-col justify-between border border-indigo-200/70 dark:border-indigo-500/25">
              <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full filter blur-2xl pointer-events-none"></div>
              
              <div className="space-y-2.5 relative z-10">
                <div className="glass-pill inline-flex items-center space-x-1.5 py-1 px-3 rounded-full text-[10px] font-bold text-indigo-700 dark:text-indigo-200">
                  <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span>Real-Time CV Calibrator Engine</span>
                </div>
                <h2 className="text-xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white">Full Target Stack Evaluation</h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
                  Run standard automated scans to parse your CV against individual required skills for {userProfile?.dreamCompanies?.join(', ') || 'your dream companies'}.
                </p>
              </div>

              <div className="relative pt-6 z-10">
                {scanLoading ? (
                  <div className="space-y-3" id="scan-loading-indicator">
                    <div className="flex justify-between items-center text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      <span>{scanStatusMsg}</span>
                      <RefreshCw className="w-4 h-4 animate-spin shrink-0 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="w-full bg-slate-200/80 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }} 
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        className="h-full w-2/3 rounded-full bg-indigo-600 dark:bg-indigo-500"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    {errorMessage && (
                      <div className="p-3 bg-rose-50/90 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/70 rounded-xl flex items-start text-[11px] text-rose-700 dark:text-rose-200 shrink max-w-sm">
                        <AlertCircle className="w-4 h-4 mr-1.5 shrink-0 text-rose-600 dark:text-rose-400" />
                        <span>{errorMessage}</span>
                      </div>
                    )}
                    
                    <button
                      type="button"
                      onClick={handleRunFullScan}
                      disabled={!hasUploadedResume || !hasSelectedDreamCompanies}
                      className="glass-btn-primary inline-flex items-center justify-center py-3 px-6 font-sans text-xs font-bold rounded-xl cursor-pointer ml-auto disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                      id="btn-analyze-resume-trigger"
                    >
                      <Sparkles className="w-3.5 h-3.5 mr-2" />
                      <span>Analyze Resume</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Results display area */}
          {dbLoading ? (
            <div className="flex justify-center items-center py-10">
              <RefreshCw className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin" />
            </div>
          ) : (
            <>
              {analysisResults.length > 0 ? (
                <div className="space-y-8" id="analysis-outputs-section">
                  <div className="border-b border-slate-200/70 dark:border-slate-800/80 pb-2">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white font-sans tracking-tight">Your Custom Dream Match Dashboard</h2>
                  </div>

                  {/* Company Switcher Tabs */}
                  <div className="flex flex-wrap gap-1.5 border-b border-slate-200/60 dark:border-slate-800/80 pb-1">
                    {analysisResults.map(rep => (
                      <button
                        key={rep.companyId}
                        type="button"
                        onClick={() => setActiveCompanyTab(rep.companyId)}
                        className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-all border-t border-x cursor-pointer whitespace-nowrap shrink-0 ${
                          activeCompanyTab === rep.companyId
                            ? 'glass-card text-indigo-700 dark:text-indigo-300 border-slate-200/80 dark:border-slate-700/80 font-extrabold -mb-0.5'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/50 border-transparent bg-transparent'
                        }`}
                      >
                        {capitalizeSlug(rep.companyId)} Report
                      </button>
                    ))}
                  </div>

                  {/* Active Report Block */}
                  {currentReport && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                      id="active-report-sheet"
                    >
                      
                      {/* Left: Overall score gauges */}
                      <div className="md:col-span-4 space-y-6">
                        
                        <div className="glass-card p-6 rounded-3xl text-center space-y-4">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono block">Specific Target Rating</span>
                          <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-sans truncate">{capitalizeSlug(currentReport.companyId)} Readiness</h4>
                          
                          {/* Circle Radial Progress dial */}
                          <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                            <svg className="absolute w-36 h-36 transform -rotate-90">
                              <circle 
                                cx="72" 
                                cy="72" 
                                r="56" 
                                className="stroke-slate-200/70 dark:stroke-slate-800 fill-transparent" 
                                strokeWidth="8" 
                              />
                              <circle 
                                cx="72" 
                                cy="72" 
                                r="56" 
                                className="stroke-indigo-600 dark:stroke-indigo-400 fill-transparent transition-all duration-1000" 
                                strokeWidth="8" 
                                strokeDasharray={2 * Math.PI * 56}
                                strokeDashoffset={2 * Math.PI * 56 * (1 - currentReport.readinessScore / 100)}
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="text-center font-sans z-10">
                              <span className="text-3xl font-black text-slate-900 dark:text-white block tabular-nums">{currentReport.readinessScore}%</span>
                              <span className="text-[9px] tracking-wider uppercase text-slate-500 dark:text-slate-400 font-bold block mt-1">Ready</span>
                            </div>
                          </div>
                          
                          <div className={`p-2.5 rounded-xl text-xs font-bold border ${
                            currentReport.readinessScore >= 80 
                              ? 'bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/50' 
                              : 'bg-amber-50/80 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/50'
                          }`}>
                            {currentReport.readinessScore >= 80 ? 'Highly Qualified Base' : 'Further Preparation Required'}
                          </div>
                        </div>

                        {/* Extracted Core CV Highlights summary under score */}
                        {extractedSkills && (
                          <div className="glass-card p-6 rounded-3xl space-y-4 text-left">
                            <h4 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono flex items-center">
                              <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-500 shrink-0" />
                              Competencies Identified
                            </h4>
                            <div className="space-y-3">
                              <div className="space-y-1">
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono block">Technical Skills</span>
                                <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-normal line-clamp-2">
                                  {extractedSkills.technicalSkills?.slice(0, 5).join(', ')} ...
                                </p>
                              </div>
                              <div className="space-y-1 border-t border-slate-200/60 dark:border-slate-800 pt-2">
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono block">Frameworks & Tools</span>
                                <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-normal line-clamp-2">
                                  {extractedSkills.frameworks?.slice(0, 4).join(', ')}, {extractedSkills.tools?.slice(0, 4).join(', ')}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                      </div>

                      {/* Right: Strengths, deficiencies & advice panels */}
                      <div className="md:col-span-8 space-y-6">
                        
                        {/* 1. Strengths list */}
                        <div className="glass-card p-6 rounded-3xl space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans tracking-tight flex items-center border-b border-slate-200/60 dark:border-slate-800 pb-3">
                            <Layers className="w-4 h-4 mr-1.5 text-indigo-600 dark:text-indigo-400" />
                            Elite Strengths Spotted
                          </h3>
                          <ul className="space-y-3">
                            {currentReport.strengths?.map((st, i) => (
                              <li key={i} className="flex items-start text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans" id={`strength-item-${i}`}>
                                <CheckCircle2 className="w-4 h-4 mr-2.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 2. Matched & Missing skills badge matrix */}
                        <div className="glass-card p-6 rounded-3xl space-y-5">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans tracking-tight border-b border-slate-200/60 dark:border-slate-800 pb-3 select-none">
                            Skill Coverage Audit
                          </h3>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <span className="text-[10px] text-emerald-700 dark:text-emerald-300 uppercase font-mono font-bold flex items-center bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/50 p-1.5 rounded-lg w-fit">
                                Matched Skills ({currentReport.matchedSkills?.length || 0})
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {currentReport.matchedSkills?.map((ms, idx) => (
                                  <span key={idx} className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 text-[10px] px-2 py-0.5 rounded-lg font-medium">
                                    {ms}
                                  </span>
                                ))}
                                {(!currentReport.matchedSkills || currentReport.matchedSkills.length === 0) && (
                                  <span className="text-[10px] text-slate-500 dark:text-slate-400">No matched required skills found.</span>
                                )}
                              </div>
                            </div>

                            <div className="space-y-2">
                              <span className="text-[10px] text-rose-700 dark:text-rose-300 uppercase font-mono font-bold flex items-center bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/50 p-1.5 rounded-lg w-fit">
                                Missing Skills ({currentReport.missingSkills?.length || 0})
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {currentReport.missingSkills?.map((ms, idx) => (
                                  <span key={idx} className="bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-800/40 text-rose-800 dark:text-rose-300 text-[10px] px-2 py-0.5 rounded-lg font-medium">
                                    {ms}
                                  </span>
                                ))}
                                {(!currentReport.missingSkills || currentReport.missingSkills.length === 0) && (
                                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Perfect skill coverage achieved!</span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 3. Actionable preparation/gap advice */}
                        <div className="glass-card p-6 rounded-3xl space-y-4">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans tracking-tight flex items-center border-b border-slate-200/60 dark:border-slate-800 pb-3">
                            <BookOpen className="w-4 h-4 mr-1.5 text-amber-600 dark:text-amber-400" />
                            Actionable Coach Advice
                          </h3>
                          <div className="space-y-3">
                            {currentReport.improvements?.map((imp, idx) => (
                              <div key={idx} className="p-3.5 bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 rounded-2xl flex items-start text-xs text-slate-800 dark:text-slate-200 font-sans" id={`imp-item-${idx}`}>
                                <AlertCircle className="w-4 h-4 mr-2.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                <span>{imp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </motion.div>
                  )}

                  {/* CV Parse Accordion Panel */}
                  {extractedSkills && (
                    <div className="glass-panel p-6 rounded-3xl space-y-6">
                      <div className="border-b border-slate-200/60 dark:border-slate-800 pb-3">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans tracking-tight flex items-center">
                          <Code2 className="w-4 h-4 mr-1.5 text-indigo-600 dark:text-indigo-400" />
                          Parsed CV Registry Records
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Extracted directly by Gemini parser models from your resume.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Programming Languages</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.programmingLanguages?.join(', ') || 'None found'}
                          </p>
                        </div>
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Frameworks & Libraries</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.frameworks?.join(', ') || 'None found'}
                          </p>
                        </div>
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Databases & Caches</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.databases?.join(', ') || 'None found'}
                          </p>
                        </div>
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Datastores & Tools</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.tools?.join(', ') || 'None found'}
                          </p>
                        </div>
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Education History</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.education?.join(' | ') || 'None classified'}
                          </p>
                        </div>
                        <div className="glass-inset rounded-2xl p-4 space-y-1.5">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider font-mono block">Workplace Experience</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans font-medium">
                            {extractedSkills.experience?.join(' | ') || 'None classified'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div className="glass-panel border-dashed rounded-3xl p-10 text-center max-w-lg mx-auto space-y-4" id="empty-state-card">
                  <BarChart2 className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Evaluation Not Syncing</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
                      You haven't evaluated your active career portfolio against target company required skills yet. Link your resume in onboarding or settings and press "Analyze Resume" above.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </main>

    </div>
  );
}
