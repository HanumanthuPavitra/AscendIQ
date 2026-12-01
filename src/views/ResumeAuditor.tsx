import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from '../components/StudentSidebar';
import DashboardTopNav from '../components/DashboardTopNav';
import { 
  FileText, Sparkles, CheckCircle2, AlertCircle, RefreshCw, 
  ArrowRight, Award, Zap, Code, HelpCircle, ArrowUpRight, 
  Layers, CheckSquare, Target, ChevronDown, ChevronUp, BookOpen, AlertTriangle, Star
} from 'lucide-react';
import useTitle from '../hooks/useTitle';

interface ScoreDetail {
  score: number;
  reason: string;
  evidence: string[];
}

interface RecommendationItem {
  recommendation: string;
  expected_impact: string;
}

interface MissingSkillItem {
  skillName: string;
  whyValued: string;
  interviewUsage: string;
  priority: string;
  learningTime: string;
  recommendedProject: string;
}

interface UnrelatedTechItem {
  techName: string;
  explanation: string;
  addsValue: boolean;
}

interface SkillEvidenceItem {
  skill: string;
  category: string;
  evidenceLevel: 'Demonstrated in Work/Internship' | 'Demonstrated in Project' | 'Mentioned Only';
  evidenceSource: string;
}

interface ProjectEvaluationItem {
  projectName: string;
  technologiesUsed: string[];
  problemSolved: string;
  technicalRelevance: 'High' | 'Medium' | 'Low';
  implementationComplexity: 'High' | 'Medium' | 'Low';
  practicalApplication: string;
  roleRelevance: string;
  individualContribution: string;
  improvementSuggestion: string;
}

interface CategorizedMissingSkill {
  skillName: string;
  whyItMatters: string;
  resumeStatus: string;
  practicalStep: string;
}

interface AuditData {
  validation?: {
    valid: boolean;
    classification: string;
    ocrUsed?: boolean;
  };
  requirementSource?: 'company_database' | 'general_role_expectations';
  requirementSourceNote?: string;
  atsDisclaimer?: string;
  readinessMethodology?: string;
  nonGuaranteeNotice?: string;
  skillsWithEvidence?: SkillEvidenceItem[];
  categorizedMissingSkills?: {
    essentialSkills: CategorizedMissingSkill[];
    importantSupportingSkills: CategorizedMissingSkill[];
    additionalAdvantageSkills: CategorizedMissingSkill[];
  };
  projectEvaluations?: ProjectEvaluationItem[];
  personalizedRoadmap?: {
    immediateImprovements: string[];
    technicalImprovements: string[];
    interviewPreparation: string[];
  };
  candidate_details: {
    candidateName: string;
    education: string;
    experienceLevel: string;
    technicalSkills: string[];
    programmingLanguages: string[];
    frameworksAndTools: string[];
    projects: string[];
    certifications: string;
    internships: string;
    achievements: string;
  };
  scores: {
    skills_match: ScoreDetail;
    project_relevance: ScoreDetail;
    experience: ScoreDetail;
    resume_completeness: ScoreDetail;
    ats_compatibility: ScoreDetail;
    overall_employability: ScoreDetail;
    ats_resume_score?: ScoreDetail;
    company_readiness_score?: ScoreDetail;
    technical_skills_match_percent?: ScoreDetail;
    project_relevance_score?: ScoreDetail;
    resume_quality_score?: ScoreDetail;
    coding_readiness_score?: ScoreDetail;
    interview_readiness_score?: ScoreDetail;
    overall_hiring_confidence?: ScoreDetail;
  };
  overview?: {
    company_alignment: string;
    strongest_areas: string;
    weakest_technical_areas: string;
    missing_core_skills: string;
    project_missing_skills: string;
    unsupported_skills: string;
    next_priorities: string;
    suitability_tier: string;
    readiness_estimation: string;
    full_narrative: string;
  };
  skill_gaps: string[];
  strengths: string[];
  recommendations: {
    high_priority: RecommendationItem[];
    medium_priority: RecommendationItem[];
    low_priority: RecommendationItem[];
  };
  missing_skills_detailed?: MissingSkillItem[];
  unrelated_technologies?: UnrelatedTechItem[];
  interview_preparation: {
    topics: string[];
    coding_questions: string[];
    company_tips: string[];
    readiness_percentage: number;
  };
}

