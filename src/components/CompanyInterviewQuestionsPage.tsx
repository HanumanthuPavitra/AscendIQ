import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db, resolvedConfig } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from './StudentSidebar';
import Breadcrumbs from './Breadcrumbs';
import QuestionCard from './QuestionCard';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { InterviewQuestion, getFullyFormedSeedInterviewQuestions, parseAndExpandQuestions } from '../data/seedInterviewQuestions';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RefreshCw, AlertCircle, ArrowLeft, Search, Trophy, Filter
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
  category: 'Product-Based' | 'Service-Based' | 'Startup' | string;
  description: string;
  logoUrl: string;
  hiringProcess: string;
  eligibilityCriteria: string;
}

/**
 * Expands any questions containing lists of bullet points into multiple, separate first-class questions.
 * This satisfies the request to display questions "clearly and separately in a questions form".
 */
function expandGroupedQuestions(questionsList: InterviewQuestion[]): InterviewQuestion[] {
  const companyGroups: Record<string, InterviewQuestion[]> = {};
  questionsList.forEach(q => {
    const parentId = q.companyId || 'company';
    if (!companyGroups[parentId]) {
      companyGroups[parentId] = [];
    }
    companyGroups[parentId].push(q);
  });

  const expanded: InterviewQuestion[] = [];
  Object.entries(companyGroups).forEach(([companyId, list]) => {
    expanded.push(...parseAndExpandQuestions(companyId, list));
  });

  return expanded;
}

