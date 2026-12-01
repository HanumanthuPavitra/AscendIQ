import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from '../components/StudentSidebar';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { getFullyFormedSeedCompanySkills } from '../data/seedCompanySkills';
import { CompanySkill } from '../types';
import { getFullyFormedSeedInterviewQuestions, InterviewQuestion } from '../data/seedInterviewQuestions';
import { 
  RefreshCw, AlertCircle, ArrowLeft, Sparkles, Briefcase, Trophy
} from 'lucide-react';
import { 
  CompanyHeader, 
  SkillsCard, 
  InterviewQuestionsCard, 
  SkillsModal, 
  QuestionsModal 
} from '../components/CompanyDetailComponents';

interface Company {
  id: string;
  name: string;
  category: 'Product-Based' | 'Service-Based' | 'Startup' | string;
  description: string;
  logoUrl: string;
  hiringProcess: string;
  eligibilityCriteria: string;
}

export default function CompanyDetail() {
  const { companyId } = useParams<{ companyId: string }>();
  const navigate = useNavigate();
  const { user, userProfile, authLoading, isMockMode } = useAuth();
  
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Core Data Lists
  const [skills, setSkills] = useState<CompanySkill[]>([]);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [questionsLoading, setQuestionsLoading] = useState(true);

  // Modals Toggles
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);

  useEffect(() => {
    async function fetchCompanyAndSkills() {
      if (authLoading || !user || !companyId) return;
      if (isMockMode) {
        setLoading(true);
        setSkillsLoading(true);
        setQuestionsLoading(true);
        const candidates = getFullyFormedSeedCompanies();
        const activeCompany = candidates.find(c => c.id === companyId) || null;
        setCompany(activeCompany);
        if (activeCompany) {
          const fallbackSkills = getFullyFormedSeedCompanySkills([activeCompany]);
          const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
          fallbackSkills.sort((a, b) => {
            const valA = importanceMap[a.importanceLevel] || 0;
            const valB = importanceMap[b.importanceLevel] || 0;
            if (valB !== valA) return valB - valA;
            return a.skillName.localeCompare(b.skillName);
          });
          setSkills(fallbackSkills);
          const fallbackQuestions = getFullyFormedSeedInterviewQuestions([activeCompany]);
          setQuestions(fallbackQuestions);
        }
        setLoading(false);
        setSkillsLoading(false);
        setQuestionsLoading(false);
        return;
      }
      let activeCompany: Company | null = null;
      try {
        setLoading(true);
        setSkillsLoading(true);
        setQuestionsLoading(true);

        const docRef = doc(db, 'companies', companyId);
        const snapshot = await getDoc(docRef);
        
        if (snapshot.exists()) {
          activeCompany = snapshot.data() as Company;
          setCompany(activeCompany);

          // Fetch Skills (No seeding/writes from student)
          const skillsCol = collection(db, 'company_skills');
          const q = query(skillsCol, where('companyId', '==', companyId));
          const skillsSnapshot = await getDocs(q);

          let fetchedSkills: CompanySkill[] = [];
          if (!skillsSnapshot.empty) {
            fetchedSkills = skillsSnapshot.docs.map(d => d.data() as CompanySkill);
          }

          const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
          fetchedSkills.sort((a, b) => {
            const valA = importanceMap[a.importanceLevel] || 0;
            const valB = importanceMap[b.importanceLevel] || 0;
            if (valB !== valA) return valB - valA;
            return a.skillName.localeCompare(b.skillName);
          });
          setSkills(fetchedSkills);

          // Fetch Interview Questions (No seeding/writes from student)
          const qDocRef = doc(db, 'interview_questions', companyId);
          const qDocSnapshot = await getDoc(qDocRef);

          let fetchedQuestions: InterviewQuestion[] = [];
          if (qDocSnapshot.exists()) {
            fetchedQuestions = (qDocSnapshot.data().questions || []) as InterviewQuestion[];
          }
          setQuestions(fetchedQuestions);
        } else {
          // If Firestore is available but empty (e.g. database not seeded yet), fall back to deep pre-seed matching slug
          const candidates = getFullyFormedSeedCompanies();
          const matchCompany = candidates.find(c => c.id === companyId) || null;
          setCompany(matchCompany);
          if (matchCompany) {
            const fallbackSkills = getFullyFormedSeedCompanySkills([matchCompany]);
            const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
            fallbackSkills.sort((a, b) => {
              const valA = importanceMap[a.importanceLevel] || 0;
              const valB = importanceMap[b.importanceLevel] || 0;
              if (valB !== valA) return valB - valA;
              return a.skillName.localeCompare(b.skillName);
            });
            setSkills(fallbackSkills);
            const fallbackQuestions = getFullyFormedSeedInterviewQuestions([matchCompany]);
            setQuestions(fallbackQuestions);
          } else {
            setSkills([]);
            setQuestions([]);
          }
        }
      } catch (err: any) {
        const msg = err?.message || '';
        if (msg.includes('offline') || msg.includes('unavailable') || msg.includes('reach') || msg.includes('failed') || err?.code === 'unavailable') {
          console.warn('Firestore is offline or unreachable, falling back to local pre-seed data for CompanyDetail:', msg);
        } else {
          console.error('Error fetching detail or skills from Firestore:', err);
        }
        
        // Local static fallback matching companyId
        const candidates = getFullyFormedSeedCompanies();
        const activeCompany = candidates.find(c => c.id === companyId) || null;
        setCompany(activeCompany);
        if (activeCompany) {
          const fallbackSkills = getFullyFormedSeedCompanySkills([activeCompany]);
          const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
          fallbackSkills.sort((a, b) => {
            const valA = importanceMap[a.importanceLevel] || 0;
            const valB = importanceMap[b.importanceLevel] || 0;
            if (valB !== valA) return valB - valA;
            return a.skillName.localeCompare(b.skillName);
          });
          setSkills(fallbackSkills);
          const fallbackQuestions = getFullyFormedSeedInterviewQuestions([activeCompany]);
          setQuestions(fallbackQuestions);
        } else {
          setSkills([]);
          setQuestions([]);
        }
      } finally {
        setLoading(false);
        setSkillsLoading(false);
        setQuestionsLoading(false);
      }
    }

    fetchCompanyAndSkills();
  }, [companyId, user, authLoading]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen ambient-light-bg flex" id="loading-state-wrapper">
        <StudentSidebar activeTab="companies" />
        <div className="flex-grow flex flex-col items-center justify-center p-6">
          <div className="glass-panel rounded-2xl p-8 flex flex-col items-center space-y-4">
            <RefreshCw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium font-sans">Securing corporate brand dossiers...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen ambient-light-bg flex" id="corrupted-state-wrapper">
        <StudentSidebar activeTab="companies" />
        <div className="flex-grow p-6 md:p-10 flex flex-col items-center justify-center text-center">
          <div className="glass-panel rounded-2xl p-10 max-w-md w-full flex flex-col items-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <AlertCircle className="w-9 h-9 text-rose-600 dark:text-rose-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Dossier Node Corrupted</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                We couldn't locate a corporate profile associated with identification key "{companyId}".
              </p>
            </div>
            <button
              onClick={() => navigate('/companies')}
              className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Catalog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-200 flex flex-col md:flex-row relative" id="company-detail-page-container">
      {/* Toast Notice Overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 glass-modal text-slate-900 dark:text-white font-sans text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center space-x-2 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar navigation column */}
      <StudentSidebar activeTab="companies" />

      {/* Main Workspace Frame */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl overflow-y-auto" id="company-detail-workspace">
        <div className="space-y-8 max-w-4xl mx-auto">
          
          {/* Company Header (reusable Component 1) */}
          <CompanyHeader 
            name={company.name}
            category={company.category}
            logoUrl={company.logoUrl}
            description={company.description}
          />

          {/* Primary Cards Grid container (Two columns side-by-side on desktop, stacked on mobile) */}
          {skillsLoading || questionsLoading ? (
            <div className="glass-panel rounded-2xl p-12 flex flex-col items-center justify-center space-y-3">
              <RefreshCw className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold font-mono">Calibrating corporate target modules...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch" id="two-column-detail-grid">
              {/* Skills Card (reusable Component 2) */}
              <div className="h-full">
                <SkillsCard 
                  skills={skills}
                  onViewAll={() => setIsSkillsOpen(true)}
                />
              </div>

              {/* Interview Questions Card (reusable Component 3) */}
              <div className="h-full">
                <InterviewQuestionsCard 
                  questions={questions}
                  onViewQuestions={() => setIsQuestionsOpen(true)}
                />
              </div>
            </div>
          )}

          {/* Bottom Call-To-Action Banner matches design requirements */}
          <div className="glass-panel relative overflow-hidden rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-gradient-to-r from-indigo-600/10 via-white/75 to-sky-500/10 dark:from-indigo-950/70 dark:via-slate-900/80 dark:to-slate-900/90" id="detail-cta-panel">
            <div className="space-y-1.5 text-center md:text-left relative z-10">
              <h3 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">Practice Mock Tests for {company.name}</h3>
              <p className="text-xs text-slate-600 dark:text-indigo-200 leading-normal max-w-lg font-medium">
                Advance with our comprehensive and adaptive online platform tailored directly under hiring baselines.
              </p>
            </div>
            
            <button
              onClick={() => navigate('/mock-tests')}
              className="glass-btn-primary relative z-10 px-5 py-3 rounded-xl text-xs font-bold shrink-0 flex items-center space-x-2 cursor-pointer w-full md:w-auto justify-center whitespace-nowrap"
            >
              <Briefcase className="w-4 h-4 text-white" />
              <span>Launch Mock Tests</span>
            </button>
          </div>

        </div>
      </main>

      {/* Skills Detail Modal Overlay (reusable Component 4) */}
      <SkillsModal 
        isOpen={isSkillsOpen}
        onClose={() => setIsSkillsOpen(false)}
        skills={skills}
      />

      {/* Questions Accordion Modal Overlay (reusable Component 5) */}
      <QuestionsModal 
        isOpen={isQuestionsOpen}
        onClose={() => setIsQuestionsOpen(false)}
        questions={questions}
      />
    </div>
  );
}
