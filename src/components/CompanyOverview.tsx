import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from './StudentSidebar';
import Breadcrumbs from './Breadcrumbs';
import SkillsCard from './SkillsCard';
import InterviewQuestionsCard from './InterviewQuestionsCard';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { getFullyFormedSeedCompanySkills } from '../data/seedCompanySkills';
import { getFullyFormedSeedInterviewQuestions } from '../data/seedInterviewQuestions';
import { CompanySkill } from '../types';
import { InterviewQuestion } from '../data/seedInterviewQuestions';
import { RefreshCw, AlertCircle, ArrowLeft, Building2, Bookmark, ExternalLink } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  category: 'Product-Based' | 'Service-Based' | 'Startup' | string;
  description: string;
  logoUrl: string;
  hiringProcess: string;
  eligibilityCriteria: string;
}

export default function CompanyOverview() {
  const { companyId } = useParams<{ companyId: string }>();
  const navigate = useNavigate();
  const { userProfile } = useAuth();

  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState<CompanySkill[]>([]);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    async function fetchCompanyAndSubdata() {
      if (!companyId) return;
      const companySlug = companyId.toLowerCase().trim();
      let activeCompany: Company | null = null;

      try {
        // 1. Load instantly from local pre-seed data
        const candidates = getFullyFormedSeedCompanies();
        activeCompany = (candidates.find(c => c.id === companySlug) as Company) || null;

        if (activeCompany) {
          setCompany(activeCompany);
          
          // Load local seed skills
          const localSkills = getFullyFormedSeedCompanySkills([activeCompany]);
          const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
          localSkills.sort((a, b) => {
            const valA = importanceMap[a.importanceLevel] || 0;
            const valB = importanceMap[b.importanceLevel] || 0;
            if (valB !== valA) return valB - valA;
            return a.skillName.localeCompare(b.skillName);
          });
          setSkills(localSkills);

          // Load local seed questions
          const localQuestions = getFullyFormedSeedInterviewQuestions([activeCompany]);
          setQuestions(localQuestions);

          setLoading(false);
          setDataLoading(false);
        } else {
          setLoading(true);
          setDataLoading(true);
        }

        // 2. Fetch/Revalidate from Firestore in background
        const docRef = doc(db, 'companies', companySlug);
        const snapshot = await getDoc(docRef);
        
        if (snapshot.exists()) {
          const dbComp = snapshot.data() as Company;
          activeCompany = {
            id: dbComp.id || companySlug,
            name: dbComp.name,
            category: dbComp.category,
            description: dbComp.description,
            logoUrl: dbComp.logoUrl,
            hiringProcess: dbComp.hiringProcess,
            eligibilityCriteria: dbComp.eligibilityCriteria
          };
          setCompany(activeCompany);
        }

        if (activeCompany) {
          // Fetch skills
          const skillsCol = collection(db, 'company_skills');
          const sq = query(skillsCol, where('companyId', '==', companySlug));
          const skillsSnapshot = await getDocs(sq);

          let fetchedSkills: CompanySkill[] = [];
          if (!skillsSnapshot.empty) {
            fetchedSkills = skillsSnapshot.docs.map(d => d.data() as CompanySkill);
          }

          if (fetchedSkills.length > 0) {
            const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
            fetchedSkills.sort((a, b) => {
              const valA = importanceMap[a.importanceLevel] || 0;
              const valB = importanceMap[b.importanceLevel] || 0;
              if (valB !== valA) return valB - valA;
              return a.skillName.localeCompare(b.skillName);
            });
            setSkills(fetchedSkills);
          }

          // Fetch Questions
          const qDocRef = doc(db, 'interview_questions', companySlug);
          const qDocSnapshot = await getDoc(qDocRef);

          if (qDocSnapshot.exists() && Array.isArray(qDocSnapshot.data().questions)) {
            const fetchedQuestions = qDocSnapshot.data().questions as InterviewQuestion[];
            if (fetchedQuestions.length > 0) {
              const localQuestions = getFullyFormedSeedInterviewQuestions([activeCompany]);
              const merged = [...fetchedQuestions];
              localQuestions.forEach((sq) => {
                const exists = merged.some(
                  (mq) =>
                    mq.id === sq.id ||
                    (mq.question && sq.question && mq.question.trim().toLowerCase() === sq.question.trim().toLowerCase())
                );
                if (!exists) {
                  merged.push(sq);
                }
              });
              setQuestions(merged);
            }
          }
        }
      } catch (err: any) {
        console.warn('Firestore fetch failed in CompanyOverview, keeping local preseeded data:', err);
      } finally {
        setLoading(false);
        setDataLoading(false);
      }
    }

    fetchCompanyAndSubdata();
  }, [companyId, userProfile?.uid]);

  if (loading) {
    return (
      <div className="min-h-screen ambient-light-bg flex" id="co-loading-state-wrapper">
        <StudentSidebar activeTab="companies" />
        <div className="flex-grow flex items-center justify-center p-6">
          <div className="glass-panel rounded-3xl px-8 py-7 flex flex-col items-center justify-center space-y-4">
            <RefreshCw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
            <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold font-mono">Loading corporate overview...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen ambient-light-bg flex" id="co-error-state-wrapper">
        <StudentSidebar activeTab="companies" />
        <div className="flex-grow p-8 flex items-center justify-center">
          <div className="glass-panel rounded-3xl p-8 max-w-md w-full flex flex-col items-center justify-center text-center space-y-6">
            <div className="p-3.5 rounded-2xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/25">
              <AlertCircle className="w-12 h-12 text-rose-600 dark:text-rose-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Dossier Node Corrupted</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
                We couldn't locate a corporate profile associated with Identification Key: "{companyId}".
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

  // Breadcrumbs items for Overview
  const breadcrumbItems = [
    { label: 'Companies', path: '/companies' },
    { label: company.name }
  ];

  return (
    <div className="min-h-screen ambient-light-bg text-slate-900 dark:text-slate-100 flex flex-col md:flex-row" id="company-overview-layout">
      {/* Sidebar navigation */}
      <StudentSidebar activeTab="companies" />

      {/* Main Container */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl overflow-y-auto" id="company-overview-main">
        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Breadcrumbs Navigation */}
          <Breadcrumbs items={breadcrumbItems} />

          {/* Company Brief Profile Summary Section */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden" id="company-summary-container">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20"></div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start gap-5 relative z-10">
              <div className="flex items-center space-x-4">
                {/* Logo Image */}
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-slate-200/80 dark:border-slate-700/70 bg-white/85 dark:bg-slate-900/75 flex items-center justify-center text-indigo-600 dark:text-indigo-300">
                  {company.logoUrl ? (
                    <img
                      src={company.logoUrl}
                      referrerPolicy="no-referrer"
                      alt={company.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : null}
                  <Building2 className="w-7 h-7 text-indigo-500 dark:text-indigo-400" />
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">{company.name}</h1>
                    <span className={`text-[10px] font-extrabold font-mono px-2.5 py-0.5 rounded-md tracking-wider border shrink-0 whitespace-nowrap ${
                      company.category === 'Product-Based' ? 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30' :
                      company.category === 'Service-Based' ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-500/30' :
                      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30'
                    }`}>
                      {company.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Recruitment pathways, baseline competencies, and assessments</p>
                </div>
              </div>
            </div>

            {/* Organizaton Brief Description */}
            <div className="border-t border-slate-200/70 dark:border-slate-800/70 pt-5 space-y-2 relative z-10">
              <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                <span>About {company.name}</span>
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
                {company.description}
              </p>
            </div>
          </div>

          {/* Cards side-by-side on desktop, stacked on mobile */}
          {dataLoading ? (
            <div className="glass-panel rounded-3xl p-16 flex flex-col items-center justify-center space-y-3">
              <RefreshCw className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold font-mono">Consulting database schemas...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch" id="overview-cards-root">
              {/* Card 1: Skills Navigation Card */}
              <div className="h-full">
                <SkillsCard 
                  companyId={company.id}
                  skills={skills}
                />
              </div>

              {/* Card 2: Interview Questions Navigation Card */}
              <div className="h-full">
                <InterviewQuestionsCard 
                  companyId={company.id}
                  questions={questions}
                />
              </div>
            </div>
          )}

          {/* Action Footer Callout banner */}
          <div className="glass-panel bg-gradient-to-r from-indigo-50/85 via-white/80 to-sky-50/85 dark:from-indigo-950/85 dark:via-slate-900/90 dark:to-indigo-950/85 border border-indigo-200/70 dark:border-indigo-500/25 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6" id="overview-secondary-banner">
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-sm font-extrabold tracking-tight md:text-base text-slate-900 dark:text-white">Experience Adaptive Mock Assessments for {company.name}</h3>
              <p className="text-xs text-slate-600 dark:text-indigo-200 leading-normal max-w-lg font-medium">
                Put your preparation to the test with real compiled challenges modeled with precise hiring criteria thresholds.
              </p>
            </div>
            
            <button
              onClick={() => navigate('/mock-tests')}
              className="glass-btn-primary px-5 py-3 rounded-xl text-xs font-bold shrink-0 whitespace-nowrap flex items-center space-x-2 cursor-pointer w-full md:w-auto justify-center"
            >
              <span>Launch Mock Assessments</span>
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