export default function CompanyInterviewQuestionsPage() {
  const params = useParams<{ companyId: string }>();
  const navigate = useNavigate();
  const { userProfile } = useAuth();

  const [company, setCompany] = useState<Company | null>(null);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  // Search and quick Category filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterCategory, setSelectedFilterCategory] = useState('All');

  // Question progress status map
  const [progressMap, setProgressMap] = useState<Record<string, { status: string; bookmarked: boolean }>>({});

  // Fetch student status/progress on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('student_interview_progress');
      if (stored) {
        setProgressMap(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleBookmark = (questionId: string, currentBookmarked: boolean) => {
    setProgressMap(prev => {
      const next = {
        ...prev,
        [questionId]: {
          status: prev[questionId]?.status || 'Not Practiced',
          bookmarked: !currentBookmarked
        }
      };
      localStorage.setItem('student_interview_progress', JSON.stringify(next));
      return next;
    });
  };

  const handleStatusUpdate = (questionId: string, newStatus: 'Not Practiced' | 'Practicing' | 'Completed') => {
    setProgressMap(prev => {
      const next = {
        ...prev,
        [questionId]: {
          status: newStatus,
          bookmarked: prev[questionId]?.bookmarked || false
        }
      };
      localStorage.setItem('student_interview_progress', JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    let active = true;

    const companySlug = params.companyId?.toLowerCase().trim();
    if (!companySlug) {
      setLoading(false);
      return;
    }

    // 1. Load instantly from local pre-seeded data so there is 0ms delay!
    const localCompanies = getFullyFormedSeedCompanies();
    const localComp = localCompanies.find(c => c.id.toLowerCase() === companySlug);
    let initialQuestions: InterviewQuestion[] = [];
    let initialCompany: Company | null = null;

    if (localComp) {
      const rawSeedQuestions = getFullyFormedSeedInterviewQuestions([localComp]);
      const questionsList = rawSeedQuestions.map((q: any) => ({
        id: q.id || `${companySlug}-${Math.random().toString(36).substr(2, 9)}`,
        companyId: companySlug,
        category: q.category || 'DSA',
        difficulty: q.difficulty || 'Medium',
        question: q.question || '',
        answer: q.answer || '',
        explanation: q.explanation || ''
      })) as InterviewQuestion[];

      initialQuestions = expandGroupedQuestions(questionsList);
      initialCompany = {
        id: companySlug,
        name: localComp.name,
        category: localComp.category || 'Product-Based',
        description: localComp.description || '',
        logoUrl: localComp.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80",
        hiringProcess: localComp.hiringProcess || '',
        eligibilityCriteria: localComp.eligibilityCriteria || ''
      };

      setQuestions(initialQuestions);
      setCompany(initialCompany);
      setLoading(false); // Enable immediate screen render!
    } else {
      setLoading(true);
      setQuestions([]);
      setCompany(null);
    }

    // 2. Fetch/revalidate from Firestore in background
    async function loadQuestionsData() {
      const slug = companySlug;
      if (!slug) return;
      try {
        const docRef = doc(db, "interview_questions", slug);
        const snapshot = await getDoc(docRef);

        if (!active) return;

        if (snapshot.exists()) {
          const rawQuestions = snapshot.data()?.questions || [];
          const rawSeedQuestions = localComp ? getFullyFormedSeedInterviewQuestions([localComp]) : [];

          const questionsList = rawQuestions.map((q: any) => {
            // Find a match in rawSeedQuestions to enrich empty fields if necessary
            const match = rawSeedQuestions.find(sq =>
              sq.id === q.id ||
              sq.question === q.question ||
              (q.question && sq.question && sq.question.toLowerCase().startsWith(q.question.toLowerCase().slice(0, 30)))
            );
            return {
              id: q.id || `${slug}-${Math.random().toString(36).substr(2, 9)}`,
              companyId: slug,
              category: q.category || match?.category || 'DSA',
              difficulty: q.difficulty || match?.difficulty || 'Medium',
              question: q.question || match?.question || '',
              answer: q.answer || match?.answer || '',
              explanation: q.explanation || match?.explanation || ''
            };
          }) as InterviewQuestion[];

          // Append any local predefined seed questions that might not yet exist in Firestore questionsList
          rawSeedQuestions.forEach((sq: any) => {
            const hasMatch = questionsList.some(q => q.id === sq.id || q.question === sq.question);
            if (!hasMatch) {
              questionsList.push({
                id: sq.id,
                companyId: slug,
                category: sq.category,
                difficulty: sq.difficulty,
                question: sq.question,
                answer: sq.answer,
                explanation: sq.explanation
              });
            }
          });

          const fullyExpanded = expandGroupedQuestions(questionsList);
          
          if (active) {
            setQuestions(fullyExpanded);
            setCompany({
              id: slug,
              name: snapshot.data()?.companyName || localComp?.name || (slug.charAt(0).toUpperCase() + slug.slice(1)),
              category: localComp?.category || 'Product-Based',
              description: localComp?.description || '',
              logoUrl: localComp?.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80",
              hiringProcess: localComp?.hiringProcess || '',
              eligibilityCriteria: localComp?.eligibilityCriteria || ''
            });
          }
        }
      } catch (err: any) {
        console.warn('Firestore fetch failed, keeping local preseeded questions:', err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadQuestionsData();

    return () => {
      active = false;
    };
  }, [params.companyId, userProfile?.uid]);

  const categories = [
    'DSA',
    'System Design',
    'Operating Systems',
    'DBMS',
    'Networking',
    'OOPs',
    'Programming Languages',
    'Cloud',
    'Security',
    'Frontend',
    'Backend',
    'Behavioral',
    'Aptitude',
    'Communication',
    'Domain Specific'
  ];

  // Helper to resolve standardized group categories
  const resolveStandardCategoryGroup = (rawCat: string = ''): string => {
    const formatted = rawCat?.trim();
    if (!formatted) return 'Domain Specific';
    
    const match = categories.find(c => c.toLowerCase() === formatted.toLowerCase());
    if (match) return match;
    
    const lower = formatted.toLowerCase();
    if (lower.includes('dsa') || lower.includes('algorithm') || lower.includes('data structure')) return 'DSA';
    if (lower.includes('system design') || lower.includes('systems design') || lower.includes('low-level design') || lower.includes('high-level design') || lower.includes('lld') || lower.includes('hld') || lower.includes('ood') || lower.includes('object-oriented design')) return 'System Design';
    if (lower.includes('operating') || lower.includes('os ') || lower.includes('kernel') || lower.includes('paging') || lower.includes('deadlock') || lower.includes('virtual memory')) return 'Operating Systems';
    if (lower.includes('dbms') || lower.includes('database') || lower.includes('sql') || lower.includes('query')) return 'DBMS';
    if (lower.includes('network') || lower.includes('dns') || lower.includes('tcp') || lower.includes('ip') || lower.includes('http')) return 'Networking';
    if (lower.includes('oop') || lower.includes('object oriented')) return 'OOPs';
    if (lower.includes('programming') || lower.includes('language') || lower.includes('c++') || lower.includes('java') || lower.includes('javascript') || lower.includes('python') || lower.includes('compile')) return 'Programming Languages';
    if (lower.includes('cloud') || lower.includes('aws') || lower.includes('lambda') || lower.includes('azure') || lower.includes('virtualization')) return 'Cloud';
    if (lower.includes('security') || lower.includes('vulnerability') || lower.includes('cyber') || lower.includes('encryption')) return 'Security';
    if (lower.includes('front')) return 'Frontend';
    if (lower.includes('back') || lower.includes('api') || lower.includes('server')) return 'Backend';
    if (lower.includes('behavioral') || lower.includes('fit') || lower.includes('hr') || lower.includes('googliness') || lower.includes('leadership') || lower.includes('conflict') || lower.includes('teammate') || lower.includes('personality')) return 'Behavioral';
    if (lower.includes('aptitude') || lower.includes('puzzle') || lower.includes('math') || lower.includes('reasoning') || lower.includes('series')) return 'Aptitude';
    if (lower.includes('communication') || lower.includes('presentation') || lower.includes('explain')) return 'Communication';
    
    return 'Domain Specific';
  };

  const filteredQuestions = questions.filter(q => {
    const stdCat = resolveStandardCategoryGroup(q.category);
    const matchesSearch = 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (q.answer && q.answer.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (q.explanation && q.explanation.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedFilterCategory === 'All' || stdCat === selectedFilterCategory;
    return matchesSearch && matchesCategory;
  });

  const matchCount = filteredQuestions.length;

  const companySlug = params.companyId?.toLowerCase().trim() || '';

  // Breadcrumbs config
  const breadcrumbItems = [
    { label: 'Companies', path: '/companies' },
    { label: company?.name || companySlug, path: `/companies/${companySlug}` },
    { label: 'Interview Questions' }
  ];

  return (
    <div className="min-h-screen ambient-light-bg text-slate-900 dark:text-slate-100 flex flex-col md:flex-row font-sans" id="company-questions-page-layout">
      {/* Sidebar navigation */}
      <StudentSidebar activeTab="companies" />

      {/* Main Workspace Frame */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl overflow-y-auto" id="questions-page-workspace">
        <div className="space-y-6 max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <Breadcrumbs items={breadcrumbItems} />

          {/* Company Brief Header */}
          <div className="glass-panel rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center bg-white/90 dark:bg-slate-800/90">
                <img
                  src={company?.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80"}
                  referrerPolicy="no-referrer"
                  alt={company?.name || companySlug}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                    {company?.name || companySlug} Interview Archive
                  </h1>
                  <span className="text-[9px] font-extrabold font-mono px-2 py-0.5 rounded-md tracking-wider border bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30 uppercase whitespace-nowrap shrink-0">Archive</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Review compiled Q&As and technical interview concepts</p>
              </div>
            </div>
            
            <button
              onClick={() => navigate(`/companies/${companySlug}`)}
              className="glass-btn-secondary px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white flex items-center space-x-2 shrink-0 whitespace-nowrap cursor-pointer"
              title="Back to Overview"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          </div>

          {/* Search bar and Category Tabs */}
          <div className="glass-panel rounded-3xl p-5 md:p-6 space-y-4" id="questions-filters-box">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search specific questions, code patterns, or behavioral cues..."
                className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium"
              />
            </div>

            {/* Quick Filter tabs categories with counts */}
            <div className="flex flex-wrap items-center gap-1.5" id="questions-category-filters">
              <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono mr-2 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Filters:</span>
              </span>
              <button
                onClick={() => setSelectedFilterCategory('All')}
                className={`px-3 py-1.5 rounded-xl text-[10.5px] font-bold tracking-wide cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  selectedFilterCategory === 'All' 
                    ? 'glass-btn-primary' 
                    : 'glass-btn-secondary text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All ({questions.length})
              </button>
              {categories.map((c) => {
                const totalCountInGroup = questions.filter(q => resolveStandardCategoryGroup(q.category) === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setSelectedFilterCategory(c)}
                    className={`px-3 py-1.5 rounded-xl text-[10.5px] font-bold tracking-wide cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      selectedFilterCategory === c 
                        ? 'glass-btn-primary' 
                        : 'glass-btn-secondary text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {c} ({totalCountInGroup})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions Grouped list as requested */}
          <div className="space-y-6" id="questions-grouped-accordion-container">
            {loading ? (
              <div className="glass-panel rounded-3xl p-16 text-center space-y-4">
                <RefreshCw className="w-12 h-12 text-indigo-500 dark:text-indigo-400 mx-auto animate-spin" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Loading Interview Questions...</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Connecting to database services and pulling selected interview reconstructions.
                  </p>
                </div>
              </div>
            ) : questions.length === 0 ? (
              <div className="glass-panel rounded-3xl p-16 text-center space-y-4">
                <AlertCircle className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">No Questions Found</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Check back soon! Our team is regularly uploading structured official Q&As.
                  </p>
                </div>
              </div>
            ) : matchCount === 0 ? (
              <div className="glass-panel rounded-3xl p-16 text-center space-y-4">
                <Trophy className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">No interview questions match query</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    We couldn't locate any questions matching "{searchQuery}" under the selected category filters.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedFilterCategory('All');
                  }}
                  className="glass-btn-secondary px-4 py-2 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Clear Active Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <QuestionCard 
                    key={question.id} 
                    question={question} 
                    companyFriendlyName={company?.name || companySlug}
                    onBookmark={handleBookmark}
                    onStatusUpdate={handleStatusUpdate}
                    progress={progressMap[question.id]}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
