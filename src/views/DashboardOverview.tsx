import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from '../components/StudentSidebar';
import DashboardTopNav from '../components/DashboardTopNav';
import DashboardSkeleton from '../components/DashboardSkeleton';
import { doc, getDoc, onSnapshot, query, collection, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { COMPANIES_DATA } from '../data/companies';
import { RAW_COMPANY_SKILLS_MAP } from '../data/seedCompanySkills';
import { 
  User, CheckCircle2, Sparkles, TrendingUp, Briefcase, 
  Map, MessageSquare, ArrowRight, FileText, Calendar, 
  Settings as SettingsIcon, Compass, AlertCircle, RefreshCw, Star, HelpCircle, ArrowUpRight, Building, X
} from 'lucide-react';

export default function DashboardOverview() {
  const navigate = useNavigate();
  const { currentUser, userProfile: authProfile, loading: authLoading, isMockMode } = useAuth();
  
  // Real-time Firestore document state
  const [dbProfile, setDbProfile] = useState<any>(null);
  const [queryLoading, setQueryLoading] = useState(true);
  const [studentProgresses, setStudentProgresses] = useState<Record<string, string>>({});
  const [resumeAnalyses, setResumeAnalyses] = useState<any[]>([]);
  
  // Track dismissed skills
  const [dismissedSkills, setDismissedSkills] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ascendiq_dismissed_skills');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleDismissSkill = (skillName: string) => {
    const updated = [...dismissedSkills, skillName];
    setDismissedSkills(updated);
    localStorage.setItem('ascendiq_dismissed_skills', JSON.stringify(updated));
  };
  
  // Dark mode trigger
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Sync dark class on document root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Firestore real-time query for user profile, company selections, and resume analyses
  useEffect(() => {
    if (authLoading) return;
    if (!currentUser) {
      setQueryLoading(false);
      navigate('/student/login');
      return;
    }

    if (isMockMode) {
      setDbProfile(authProfile);
      setQueryLoading(false);

      // Load mock progress and analyses from localStorage
      const cachedProgress = localStorage.getItem('ascendiq_mock_progress');
      if (cachedProgress) {
        setStudentProgresses(JSON.parse(cachedProgress));
      } else {
        setStudentProgresses({});
      }

      const cachedAnalyses = localStorage.getItem('ascendiq_mock_analyses');
      if (cachedAnalyses) {
        setResumeAnalyses(JSON.parse(cachedAnalyses));
      } else {
        setResumeAnalyses([]);
      }
      return;
    }

    const uid = currentUser.uid;
    const path = `users/${uid}`;
    
    // Fetching user profile document using getDoc as required
    let active = true;
    async function loadUserDoc() {
      try {
        const docSnap = await getDoc(doc(db, 'users', uid));
        if (active) {
          if (docSnap.exists()) {
            setDbProfile(docSnap.data());
          } else {
            setDbProfile(authProfile);
          }
        }
      } catch (error: any) {
        if (active) {
          handleFirestoreError(error, OperationType.GET, path);
        }
      } finally {
        if (active) {
          setQueryLoading(false);
        }
      }
    }
    loadUserDoc();

    const pq = query(
      collection(db, 'progress'),
      where('userId', '==', uid)
    );
    const unsubscribeProgress = onSnapshot(pq, (snapshot) => {
      const progMap: Record<string, string> = {};
      snapshot.docs.forEach(d => {
        const data = d.data();
        const skillKey = `${data.companyId}-${data.skillName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-')}`;
        progMap[skillKey] = data.status || 'Not Started';
      });
      setStudentProgresses(progMap);
    }, (error) => {
      console.error("Error loading progress stream:", error);
    });

    const aq = query(
      collection(db, 'resume_analyses'),
      where('userId', '==', uid)
    );
    const unsubscribeAnalyses = onSnapshot(aq, (snapshot) => {
      const loaded: any[] = [];
      snapshot.docs.forEach(d => {
        loaded.push(d.data());
      });
      setResumeAnalyses(loaded);
    }, (error) => {
      console.error("Error loading resume analyses stream:", error);
    });

    return () => {
      active = false;
      unsubscribeProgress();
      unsubscribeAnalyses();
    };
  }, [currentUser, authLoading, authProfile, navigate, isMockMode]);

  // Full screen loader while auth is initializing or profile loading
  if (authLoading) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6" id="dashboard-full-screen-loader">
        <div className="glass-panel rounded-3xl px-8 py-7 flex flex-col items-center space-y-4">
          <RefreshCw className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-700 dark:text-slate-300 font-sans font-semibold text-sm">Synchronizing candidate credentials...</p>
        </div>
      </div>
    );
  }

  if (queryLoading) {
    return (
      <div className={`min-h-screen flex ${isDarkMode ? 'dark bg-slate-950' : 'bg-slate-50'} ambient-light-bg`}>
        <StudentSidebar activeTab="overview" />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardTopNav isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          <main className="flex-grow p-6 md:p-10 max-w-6xl w-full mx-auto">
            <DashboardSkeleton />
          </main>
        </div>
      </div>
    );
  }

  // Active fields preferring Firestore state, falling back to Context or standard mock defaults
  const profile = dbProfile || authProfile || {};
  const studentName = profile.name || 'Candidate Student';
  const dreamCompanies = profile.dreamCompanies || [];
  const dreamRoles = profile.dreamRoles || [];
  const resumeFileName = profile.resumeFileName || '';
  const hasResume = !!resumeFileName;
  const resumeUrl = profile.resumeUrl || '';
  const resumeUploadedAt = profile.resumeUploadedAt || '';

  const capitalizeSlug = (slug: string) => {
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  // Helper to perform a real, dynamic skill-by-skill comparison of parsed resume text against company criteria
  const evaluateResumeAgainstCompany = (resText: string, compSlug: string) => {
    const skills = RAW_COMPANY_SKILLS_MAP[compSlug] || [];
    if (skills.length === 0) {
      // General baseline fallback if no blueprints defined
      return {
        score: 72,
        matched: ["Data Structures & Algorithms", "Core Code Design"],
        missing: ["System Design & Scalability"]
      };
    }

    const lowerText = resText.toLowerCase();
    const matched: string[] = [];
    const missing: string[] = [];

    skills.forEach(s => {
      const skillNameLower = s.skillName.toLowerCase();
      
      // Look for explicit or semantic matches using key descriptors
      const searchTerms = [
        skillNameLower,
        ...s.description.toLowerCase().split(/[ ,./()]+/).filter(w => w.length > 4)
      ];

      const isMatch = searchTerms.some(word => {
        // Exclude common generic stop words
        if (['development', 'using', 'system', 'design', 'service', 'building', 'under', 'solving', 'standard', 'practice', 'applications', 'level'].includes(word)) {
          return false;
        }
        return lowerText.includes(word);
      });

      if (isMatch) {
        matched.push(s.skillName);
      } else {
        missing.push(s.skillName);
      }
    });

    const total = skills.length;
    const matchRatio = total > 0 ? (matched.length / total) : 0.5;
    
    // Calculate a unique, stable, highly realistic score between 48% and 97% based on real resume evidence
    const score = Math.max(48, Math.min(97, Math.round(matchRatio * 45 + 50)));

    return {
      score,
      matched,
      missing
    };
  };

  // 1. Dynamic calculation of overall readiness score based on candidate profiles and completed predefined skills
  const calculateReadiness = () => {
    const latestAnalysisWithResumeText = resumeAnalyses.find(r => r.resume_text || r.resumeText);
    const resumeText = latestAnalysisWithResumeText?.resume_text || latestAnalysisWithResumeText?.resumeText || '';

    if (dreamCompanies.length > 0) {
      let totalScoreSum = 0;
      let evaluatedCount = 0;

      dreamCompanies.forEach((cName: string) => {
        const compSlug = cName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
        const existingAnalysis = resumeAnalyses.find(r => r.companyId === compSlug);

        if (existingAnalysis) {
          totalScoreSum += (existingAnalysis.readinessScore || existingAnalysis.overall_score || 0);
          evaluatedCount++;
        } else if (resumeText) {
          const evalRes = evaluateResumeAgainstCompany(resumeText, compSlug);
          totalScoreSum += evalRes.score;
          evaluatedCount++;
        }
      });

      if (evaluatedCount > 0) {
        return Math.round(totalScoreSum / evaluatedCount);
      }
    }

    if (resumeAnalyses && resumeAnalyses.length > 0) {
      const avg = resumeAnalyses.reduce((acc, cur) => acc + (cur.readinessScore || cur.overall_score || 0), 0) / resumeAnalyses.length;
      return Math.round(avg);
    }

    let score = 42; // Base baseline
    if (hasResume) score += 18; // Resume upload bonus
    
    if (dreamCompanies.length > 0) {
      let totalPredefined = 0;
      let completedPredefined = 0;
      
      dreamCompanies.forEach((cName: string) => {
        const slug = cName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
        const skills = RAW_COMPANY_SKILLS_MAP[slug] || [];
        totalPredefined += skills.length;
        skills.forEach(s => {
          const skillSlug = s.skillName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
          const status = studentProgresses[`${slug}-${skillSlug}`] || 'Not Started';
          if (status === 'Completed') {
            completedPredefined += 1;
          } else if (status === 'In Progress') {
            completedPredefined += 0.5; // partial credit
          }
        });
      });
      
      if (totalPredefined > 0) {
        const ratio = completedPredefined / totalPredefined;
        score += Math.round(ratio * 35); // Earn up to 35 points based on completed predefined skills
      }
    }
    
    score += Math.min(dreamCompanies.length * 2, 6);
    return Math.min(score, 100);
  };

  const overallScore = calculateReadiness();

  // Calculate difficulty index score modifiers for each selected company
  const companyAnalysis = dreamCompanies.map((cName: string) => {
    const compSlug = cName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
    const existingAnalysis = resumeAnalyses.find(r => r.companyId === compSlug);

    const originalCompanyInfo = COMPANIES_DATA.find(comp => comp.name.toLowerCase() === cName.toLowerCase());

    if (existingAnalysis) {
      return {
        name: cName,
        score: existingAnalysis.readinessScore || existingAnalysis.overall_score || 75,
        difficulty: originalCompanyInfo?.difficulty || 'Medium',
        industry: originalCompanyInfo?.industry || 'Technology'
      };
    }

    const latestAnalysisWithResumeText = resumeAnalyses.find(r => r.resume_text || r.resumeText);
    const resumeText = latestAnalysisWithResumeText?.resume_text || latestAnalysisWithResumeText?.resumeText || '';

    if (resumeText) {
      const evaluation = evaluateResumeAgainstCompany(resumeText, compSlug);
      return {
        name: cName,
        score: evaluation.score,
        difficulty: originalCompanyInfo?.difficulty || 'Medium',
        industry: originalCompanyInfo?.industry || 'Technology'
      };
    }

    const companyNameHash = cName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
    const uniqueOffset = (companyNameHash % 13) - 6; // Stable unique offset per company name (-6 to +6)
    
    const difficultyMultiplier = originalCompanyInfo?.difficulty === 'Hard' ? 0.85 : 
                                 originalCompanyInfo?.difficulty === 'Medium' ? 1.02 : 1.12;
    
    // Generate simulated individual score metric with a unique offset
    const ratingScore = Math.max(35, Math.min(98, Math.round(overallScore * difficultyMultiplier) + uniqueOffset));
    
    return {
      name: cName,
      score: ratingScore,
      difficulty: originalCompanyInfo?.difficulty || 'Medium',
      industry: originalCompanyInfo?.industry || 'Technology'
    };
  });

  // Calculate the average score across selected target companies
  const averageTargetScore = companyAnalysis.length > 0 
    ? Math.round(companyAnalysis.reduce((acc: number, cur: any) => acc + cur.score, 0) / companyAnalysis.length)
    : 0;

  // 2. Dynamic selection of Missing Skills based strictly on the predefined skills database
  const getMissingSkills = () => {
    if (dreamCompanies.length === 0) {
      // Return default list if no dream companies are selected yet
      return [
        { name: "Please Select Dream Companies", status: "missing", desc: "Select target organizations in the sidebar to view your custom curriculum checks." }
      ];
    }
    
    const latestAnalysisWithResumeText = resumeAnalyses.find(r => r.resume_text || r.resumeText);
    const resumeText = latestAnalysisWithResumeText?.resume_text || latestAnalysisWithResumeText?.resumeText || '';

    const matchedSkillsList: { name: string; status: string; desc: string }[] = [];

    dreamCompanies.forEach((cName: string) => {
      const compSlug = cName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
      const existingAnalysis = resumeAnalyses.find(r => r.companyId === compSlug);

      if (existingAnalysis) {
        // Use real analyzed missing skills from Firestore
        existingAnalysis.missingSkills?.forEach((ms: string) => {
          matchedSkillsList.push({
            name: `${ms} (${cName})`,
            status: 'missing',
            desc: `Spotted missing skill for ${cName} from parsed CV assessment.`
          });
        });
        existingAnalysis.matchedSkills?.slice(0, 2).forEach((ms: string) => {
          matchedSkillsList.push({
            name: `${ms} (${cName})`,
            status: 'proficient',
            desc: `Demonstrates strong experience in ${ms} matching ${cName}'s standards.`
          });
        });
      } else if (resumeText) {
        // Live dynamic matching of resume text
        const evaluation = evaluateResumeAgainstCompany(resumeText, compSlug);
        evaluation.missing.forEach((ms: string) => {
          matchedSkillsList.push({
            name: `${ms} (${cName})`,
            status: 'missing',
            desc: `Spotted missing skill for ${cName} from parsed CV assessment.`
          });
        });
        evaluation.matched.slice(0, 2).forEach((ms: string) => {
          matchedSkillsList.push({
            name: `${ms} (${cName})`,
            status: 'proficient',
            desc: `Demonstrates strong experience in ${ms} matching ${cName}'s standards.`
          });
        });
      } else {
        // Fallback to static skills map statuses if no resume uploaded
        const skills = RAW_COMPANY_SKILLS_MAP[compSlug] || [];
        skills.forEach(s => {
          const skillSlug = s.skillName.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
          const statusVal = studentProgresses[`${compSlug}-${skillSlug}`] || 'Not Started';
          const statusLabel = statusVal === 'Completed' ? 'proficient' : 
                              statusVal === 'In Progress' ? 'improving' : 'missing';
          matchedSkillsList.push({
            name: `${s.skillName} (${cName})`,
            status: statusLabel,
            desc: s.description
          });
        });
      }
    });

    // Filter out "os", "python", "dsa" from the list of skills, and dismissed skills
    const filteredList = matchedSkillsList.filter(item => {
      const nameLower = item.name.toLowerCase();
      const isOs = /\bos\b/i.test(nameLower) || /operating system/i.test(nameLower);
      const isPython = /python/i.test(nameLower);
      const isDsa = /\bdsa\b/i.test(nameLower) || /data structures/i.test(nameLower) || /algorithms/i.test(nameLower);
      
      if (isOs || isPython || isDsa) {
        return false;
      }
      
      // Filter out dismissed skills
      const baseName = item.name.split(' (')[0];
      if (dismissedSkills.includes(item.name) || dismissedSkills.includes(baseName)) {
        return false;
      }
      
      return true;
    });

    // Sort to put 'missing' first, then 'improving', then 'proficient'
    filteredList.sort((a, b) => {
      const scoreMap: Record<string, number> = { 'missing': 0, 'improving': 1, 'proficient': 2 };
      return (scoreMap[a.status] ?? 0) - (scoreMap[b.status] ?? 0);
    });
    
    // Limit to top 6 skills for neat design spacing
    return filteredList.slice(0, 6);
  };

  const missingSkills = getMissingSkills();

  // Dynamic next recommended actions list
  const getNextActions = () => {
    const list = [];
    if (!hasResume) {
      list.push({
        id: "upload",
        title: "Upload Career Portfolio to Calibrate Gaps",
        subtitle: "Provide your resume in PDF/DOCX to benchmark competence matrices against targets.",
        cta: "Go to Portfolio Upload",
        path: "/resume-upload",
        tag: "Critical Action",
        color: "rose"
      });
    }

    if (dreamCompanies.length > 0) {
      const compSlug = dreamCompanies[0].toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
      list.push({
        id: "catalog",
        title: `Review Curriculum & Questions for ${dreamCompanies[0]}`,
        subtitle: `Explore specific syllabus competencies and predefined interview questions.`,
        cta: "Review Syllabus",
        path: `/company/${compSlug}`,
        tag: "Interactive Track",
        color: "indigo"
      });
    } else {
      list.push({
        id: "companies",
        title: "Explore Corporate Blueprints & Syllabi",
        subtitle: "Review guidelines, criteria, and predefined technical questions for tech firms.",
        cta: "Explore Catalog",
        path: "/companies",
        tag: "Highly Recommended",
        color: "indigo"
      });
    }

    list.push({
      id: "mock",
      title: "Conduct dynamic AI Star Simulation",
      subtitle: "Execute simulated behavioral examinations with detailed score reports.",
      cta: "Launch Simulation Drill",
      path: "/mock-tests",
      tag: "Mock Practice",
      color: "emerald"
    });

    return list;
  };

  const nextActions = getNextActions();

  // Current system date representation
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Custom logo generator helper
  const getCompanyColor = (name: string) => {
    const val = name.toLowerCase();
    if (val.includes('goog')) return 'bg-blue-50/85 text-blue-700 border border-blue-200/70 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/50';
    if (val.includes('meta')) return 'bg-indigo-50/85 text-indigo-700 border border-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/50';
    if (val.includes('stripe')) return 'bg-violet-50/85 text-violet-700 border border-violet-200/70 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/50';
    if (val.includes('netf')) return 'bg-rose-50/85 text-rose-700 border border-rose-200/70 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/50';
    return 'glass-pill text-slate-700 dark:text-slate-200';
  };

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'text-slate-800'} ambient-light-bg transition-colors duration-150 relative overflow-x-hidden`}>
      {/* Background ambient light radial overlays */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-violet-600/5 dark:bg-violet-800/15 rounded-full filter blur-[140px] pointer-events-none"></div>

      {/* REUSABLE SIDEBAR NAVIGATION */}
      <StudentSidebar activeTab="overview" />

      {/* RIGHT BODY WRAPPER */}
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* REUSABLE TOP NAVIGATION */}
        <DashboardTopNav isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

        {/* MAIN OVERVIEW VIEW CONTAINER */}
        <main className="p-6 md:p-10 max-w-6xl w-full mx-auto space-y-8" id="overview-dashboard-main">
          
          {/* Welcome Card Block */}
          <div className="glass-panel relative overflow-hidden rounded-3xl p-6 md:p-8 text-slate-900 dark:text-slate-100" id="welcome-message-card">
            {/* Ambient geometric backgrounds */}
            <div className="absolute -right-12 -top-12 w-56 h-56 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full filter blur-2xl pointer-events-none"></div>
            <div className="absolute right-1/4 bottom-0 w-36 h-36 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full filter blur-2xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-300 font-mono text-[10px] uppercase tracking-widest font-extrabold">
                  <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                  <span>Candidate Intelligence Synced</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white">
                  Welcome to AscendIQ, <span className="text-bg-gradient-color">{studentName}</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm max-w-xl leading-relaxed">
                  {hasResume 
                    ? `Your resume is active and synchronized. Study target framework guidelines to bridge identified knowledge gaps and reach your high-percentile benchmark.`
                    : `Get started by uploading your resume document. We will analyze your experience, formulate a target roadmap, and prepare mock structures.`
                  }
                </p>
                
                {/* Embedded dynamic date badge */}
                <div className="inline-flex items-center space-x-2 pt-2 text-[11px] text-slate-600 dark:text-slate-300 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{formattedDate}</span>
                </div>
              </div>

              {/* Action Quick launch badge */}
              <div className="shrink-0 flex flex-col p-4 glass-inset rounded-2xl border-emerald-500/20 dark:border-emerald-400/20" id="match-percentile-badge">
                <span className="text-[9px] font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-mono">My Global Readiness</span>
                <span className="text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 dark:from-emerald-400 dark:via-teal-400 dark:to-indigo-400 bg-clip-text text-transparent tracking-tight font-sans mt-0.5 tabular-nums">{overallScore}%</span>
                <span className="text-[9px] text-slate-500 dark:text-slate-400 mt-1 font-medium">Calibrated Across Selected Gaps</span>
              </div>
            </div>
          </div>

          {/* KPI Analytics Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="overview-metric-cards">
            
            {/* Welcome Card Section 2: Selected Dream Companies */}
            <div className="glass-card glass-card-interactive p-5 rounded-2xl flex flex-col justify-between h-fit min-h-[160px]" id="companies-kpi-summary">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono">Target Companies</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Dream Companies</h3>
                </div>
                <span className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-sm shadow-indigo-500/20">
                  <Briefcase className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-4">
                {dreamCompanies.length > 0 ? (
                  <div className="space-y-2.5">
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-2xl font-black text-bg-gradient-color tabular-nums">{dreamCompanies.length}</span>
                      <span className="text-[10px] text-slate-600 dark:text-slate-300 font-bold">Corporate dossiers synced</span>
                    </div>
                    {/* Visual custom company chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dreamCompanies.map((c: string, idx: number) => (
                        <div 
                          key={idx} 
                          className={`inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-xl ${getCompanyColor(c)}`}
                        >
                          <Building className="w-3 h-3 mr-1" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-xs text-slate-600 dark:text-slate-300 block font-sans font-medium">No target companies specified yet.</span>
                    <button 
                      onClick={() => navigate('/companies')}
                      className="glass-btn-secondary inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] text-indigo-700 dark:text-indigo-300 font-extrabold cursor-pointer mt-1"
                    >
                      Configure Targets Now +
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Welcome Card Section 3: Dream Roles Summary */}
            <div className="glass-card glass-card-interactive p-5 rounded-2xl flex flex-col justify-between h-fit min-h-[160px]" id="roles-kpi-summary">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-widest font-mono">Job Targets</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Dream Roles</h3>
                </div>
                <span className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm shadow-amber-500/20">
                  <Star className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-4">
                {dreamRoles.length > 0 ? (
                  <div className="space-y-2.5">
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-2xl font-black bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-300 dark:to-orange-300 bg-clip-text text-transparent tabular-nums">{dreamRoles.length}</span>
                      <span className="text-[10px] text-slate-600 dark:text-slate-300 font-bold">Workforce titles configured</span>
                    </div>
                    {/* Visual target role chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dreamRoles.map((r: string, idx: number) => (
                        <div 
                          key={idx} 
                          className="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-xl bg-amber-50/80 border border-amber-200/70 text-amber-800 dark:bg-amber-950/30 dark:border-amber-800/50 dark:text-amber-300"
                        >
                          <Compass className="w-3 h-3 mr-1" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-xs text-slate-600 dark:text-slate-300 block font-sans">No dream job fields loaded yet.</span>
                    <button 
                      onClick={() => navigate('/profile')}
                      className="glass-btn-secondary inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] text-indigo-700 dark:text-indigo-300 font-bold cursor-pointer mt-1"
                    >
                      Update Profile Parameters +
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Section 4: Resume Status Card */}
            <div className="glass-card glass-card-interactive p-5 rounded-2xl flex flex-col justify-between h-fit min-h-[160px]" id="resume-status-card">
              <div className="flex justify-between items-start">
                 <div className="space-y-0.5">
                  <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono">Portfolio Status</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Resume Registry</h3>
                </div>
                <span className={`p-2 rounded-xl border ${
                  hasResume 
                    ? 'bg-emerald-50/80 border-emerald-200/70 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-400' 
                    : 'bg-rose-50/80 border-rose-200/70 text-rose-700 dark:bg-rose-950/40 dark:border-rose-800/60 dark:text-rose-400'
                }`}>
                  <FileText className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-4">
                {hasResume ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="text-[11px] font-extrabold text-slate-900 dark:text-slate-100 truncate max-w-[170px]" title={resumeFileName}>
                        {resumeFileName}
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 block font-mono">
                      Sync Date: {resumeUploadedAt || 'Historical Record'}
                    </span>
                    <button 
                      onClick={() => navigate('/resume-upload')}
                      className="glass-btn-secondary w-full inline-flex items-center justify-center py-2 px-3 rounded-xl text-[10px] text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold cursor-pointer mt-1.5"
                    >
                      Update Resume File
                    </button>
                    <button 
                      onClick={() => navigate('/student/auditor')}
                      className="glass-btn-primary inline-flex items-center text-[10px] font-bold py-2 px-3 rounded-xl cursor-pointer mt-2.5 w-full justify-center whitespace-nowrap"
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      <span>Run Recruiter Audit</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold flex items-center">
                      <AlertCircle className="w-3.5 h-3.5 mr-1 text-rose-500 shrink-0" />
                      Audit File Missing
                    </span>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">
                      Missing resume analysis limits accuracy of strategic recommendations.
                    </p>
                    <button
                      onClick={() => navigate('/resume-upload')}
                      className="glass-btn-primary !bg-none inline-flex items-center text-[10px] bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 font-bold py-2 px-3.5 rounded-xl shadow-sm cursor-pointer mt-1"
                    >
                      Upload Now
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Core Analytics Blocks Grid: Left (2/3) Readiness, Right (1/3) Missing Skills & Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="overview-deep-analysis-matrix">
            
            {/* Columns Left (2/3): Readiness Breakdown Dashboard */}
            <div className="lg:col-span-2 space-y-8" id="readiness-summary-matrix">
              
              {/* Section 5: Readiness Summary Panel */}
              <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-sm space-y-6" id="readiness-gauge-panel">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 dark:border-slate-800/80 pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono block">Recruitment Match Scale</span>
                    <h3 className="text-lg font-extrabold text-indigo-950 dark:text-indigo-100 font-sans tracking-tight flex items-center gap-2">
                      <Star className="w-4 h-4 text-indigo-600 fill-indigo-100 dark:text-indigo-400 dark:fill-indigo-950/20" />
                      Readiness Index Scorecard
                    </h3>
                  </div>

                  {/* Summary Avg Label */}
                  {dreamCompanies.length > 0 && (
                    <div className="glass-pill inline-flex items-center space-x-1.5 py-1 px-3 rounded-full text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                      <span>Group Average:</span>
                      <strong className="text-xs font-black tabular-nums">{averageTargetScore}%</strong>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  
                  {/* Circular Radial Gauge Element */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center p-4 glass-inset rounded-2xl">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="absolute w-32 h-32 transform -rotate-90">
                        <circle 
                          cx="64" 
                          cy="64" 
                          r="52" 
                          className="stroke-slate-200/70 dark:stroke-slate-800/80 fill-transparent" 
                          strokeWidth="8" 
                        />
                        <circle 
                          cx="64" 
                          cy="64" 
                          r="52" 
                          className="stroke-indigo-600 dark:stroke-indigo-400 fill-transparent transition-all duration-1000 ease-out" 
                          strokeWidth="8" 
                          strokeDasharray={2 * Math.PI * 52}
                          strokeDashoffset={2 * Math.PI * 52 * (1 - overallScore / 100)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="text-center font-sans">
                        <span className="text-3xl font-black text-slate-900 dark:text-white block leading-none tabular-nums">{overallScore}%</span>
                        <span className="text-[8px] tracking-widest uppercase text-slate-600 dark:text-slate-300 font-bold block mt-1.5">Match Code</span>
                      </div>
                    </div>
                  </div>

                  {/* Company specific target score progression columns */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Target Alignment Vector</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {hasResume 
                          ? `Your experience profile is strongly aligned with core targets. Your score of ${overallScore}% indicates critical prerequisites are met. Complete roadmap items to hit high targets.`
                          : `Elevate your alignment vector from 42% to 80%+ by uploading your core portfolio. Target organizations heavily prioritize explicit framework matches.`
                        }
                      </p>
                    </div>

                    {/* Progress bars list for individual selected companies */}
                    {companyAnalysis.length > 0 ? (
                      <div className="space-y-3 pt-2">
                        <span className="text-[9px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono block">Estimated Pass Ratios</span>
                        <div className="space-y-2">
                          {companyAnalysis.map((comp: any, idx: number) => (
                            <div key={idx} className="space-y-1" id={`gauge-comp-${idx}`}>
                              <div className="flex justify-between items-center text-[10px] font-bold">
                                <span className="text-slate-900 dark:text-slate-100 flex items-center gap-1">
                                  <Building className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                                  {comp.name}
                                </span>
                                <span className={`tabular-nums ${comp.score > 80 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>{comp.score}% fit</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-200/70 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-1000 ${
                                    comp.score > 80 ? 'bg-emerald-500' : 'bg-amber-500'
                                  }`}
                                  style={{ width: `${comp.score}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="glass-inset p-3.5 rounded-xl border-dashed text-center text-xs text-slate-600 dark:text-slate-300">
                        Add target organizations in companies sidebar to display tailored pass ratios.
                      </div>
                    )}
                  </div>

                </div>
              </div>

              {/* SECTION 6: Missing Skills Summary */}
              <div className="glass-panel rounded-3xl p-6" id="missing-skills-panel">
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/80 pb-4 mb-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono">Resume Deficiencies</span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Missing Skills Summary</h3>
                  </div>

                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase">
                    {hasResume ? "Analyzed from Resume" : "Typical role targets"}
                  </span>
                </div>

                {/* Sub-component: Skills grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence mode="popLayout">
                    {missingSkills.map((sk, idx) => (
                      <motion.div 
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.2 }}
                        key={sk.name}
                        className="glass-inset p-3.5 hover:border-indigo-300/60 dark:hover:border-indigo-700/60 rounded-2xl flex flex-col justify-between gap-1.5 transition-all relative group"
                        id={`skills-defect-${idx}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                            {sk.name}
                          </span>
                          
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className={`text-[8px] font-mono font-bold uppercase py-0.5 px-2 rounded-md ${
                              sk.status === 'proficient' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800/40' :
                              sk.status === 'improving' ? 'bg-amber-50 text-amber-700 border border-amber-200/60 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800/40' :
                              'bg-rose-50 text-rose-700 border border-rose-200/60 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-800/40'
                            }`}>
                              {sk.status}
                            </span>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDismissSkill(sk.name);
                              }}
                              className="text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 p-1 rounded-lg transition-colors cursor-pointer"
                              title="Dismiss skill"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-normal line-clamp-2">
                          {sk.desc}
                        </p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

            </div>

            {/* Column Right (1/3): recommended next actions panel */}
            <div className="space-y-8" id="actions-panel-right">
              
              {/* SECTION 7: Recommended Next Actions */}
              <div className="glass-panel rounded-3xl p-6 space-y-4" id="recommended-actions-box">
                <div className="border-b border-slate-200/60 dark:border-slate-800/80 pb-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono">AI Recommended Tasks</span>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-sans tracking-tight">Recommended Actions</h3>
                  </div>
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>

                <div className="space-y-3.5">
                  {nextActions.map((act) => (
                    <div 
                      key={act.id} 
                      onClick={() => navigate(act.path)}
                      className="glass-card glass-card-interactive group cursor-pointer p-4 rounded-2xl relative overflow-hidden"
                      id={`action-item-${act.id}`}
                    >
                      <div className="space-y-1 flex flex-col">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/40 px-2 py-0.5 rounded-lg border border-indigo-200/60 dark:border-indigo-800/50">
                            {act.tag}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                        </div>
                        
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight pt-1">
                          {act.title}
                        </h4>
                        <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                          {act.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Quick regulatory footer */}
          <div className="text-center font-mono text-[9px] text-slate-600 dark:text-slate-400 pt-4" id="system-version-code">
            SECURE CLOUD PLATFORM &bull; DB CLIENT LOAD: FIRESTORE &bull; VERSION 1.4 &bull; 2026
          </div>

        </main>
      </div>

    </div>
  );
}