export default function ResumeAuditor() {
  const navigate = useNavigate();
  const { userProfile, currentUser, isMockMode } = useAuth();
  useTitle('AI Resume Auditor Pro');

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
    }
  }, [isDarkMode]);

  // Target inputs
  const [roleInput, setRoleInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [resumeTextInput, setResumeTextInput] = useState('');

  // UI state managers
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditStatusMsg, setAuditStatusMsg] = useState('');
  const [activeReport, setActiveReport] = useState<AuditData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Score Accordion management
  const [expandedScores, setExpandedScores] = useState<Record<string, boolean>>({
    skills_match: false,
    project_relevance: false,
    experience: false,
    resume_completeness: false,
    ats_compatibility: false,
    overall_employability: false,
    ats_resume_score: false,
    company_readiness_score: false,
    technical_skills_match_percent: false,
    project_relevance_score: false,
    resume_quality_score: false,
    coding_readiness_score: false,
    interview_readiness_score: false,
    overall_hiring_confidence: false
  });

  // Load defaults from userProfile context
  useEffect(() => {
    if (userProfile) {
      setRoleInput(userProfile.dreamRoles?.[0] || 'Software Engineer');
      setCompanyInput(userProfile.dreamCompanies?.[0] || 'Google');
    }
  }, [userProfile]);

  const toggleScoreExpand = (key: string) => {
    setExpandedScores(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Pre-load current uploaded resume text cleanly from server without fake hardcoded fallbacks
  const handleLoadFromProfile = async () => {
    const uid = currentUser?.uid || userProfile?.uid;
    if (!uid) {
      setErrorMessage('Please sign in and upload a valid PDF or DOCX resume in your Profile first.');
      return;
    }

    try {
      setErrorMessage(null);
      setAuditLoading(true);
      setAuditStatusMsg('Fetching and validating your uploaded resume...');

      const response = await fetch('/api/run-full-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: uid,
          profile: {
            resumeUrl: userProfile?.resumeUrl || '',
            resumeFileName: userProfile?.resumeFileName || '',
            dreamCompanies: [companyInput || userProfile?.dreamCompanies?.[0] || 'Google'],
            dreamRoles: [roleInput || userProfile?.dreamRoles?.[0] || 'Software Engineer']
          }
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error || 'No valid uploaded resume found on your profile. Please upload a PDF or DOCX resume or paste your resume text below.'
        );
      }

      const rawText = data.results?.[0]?.resume_text;
      if (typeof rawText === 'string' && rawText.trim().length > 0) {
        setResumeTextInput(rawText.trim());
      } else if (data.results?.[0]?.extractedSkills) {
        const skillsObj = data.extractedSkills || data.results[0].extractedSkills;
        const textStr = `Candidate: ${userProfile?.name || 'Candidate'}
Role Target: ${roleInput}
Company Focus: ${companyInput}

EDUCATION:
${skillsObj.education?.join('\n') || 'Not listed'}

EXPERIENCE:
${skillsObj.experience?.join('\n') || 'None listed'}

SKILLS:
${[
  ...(skillsObj.programmingLanguages || []),
  ...(skillsObj.frameworks || []),
  ...(skillsObj.databases || []),
  ...(skillsObj.tools || []),
  ...(skillsObj.technicalSkills || [])
].join(', ') || 'Not listed'}

PROJECTS:
${skillsObj.projects?.join('\n') || 'Not listed'}

CERTIFICATIONS:
${skillsObj.certifications?.join('\n') || 'None listed'}`;
        setResumeTextInput(textStr);
      } else {
        throw new Error('Could not extract readable resume content from your uploaded file.');
      }
    } catch (err: any) {
      console.warn('Load from profile error:', err);
      setErrorMessage(
        err?.message || 'Could not load a valid resume from your profile. Please paste your resume text or upload a valid PDF/DOCX in Profile.'
      );
    } finally {
      setAuditLoading(false);
    }
  };

  const handleRunAuditCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleInput.trim() || !companyInput.trim()) {
      setErrorMessage('Please specify both a Target Role and Target Company.');
      return;
    }
    if (!resumeTextInput.trim()) {
      setErrorMessage('Please paste your resume text above or click "Load current Resume profile" before running an audit.');
      return;
    }

    setAuditLoading(true);
    setErrorMessage(null);
    setActiveReport(null);

    const stages = [
      'Initializing AI Recruitment Scanning Engine...',
      'Comparing resume content with premium benchmark profiles...',
      'Verifying technical keywords, frameworks, and programming languages...',
      'Evaluating project scope and transactional scaling elements...',
      'Calculating ATS scoring matrices and resume completeness markers...',
      'Pinpoint identifying professional skill gaps...',
      'Synthesizing actionable study topics and practice roadmaps...'
    ];

    let currentPhase = 0;
    setAuditStatusMsg(stages[0]);
    const uiInterval = setInterval(() => {
      currentPhase++;
      if (currentPhase < stages.length) {
        setAuditStatusMsg(stages[currentPhase]);
      } else {
        clearInterval(uiInterval);
      }
    }, 1200);

    try {
      const response = await fetch('/api/audit-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: resumeTextInput,
          role: roleInput,
          company: companyInput
        })
      });

      clearInterval(uiInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server rejected audit parameters.');
      }

      const reportData: AuditData = await response.json();
      setActiveReport(reportData);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Audit failed. Check network properties and try again.');
    } finally {
      setAuditLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'text-slate-800'} ambient-light-bg relative overflow-x-hidden`} id="resume-auditor-root">
      {/* Background ambient light radial overlays */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>
      <StudentSidebar activeTab="overview" />
      
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopNav isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        
        <main className="flex-grow p-4 md:p-8 max-w-6xl w-full mx-auto" id="resume-auditor-workspace">
          
          {/* Page Headers Block */}
          <div className="mb-8 space-y-2">
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono">Expert Recruiter AI</span>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
                AI Resume Auditor <span className="text-indigo-600 dark:text-indigo-400">Pro</span>
              </h1>
              <span className="glass-pill border-amber-200/70 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-[10px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Staggering 0-tolerance evaluation logic</span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl">
              An elite-recruiter scanner auditing your exact qualifications. Receive professional score breakdowns, ATS keyword gap diagnostics, and a study plan with zero guess-work.
            </p>
          </div>

          {/* Form and Input Area */}
          <div className="glass-panel rounded-3xl p-6 mb-8">
            <form onSubmit={handleRunAuditCode} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Target Role Input */}
                <div className="space-y-2">
                  <label htmlFor="target-role" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                    Target Role
                  </label>
                  <div className="relative">
                    <Target className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-500 dark:text-slate-400 pointer-events-none" />
                    <input 
                      type="text" 
                      id="target-role"
                      value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      placeholder="e.g. Software Engineer, Backend Architect"
                      className="glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-semibold tracking-wide"
                      required
                    />
                  </div>
                </div>

                {/* Target Company Input */}
                <div className="space-y-2">
                  <label htmlFor="target-company" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                    Target Company
                  </label>
                  <div className="relative">
                    <Zap className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-500 dark:text-slate-400 pointer-events-none" />
                    <input 
                      type="text" 
                      id="target-company"
                      value={companyInput}
                      onChange={(e) => setCompanyInput(e.target.value)}
                      placeholder="e.g. Google, Apple, Microsoft"
                      className="glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-semibold tracking-wide"
                      required
                    />
                  </div>
                </div>

              </div>

              {/* Paste Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="resume-text-area" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                    Resume Text Content
                  </label>
                  <button 
                    type="button" 
                    onClick={handleLoadFromProfile}
                    className="glass-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer"
                    title="Load raw resume variables from Profile"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Load current Resume profile</span>
                  </button>
                </div>
                <textarea 
                  id="resume-text-area"
                  rows={8}
                  value={resumeTextInput}
                  onChange={(e) => setResumeTextInput(e.target.value)}
                  placeholder="Paste your plain-text resume here containing Education, Skills, and Projects to obtain deep evidence-backed matches..."
                  className="glass-input w-full p-4 rounded-2xl text-sm font-mono tracking-wide leading-relaxed"
                />
              </div>

              {/* Error logs */}
              {errorMessage && (
                <div className="p-4 bg-rose-50/90 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 rounded-xl flex items-start gap-2 border border-rose-200 dark:border-rose-800/50 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Action operations */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={auditLoading}
                  className="glass-btn-primary w-full sm:w-auto inline-flex items-center justify-center py-3.5 px-8 font-sans text-xs font-extrabold rounded-2xl cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {auditLoading ? (
                    <>
                      <Loader spinnerClassName="border-white" />
                      <span className="ml-2">Running strict audit...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      <span>Execute Recruiting Audit</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Loading status screen */}
          {auditLoading && (
            <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-4">
              <RefreshCw className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <div className="space-y-1">
                <p className="text-slate-900 dark:text-white font-bold text-sm">{auditStatusMsg}</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">This takes about 5-15 seconds. Please do not close the tab.</p>
              </div>
            </div>
          )}

          {/* Audit Dashboard Outputs */}
          {activeReport && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
              id="audit-dashboard-output"
            >
              
              {/* Validation / Transparency / Methodology Banner */}
              {(activeReport.requirementSourceNote || activeReport.atsDisclaimer || activeReport.nonGuaranteeNotice) && (
                <div className="glass-panel p-5 rounded-3xl space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="glass-pill px-2.5 py-1 rounded-lg font-mono font-bold text-[10px] text-indigo-700 dark:text-indigo-300">
                      {activeReport.requirementSource === 'company_database'
                        ? `Benchmark Source: ${companyInput} Database + ${roleInput} Standards`
                        : `Benchmark Source: General ${roleInput} Role Expectations`}
                    </span>
                    {activeReport.validation?.ocrUsed && (
                      <span className="glass-pill px-2.5 py-1 rounded-lg font-mono font-bold text-[10px] text-amber-700 dark:text-amber-300">
                        OCR Text Extraction Used
                      </span>
                    )}
                  </div>
                  {activeReport.requirementSourceNote && (
                    <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                      {activeReport.requirementSourceNote}
                    </p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {activeReport.atsDisclaimer && (
                      <div className="glass-inset px-3.5 py-2.5 rounded-2xl text-[11px] text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-white block mb-0.5">Estimated ATS Score Notice:</strong>
                        {activeReport.atsDisclaimer}
                      </div>
                    )}
                    {activeReport.nonGuaranteeNotice && (
                      <div className="glass-inset px-3.5 py-2.5 rounded-2xl text-[11px] text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-white block mb-0.5">Role Readiness Methodology:</strong>
                        {activeReport.readinessMethodology ? `${activeReport.readinessMethodology} ` : ''}{activeReport.nonGuaranteeNotice}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Grid 1: Exec dial & overview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Circular Employability dialect */}
                <div className="lg:col-span-4 glass-panel p-6 rounded-3xl text-center space-y-4 flex flex-col items-center justify-between h-full">
                  <div className="w-full">
                    <span className="text-[9px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono block mb-1">Estimated Job Readiness</span>
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">Role Readiness Index</h2>
                  </div>

                  <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="absolute w-40 h-40 transform -rotate-90">
                      <circle 
                        cx="80" 
                        cy="80" 
                        r="64" 
                        className="stroke-slate-200/70 dark:stroke-slate-800 fill-transparent" 
                        strokeWidth="10" 
                      />
                      <circle 
                        cx="80" 
                        cy="80" 
                        r="64" 
                        className="stroke-indigo-600 dark:stroke-indigo-400 fill-transparent transition-all duration-1000" 
                        strokeWidth="10" 
                        strokeDasharray={401.92}
                        strokeDashoffset={401.92 - (401.92 * (activeReport.scores?.overall_hiring_confidence?.score ?? activeReport.scores?.overall_employability?.score ?? 0)) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="text-center space-y-0.5">
                      <span className="text-4xl font-black text-slate-900 dark:text-white font-sans tabular-nums">
                        {activeReport.scores?.overall_hiring_confidence?.score ?? activeReport.scores?.overall_employability?.score ?? 0}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs font-bold block">/ 100</span>
                    </div>
                  </div>

                  <div className="w-full glass-inset px-3.5 py-2.5 rounded-2xl flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-600 dark:text-slate-300">Estimated ATS Compatibility</span>
                    <span className="font-black text-indigo-700 dark:text-indigo-300 tabular-nums">
                      {activeReport.scores?.ats_compatibility?.score ?? activeReport.scores?.ats_resume_score?.score ?? 0}%
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 dark:text-slate-300 glass-inset p-3.5 rounded-2xl w-full leading-relaxed">
                    <p className="font-bold text-[11px] mb-1 text-slate-900 dark:text-indigo-300">Evidence-Based Summary:</p>
                    {activeReport.scores?.overall_hiring_confidence?.reason || activeReport.scores?.overall_employability?.reason}
                  </div>
                </div>

                {/* Candidate details card */}
                <div className="lg:col-span-8 glass-panel p-6 rounded-3xl h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono block mb-1">Information Inventory</span>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-4 flex items-center gap-2">
                       Candidate Credentials Extract
                    </h2>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs leading-relaxed">
                      
                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Candidate Name</span>
                        <span className="font-extrabold text-slate-900 dark:text-slate-100">{activeReport.candidate_details.candidateName}</span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Degree / Education</span>
                        <span className="font-extrabold text-slate-900 dark:text-slate-100">{activeReport.candidate_details.education}</span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Experience Tier</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-mono font-bold text-[10px]">
                          {activeReport.candidate_details.experienceLevel}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Certifications</span>
                        <span className={`font-extrabold ${activeReport.candidate_details.certifications === "Not Found in Resume" ? "text-amber-600 dark:text-amber-400 font-medium" : "text-slate-900 dark:text-slate-100"}`}>
                          {activeReport.candidate_details.certifications}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Internships / Work</span>
                        <span className={`font-extrabold ${activeReport.candidate_details.internships === "Not Found in Resume" ? "text-amber-600 dark:text-amber-400 font-medium" : "text-slate-900 dark:text-slate-100"}`}>
                          {activeReport.candidate_details.internships}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-bold block">Key Achievements</span>
                        <span className={`font-extrabold ${activeReport.candidate_details.achievements === "Not Found in Resume" ? "text-amber-600 dark:text-amber-400 font-medium" : "text-slate-900 dark:text-slate-100"}`}>
                          {activeReport.candidate_details.achievements}
                        </span>
                      </div>

                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 space-y-2">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono block">
                      Extracted Skills & Evidence Depth
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeReport.skillsWithEvidence && activeReport.skillsWithEvidence.length > 0 ? (
                        activeReport.skillsWithEvidence.slice(0, 12).map((item, i) => (
                          <span
                            key={i}
                            title={item.evidenceSource}
                            className={`glass-pill px-2.5 py-1 rounded-lg font-mono font-bold text-[10px] flex items-center gap-1.5 ${
                              item.evidenceLevel === 'Demonstrated in Work/Internship'
                                ? 'text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/50'
                                : item.evidenceLevel === 'Demonstrated in Project'
                                ? 'text-indigo-700 dark:text-indigo-300 border-indigo-200/70 dark:border-indigo-800/50'
                                : 'text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/50'
                            }`}
                          >
                            <span>{item.skill}</span>
                            <span className="opacity-75 text-[9px]">
                              • {item.evidenceLevel === 'Demonstrated in Work/Internship' ? 'Work' : item.evidenceLevel === 'Demonstrated in Project' ? 'Project' : 'Mentioned Only'}
                            </span>
                          </span>
                        ))
                      ) : (
                        activeReport.candidate_details.technicalSkills?.slice(0, 8).map((skill, i) => (
                          <span key={i} className="glass-pill px-2 py-1 rounded font-mono font-bold text-[9px] text-slate-800 dark:text-slate-200">
                            {skill}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Project-by-Project Evaluation */}
              {activeReport.projectEvaluations && activeReport.projectEvaluations.length > 0 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200/70 dark:border-slate-800 pb-2">
                    <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">
                      Individual Project Evaluations ({activeReport.projectEvaluations.length})
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeReport.projectEvaluations.map((proj, idx) => (
                      <div key={idx} className="glass-card glass-card-interactive p-6 rounded-3xl space-y-3 text-xs">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200/60 dark:border-slate-800 pb-3">
                          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {proj.projectName}
                          </h4>
                          <div className="flex gap-1.5">
                            <span className="glass-pill px-2 py-0.5 rounded font-mono font-bold text-[9px] text-indigo-700 dark:text-indigo-300">
                              Relevance: {proj.technicalRelevance}
                            </span>
                            <span className="glass-pill px-2 py-0.5 rounded font-mono font-bold text-[9px] text-slate-700 dark:text-slate-300">
                              Complexity: {proj.implementationComplexity}
                            </span>
                          </div>
                        </div>

                        {proj.technologiesUsed && proj.technologiesUsed.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {proj.technologiesUsed.map((tech, tIdx) => (
                              <span key={tIdx} className="glass-inset px-2 py-0.5 rounded-md font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
                          <p><strong className="text-slate-900 dark:text-white">Problem & Application:</strong> {proj.problemSolved} {proj.practicalApplication}</p>
                          <p><strong className="text-slate-900 dark:text-white">Role Alignment:</strong> {proj.roleRelevance}</p>
                          <p><strong className="text-slate-900 dark:text-white">Contribution:</strong> {proj.individualContribution}</p>
                        </div>

                        <div className="glass-inset p-3 rounded-2xl">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-mono block mb-0.5">
                            How to Strengthen This Project
                          </span>
                          <p className="text-slate-700 dark:text-slate-200 font-medium">{proj.improvementSuggestion}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NEW SECTION: AI Recruiter In-depth Overview Narrative Dossier */}
              {activeReport.overview && (
                <div className="glass-panel p-6 rounded-3xl space-y-6">
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3 gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">AI Hiring Board Executive Assessment Dossier</h3>
                    </div>
                    <span className="px-3 py-1 bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200/60 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] font-mono rounded-lg">
                      ROLE SUITABILITY: {activeReport.overview.suitability_tier?.toUpperCase() || "N/A"}
                    </span>
                  </div>

                  {/* Narrative Body */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs leading-relaxed">
                    <div className="lg:col-span-8 space-y-4">
                      
                      <div className="p-4 glass-inset rounded-2xl space-y-2">
                        <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-mono block">Recruiter Executive Summary Narrative</span>
                        <p className="text-slate-700 dark:text-slate-300 font-semibold leading-relaxed whitespace-pre-wrap">
                          {activeReport.overview.full_narrative}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 rounded-2xl">
                          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider font-mono block mb-1">Company Alignment Analysis</span>
                          <p className="text-slate-700 dark:text-slate-300">{activeReport.overview.company_alignment}</p>
                        </div>
                        <div className="p-4 bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 rounded-2xl">
                          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider font-mono block mb-1">Critical Skill Gap Vector</span>
                          <p className="text-slate-700 dark:text-slate-300">{activeReport.overview.weakest_technical_areas}</p>
                        </div>
                      </div>

                    </div>

                    <div className="lg:col-span-4 space-y-4">
                      
                      <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200/60 dark:border-indigo-800/40 rounded-2xl space-y-3">
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-mono block">Resume Mismatch Audits</span>
                        
                        <div className="space-y-2">
                          <p className="font-bold text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-tight">Project-Hidden Core Skills:</p>
                          <p className="text-slate-700 dark:text-slate-300 glass-card p-2.5 rounded-xl font-medium">
                            {activeReport.overview.project_missing_skills}
                          </p>
                        </div>

                        <div className="space-y-2 pt-1">
                          <p className="font-bold text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-tight">Unsupported Skills Listed:</p>
                          <p className="text-slate-700 dark:text-slate-300 glass-card p-2.5 rounded-xl font-medium">
                            {activeReport.overview.unsupported_skills}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 glass-inset rounded-2xl space-y-2">
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider font-mono block">Next Priorities & Estimation</span>
                        <div className="space-y-1 text-slate-600 dark:text-slate-300">
                          <p><strong className="text-slate-900 dark:text-slate-100">Priorities:</strong> {activeReport.overview.next_priorities}</p>
                          <p><strong className="text-slate-900 dark:text-slate-100">Interview Readiness:</strong> {activeReport.overview.readiness_estimation}</p>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* Grid 2: Weighted Recruiter Assessment Metrics */}
              <div className="space-y-4">
                <div className="border-b border-slate-200/70 dark:border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Weighted Recruiter Assessment Metrics</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { key: "ats_resume_score", altKey: "ats_compatibility", label: "ATS Resume Score", color: "fuchsia", desc: "Measures automatic parse readability and keyword density metrics." },
                    { key: "company_readiness_score", altKey: "overall_employability", label: "Company Readiness Score", color: "indigo", desc: "Weighted compatibility score against company hiring parameters." },
                    { key: "technical_skills_match_percent", altKey: "skills_match", label: "Technical Skills Match %", color: "sky", desc: "Percentage of required technologies verified in the resume." },
                    { key: "project_relevance_score", altKey: "project_relevance", label: "Project Relevance Score", color: "emerald", desc: "Measures project scale, structural complexity, and domain relevance." },
                    { key: "resume_quality_score", altKey: "resume_completeness", label: "Resume Quality Score", color: "amber", desc: "Checks completeness of Certs, Internships, and Achievements sections." },
                    { key: "coding_readiness_score", altKey: "experience", label: "Coding Readiness Score", color: "rose", desc: "Evidence of LeetCode practice, optimization, and core code execution." },
                    { key: "interview_readiness_score", altKey: "experience", label: "Interview Readiness Score", color: "teal", desc: "Estimates dynamic success probability in technical interview loop." },
                    { key: "overall_hiring_confidence", altKey: "overall_employability", label: "Overall Hiring Confidence", color: "violet", desc: "AI recruiter aggregate indicator of candidate clearability." }
                  ].map((item) => {
                    // @ts-ignore
                    const meta: ScoreDetail = activeReport.scores[item.key] || activeReport.scores[item.altKey];
                    if (!meta) return null;
                    const isExpanded = expandedScores[item.key];
                    
                    return (
                      <div 
                        key={item.key} 
                        className="glass-card glass-card-interactive p-5 rounded-2xl space-y-4 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight block">{item.label}</span>
                            <span className="inline-block text-lg font-black font-sans text-slate-900 dark:text-white tabular-nums shrink-0">{meta.score}%</span>
                          </div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="space-y-3">
                          {/* Progress line */}
                          <div className="h-1.5 w-full bg-slate-200/70 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-1000" 
                              style={{ width: `${meta.score}%` }} 
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleScoreExpand(item.key)}
                            className="w-full inline-flex items-center justify-between text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:opacity-80 cursor-pointer pt-2 border-t border-slate-200/60 dark:border-slate-800"
                          >
                            <span>{isExpanded ? 'Hide Evidence' : 'Show Evidence Log'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Accordion Detail Views */}
                <AnimatePresence>
                  {Object.entries(expandedScores).map(([k, active]) => {
                    if (!active) return null;
                    
                    // @ts-ignore
                    const meta: ScoreDetail = activeReport.scores[k] || activeReport.scores[k === "ats_resume_score" ? "ats_compatibility" : k === "company_readiness_score" ? "overall_employability" : k === "technical_skills_match_percent" ? "skills_match" : k === "project_relevance_score" ? "project_relevance" : k === "resume_quality_score" ? "resume_completeness" : k === "coding_readiness_score" ? "experience" : k === "interview_readiness_score" ? "experience" : "overall_employability"];
                    if (!meta) return null;
                    const cleanTitle = k.replace(/_/g, ' ').toUpperCase();
                    
                    return (
                      <motion.div
                        key={`expanded-${k}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="glass-panel border-indigo-200/70 dark:border-indigo-800/50 p-5 rounded-2xl space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-widest font-mono">Evidence Log — {cleanTitle}</span>
                          <button 
                            type="button" 
                            onClick={() => toggleScoreExpand(k)}
                            className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer text-[10px] font-mono"
                          >
                            [Collapse]
                          </button>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-relaxed glass-inset px-3.5 py-2.5 rounded-xl">
                          {meta.reason}
                        </p>
                        
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono block">Direct Parse Evidence:</span>
                          <ul className="space-y-1 text-xs">
                            {meta.evidence?.map((ev, i) => (
                              <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span>{ev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* NEW SECTION: Detailed Missing Skills Preparation Course */}
              {activeReport.missing_skills_detailed && activeReport.missing_skills_detailed.length > 0 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200/70 dark:border-slate-800 pb-2">
                    <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Role Skill-Gap Resolution Blueprints</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeReport.missing_skills_detailed.map((skill: MissingSkillItem, index: number) => (
                      <div 
                        key={index} 
                        className="glass-card glass-card-interactive p-6 rounded-3xl space-y-4"
                      >
                        <div className="flex justify-between items-start gap-2 border-b border-slate-200/60 dark:border-slate-800 pb-3">
                          <div>
                            <span className={`px-2 py-0.5 font-mono font-bold text-[9px] uppercase tracking-wide rounded-md mr-1.5 ${skill.priority === "High" ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300" : skill.priority === "Medium" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300" : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"}`}>
                              {skill.priority} Priority
                            </span>
                            <span className="glass-pill px-2 py-0.5 font-mono font-bold text-[9px] uppercase tracking-wide rounded-md">
                              Est: {skill.learningTime}
                            </span>
                            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
                              {skill.skillName}
                            </h4>
                          </div>
                          <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        </div>

                        <div className="space-y-3 text-xs leading-relaxed">
                          <div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono block mb-0.5">Why Company Values This:</span>
                            <p className="text-slate-600 dark:text-slate-300">{skill.whyValued}</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono block mb-0.5">Assessment & Interview Usage:</span>
                            <p className="text-slate-600 dark:text-slate-300">{skill.interviewUsage}</p>
                          </div>
                          <div className="p-3 glass-inset rounded-2xl">
                            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-mono block mb-1">Recommended Skill Mastery Project:</span>
                            <p className="text-slate-800 dark:text-slate-200 font-semibold">{skill.recommendedProject}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NEW SECTION: Unrelated Technologies Audit */}
              {activeReport.unrelated_technologies && activeReport.unrelated_technologies.length > 0 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200/70 dark:border-slate-800 pb-2">
                    <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Unrelated/Mismatched Technologies Audit</h3>
                  </div>

                  <div className="glass-panel border-amber-200/60 dark:border-amber-800/40 p-6 rounded-3xl space-y-4">
                    <div className="flex gap-2 items-center">
                      <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <p className="text-xs font-bold text-slate-900 dark:text-white">These technologies in your resume appear irrelevant or outdated for {companyInput} expectations:</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      {activeReport.unrelated_technologies.map((tech: UnrelatedTechItem, index: number) => (
                        <div key={index} className="p-4 glass-inset rounded-2xl flex flex-col justify-between gap-3">
                          <div>
                            <div className="flex items-center justify-between mb-2 gap-2">
                              <span className="glass-pill font-mono font-extrabold text-[11px] text-slate-900 dark:text-white px-2 py-0.5 rounded">
                                {tech.techName}
                              </span>
                              <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${tech.addsValue ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"}`}>
                                {tech.addsValue ? "Adds Low Value" : "No Added Value / Distraction"}
                              </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{tech.explanation}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Grid 3: Strengths and gaps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Strengths card */}
                <div className="glass-card p-6 rounded-3xl space-y-4">
                  <span className="text-[9px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono block">Strength Index</span>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Qualifying Strengths Verified</h2>
                  
                  <ul className="space-y-3.5">
                    {activeReport.strengths?.map((strength, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed text-xs text-slate-700 dark:text-slate-300">
                        <div className="w-5 h-5 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center shrink-0 border border-emerald-200/70 dark:border-emerald-800/40">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="font-medium">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gap Matrix Card */}
                <div className="glass-card p-6 rounded-3xl space-y-4">
                  <span className="text-[9px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest font-mono block">Deficiency scan</span>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Critical Role Skill Gaps Identified</h2>
                  
                  <div className="bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/40 px-4 py-3 rounded-2xl text-xs text-rose-800 dark:text-rose-300 leading-relaxed font-semibold">
                    These keywords and technology parameters were not actively detected or proved insufficient in matching {roleInput} standards at {companyInput}.
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {activeReport.skill_gaps?.map((gap, i) => (
                      <span key={i} className="glass-inset px-3.5 py-1.5 text-slate-700 dark:text-slate-200 font-mono font-bold text-[10px] rounded-xl flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        <span>{gap}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bento Grid 4: Prioritized Recommendations */}
              <div className="space-y-4">
                <div className="border-b border-slate-200/70 dark:border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest font-mono">Bento prioritized Recommendations</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* High priority */}
                  <div className="glass-card border-rose-200/60 dark:border-rose-800/40 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2.5 py-1 bg-rose-100/90 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-mono font-bold text-[9px] uppercase tracking-wider rounded-md">
                        High Priority
                      </span>
                      {activeReport.recommendations?.high_priority?.map((rec, i) => (
                        <div key={i} className="space-y-3 mt-4">
                          <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">{rec.recommendation}</p>
                          <div className="glass-inset px-3.5 py-2.5 border-rose-200/60 dark:border-rose-800/40 rounded-2xl text-xs leading-normal">
                            <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 block mb-0.5 uppercase tracking-wider font-mono">Expected impact:</span>
                            <span className="text-slate-600 dark:text-slate-300 font-semibold">{rec.expected_impact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Medium priority */}
                  <div className="glass-card border-amber-200/60 dark:border-amber-800/40 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2.5 py-1 bg-amber-100/90 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-mono font-bold text-[9px] uppercase tracking-wider rounded-md">
                        Medium Priority
                      </span>
                      {activeReport.recommendations?.medium_priority?.map((rec, i) => (
                        <div key={i} className="space-y-3 mt-4">
                          <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">{rec.recommendation}</p>
                          <div className="glass-inset px-3.5 py-2.5 border-amber-200/60 dark:border-amber-800/40 rounded-2xl text-xs leading-normal">
                            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 block mb-0.5 uppercase tracking-wider font-mono">Expected impact:</span>
                            <span className="text-slate-600 dark:text-slate-300 font-semibold">{rec.expected_impact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Low priority */}
                  <div className="glass-card border-blue-200/60 dark:border-blue-800/40 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2.5 py-1 bg-blue-100/90 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-mono font-bold text-[9px] uppercase tracking-wider rounded-md">
                        Low Priority
                      </span>
                      {activeReport.recommendations?.low_priority?.map((rec, i) => (
                        <div key={i} className="space-y-3 mt-4">
                          <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">{rec.recommendation}</p>
                          <div className="glass-inset px-3.5 py-2.5 border-blue-200/60 dark:border-blue-800/40 rounded-2xl text-xs leading-normal">
                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 block mb-0.5 uppercase tracking-wider font-mono">Expected impact:</span>
                            <span className="text-slate-600 dark:text-slate-300 font-semibold">{rec.expected_impact}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Grid 5: Interview Prep Suite */}
              <div className="glass-panel p-6 rounded-3xl space-y-6">
                <div>
                  <span className="text-[9px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono block mb-1">Target Syllabus Study Course</span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Custom Interview Study Dashboard</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
                  
                  {/* Topics to Study */}
                  <div className="p-5 glass-inset rounded-2xl space-y-3">
                    <h4 className="font-bold text-[13px] text-slate-900 dark:text-white flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Technical Topics to Study</span>
                    </h4>
                    <ul className="space-y-2 pt-1 font-semibold text-slate-700 dark:text-slate-300">
                      {activeReport.interview_preparation.topics?.map((topic, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-indigo-600 dark:text-indigo-400 font-bold font-mono shrink-0 tabular-nums">0{i+1}.</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Coding problems */}
                  <div className="p-5 glass-inset rounded-2xl space-y-3">
                    <h4 className="font-bold text-[13px] text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Code className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Key Questions to Practice</span>
                    </h4>
                    <ul className="space-y-2 pt-1 font-mono font-bold text-[10px] text-slate-700 dark:text-slate-300">
                      {activeReport.interview_preparation.coding_questions?.map((q, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckSquare className="w-3.5 h-3.5 mt-0.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Company specific tips */}
                  <div className="p-5 glass-inset rounded-2xl space-y-3">
                    <h4 className="font-bold text-[13px] text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Company specific Preparation Tips</span>
                    </h4>
                    <ul className="space-y-2 pt-1 font-semibold text-slate-700 dark:text-slate-300">
                      {activeReport.interview_preparation.company_tips?.map((tip, i) => (
                        <li key={i} className="flex gap-2">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Final CTA mock triggers */}
                <div className="border-t border-slate-200/60 dark:border-slate-800 pt-5 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex gap-2 items-center text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-bold font-mono">READINESS INDEX:</span>
                    <span className="px-2.5 py-1 bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300 font-bold rounded-md font-mono text-[10px] tabular-nums">
                      {activeReport.interview_preparation.readiness_percentage}% COMPRESSED
                    </span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => navigate('/mock-tests')}
                    className="glass-btn-primary inline-flex items-center justify-center py-2.5 px-6 font-sans text-xs font-extrabold rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    <span>Proceed to Active Practice Tests</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

            </motion.div>
          )}

        </main>
      </div>
    </div>
  );
}

// Minimal loader component
function Loader({ spinnerClassName = "border-indigo-600" }: { spinnerClassName?: string }) {
  return (
    <div className={`w-4 h-4 rounded-full border-2 border-t-transparent animate-spin ${spinnerClassName}`} />
  );
}
