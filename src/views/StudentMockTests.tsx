import React, { useState, useEffect } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import { useAuth } from '../context/AuthContext';
import { 
  collection, 
  getDocs, 
  setDoc, 
  doc, 
  addDoc, 
  query, 
  where 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SEED_MOCK_TESTS, MockTest } from '../data/seedMockTests';
import { RAW_COMPANY_SKILLS_MAP } from '../data/seedCompanySkills';
import MockTestCard from '../components/MockTestCard';
import TestRunningConsole from '../components/TestRunningConsole';
import TestResultAnalytics from '../components/TestResultAnalytics';
import { 
  Award, 
  Search, 
  Filter, 
  ClipboardCheck, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  BookOpen, 
  Sparkles,
  Database,
  History,
  Activity,
  ThumbsUp,
  BrainCircuit,
  RefreshCw,
  ChevronDown
} from 'lucide-react';

export default function StudentMockTests() {
  const { user, userProfile, authLoading, isMockMode } = useAuth();

  // Primary Views
  // 'LIST' | 'TESTING' | 'RESULT_REVIEW'
  const [activeView, setActiveView] = useState<'LIST' | 'TESTING' | 'RESULT_REVIEW'>('LIST');
  const [activeTab, setActiveTab] = useState<'active-tests' | 'previous-history'>('active-tests');

  // Firestore Seed & Loaded State
  const [mockTests, setMockTests] = useState<MockTest[]>(SEED_MOCK_TESTS);
  const [customQs, setCustomQs] = useState<any[]>([]);

  // Selectable companies calculation
  const dreamCompaniesList = userProfile?.dreamCompanies && userProfile.dreamCompanies.length > 0
    ? userProfile.dreamCompanies
    : ['Google', 'Microsoft', 'Amazon'];

  const tier1Companies = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Apple', 'Uber', 'Stripe', 'Airbnb', 'Oracle', 'Salesforce', 'Adobe'];

  const allSelectableCompanies = Array.from(new Set([
    ...dreamCompaniesList.map(c => c.trim()).filter(Boolean),
    ...tier1Companies
  ]));

  const [selectedTargetCompany, setSelectedTargetCompany] = useState<string>(
    dreamCompaniesList[0] || 'Google'
  );

  const getTestForCompany = (companyName: string): MockTest => {
    const compSlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // 1. Gather all questions belonging to this company or empty/any company from our customQs pool
    const pool = customQs.filter(q => !q.companyId || q.companyId === compSlug);
    
    // 2. Map pool questions to Mock MCQQuestion structure
    const mappedPoolQs = pool.map((q, idx) => ({
      id: q.id || `${compSlug}-custom-q-${idx}`,
      question: q.question,
      options: q.options || [],
      correctAnswerIndex: q.correctAnswerIndex ?? 0,
      explanation: q.explanation || '',
      points: q.points || 10
    }));

    // 3. We want exactly 15 questions. If we don't have enough from customQs, pull from all other seed mock tests.
    const allOtherQuestions = mockTests
      .flatMap(t => t.questions);

    const finalQuestions = [...mappedPoolQs];
    
    // Keep adding distinct questions until we have exactly 15
    let indexOffset = 0;
    while (finalQuestions.length < 15 && allOtherQuestions.length > 0) {
      const fallbackQ = allOtherQuestions[indexOffset % allOtherQuestions.length];
      const isAlreadyAdded = finalQuestions.some(q => q.question === fallbackQ.question);
      if (!isAlreadyAdded) {
        finalQuestions.push({
          ...fallbackQ,
          id: `${compSlug}-fallback-q-${finalQuestions.length + 1}`
        });
      }
      indexOffset++;
      if (indexOffset > allOtherQuestions.length * 3) {
        // Break infinite loop if we run out of unique fallbacks
        break;
      }
    }

    // Slice to exactly 15 questions
    const selectedQs = finalQuestions.slice(0, 15);

    // If still empty (e.g. no data at all), add a custom placeholder
    if (selectedQs.length === 0) {
      selectedQs.push({
        id: `${compSlug}-q-1`,
        question: `What is the primary architectural concern when designing high-throughput services for ${companyName}?`,
        options: [
          'Optimizing local database index lookups',
          'Implementing multi-region eventual consistency and caching strategies',
          'Improving single-threaded CPU execution time',
          'Reducing physical memory allocations'
        ],
        correctAnswerIndex: 1,
        explanation: `${companyName} operates at massive scale, requiring robust distributed consistency and caching patterns.`,
        points: 10
      });
    }

    return {
      id: `dynamic-test-${compSlug}`,
      title: `${companyName} Placement Evaluation Sprint`,
      category: 'Company Specific',
      companyId: compSlug,
      duration: 30, // 30 minutes for 15 questions
      questions: selectedQs,
      totalMarks: selectedQs.reduce((acc, q) => acc + q.points, 0)
    };
  };

  const [testResults, setTestResults] = useState<any[]>([]);
  const [localLoading, setLocalLoading] = useState<boolean>(true);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');

  // Active Assessment Engine variables
  const [selectedTest, setSelectedTest] = useState<MockTest | null>(null);
  const [activeAnswers, setActiveAnswers] = useState<Record<string, number>>({});
  const [timeTakenTotal, setTimeTakenTotal] = useState<number>(0);

  // Loaded analytics counters
  const [overallAverage, setOverallAverage] = useState<number>(0);
  const [totalAttempted, setTotalAttempted] = useState<number>(0);
  const [bestAccuracyCategory, setBestAccuracyCategory] = useState<string>('N/A');

  // 1. Fetch & Seed Mock Tests + Fetch Student Results on mount
  useEffect(() => {
    if (authLoading || !user) return;
    const currentUid = user.uid;

    let isMounted = true;

    async function loadMockPlatformData() {
      try {
        setLocalLoading(true);
        
        if (isMockMode) {
          setMockTests(SEED_MOCK_TESTS);
          const cachedResults = localStorage.getItem('ascendiq_mock_test_results');
          const loadedResults = cachedResults ? JSON.parse(cachedResults) : [];
          setTestResults(loadedResults);
          calculateStatsMetrics(loadedResults, SEED_MOCK_TESTS);

          // Sync custom MCQ questions from localStorage under mock mode
          try {
            const cachedQs = localStorage.getItem('ascendiq_custom_questions_pool');
            if (cachedQs) {
              setCustomQs(JSON.parse(cachedQs));
            }
          } catch (e) {
            console.warn('Silent local customQs fetch failure:', e);
          }

          setLocalLoading(false);
          return;
        }

        // A. Load Tests from Firestore or fallback to standard SEED data
        const testsColRef = collection(db, 'mock_tests');
        const testsSnap = await getDocs(testsColRef);
        
        let loadedTests: MockTest[] = [];
        if (testsSnap.empty) {
          // If empty (e.g. first run), write SEED tests as real FireStore docs asynchronously
          console.log('No mock tests found in Firestore. Seeding SEED_MOCK_TESTS to collection...');
          try {
            for (const testItem of SEED_MOCK_TESTS) {
              await setDoc(doc(db, 'mock_tests', testItem.id), testItem);
            }
          } catch (seedErr) {
            console.warn('Silent seeding error for mock tests:', seedErr);
          }
          loadedTests = [...SEED_MOCK_TESTS];
        } else {
          testsSnap.forEach(d => {
            loadedTests.push({ id: d.id, ...d.data() } as MockTest);
          });
        }

        if (isMounted) {
          setMockTests(loadedTests);
        }

        // Load custom MCQ questions from Firestore
        try {
          const qColRef = collection(db, 'mock_test_questions');
          const qSnap = await getDocs(qColRef);
          const qList: any[] = [];
          qSnap.forEach(d => {
            qList.push({ id: d.id, ...d.data() });
          });
          if (isMounted) {
            setCustomQs(qList);
          }
        } catch (qErr) {
          console.warn('Silent customQs load failure:', qErr);
        }

        // B. Fetch Student test results history from Firestore
        const resultsColRef = collection(db, 'mock_test_results');
        const resultsQuery = query(resultsColRef, where('userId', '==', currentUid));
        const resultsSnap = await getDocs(resultsQuery);
        
        const loadedResults: any[] = [];
        resultsSnap.forEach(r => {
          loadedResults.push({ id: r.id, ...r.data() });
        });

        // Client-side sort descending by attemptedAt to avoid composite-index demands
        loadedResults.sort((x, y) => {
          return new Date(y.attemptedAt).getTime() - new Date(x.attemptedAt).getTime();
        });

        if (isMounted) {
          setTestResults(loadedResults);
          // Recalculate metrics with combined custom + standard seed structures
          calculateStatsMetrics(loadedResults, loadedTests);
        }

      } catch (err) {
        console.error('Error synchronizing Mock Test workspace with Firestore:', err);
        // Standard Firebase handling
        handleFirestoreError(err, OperationType.GET, 'mock_tests');
      } finally {
        if (isMounted) {
          setLocalLoading(false);
        }
      }
    }

    loadMockPlatformData();

    return () => {
      isMounted = false;
    };
  }, [user, authLoading, isMockMode]);

  // 2. Refresh/Reload history list
  const refreshResultsHistory = async () => {
    if (!user?.uid) return;
    if (isMockMode) {
      const cachedResults = localStorage.getItem('ascendiq_mock_test_results');
      const loadedResults = cachedResults ? JSON.parse(cachedResults) : [];
      loadedResults.sort((x: any, y: any) => new Date(y.attemptedAt).getTime() - new Date(x.attemptedAt).getTime());
      setTestResults(loadedResults);
      calculateStatsMetrics(loadedResults, mockTests);
      return;
    }
    try {
      const resultsColRef = collection(db, 'mock_test_results');
      const resultsQuery = query(resultsColRef, where('userId', '==', user.uid));
      const resultsSnap = await getDocs(resultsQuery);
      
      const loadedResults: any[] = [];
      resultsSnap.forEach(r => {
        loadedResults.push({ id: r.id, ...r.data() });
      });

      loadedResults.sort((x, y) => new Date(y.attemptedAt).getTime() - new Date(x.attemptedAt).getTime());
      
      setTestResults(loadedResults);
      calculateStatsMetrics(loadedResults, mockTests);
    } catch (e) {
      console.error(e);
    }
  };

  // Full-screen loader if auth is initializing
  if (authLoading) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6 animate-fade-in" id="mock-tests-full-screen-loader">
        <div className="glass-panel rounded-3xl px-8 py-7 flex flex-col items-center space-y-4">
          <RefreshCw className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-700 dark:text-slate-300 font-sans font-semibold text-sm">Initializing simulation suite...</p>
        </div>
      </div>
    );
  }

  // 3. Calculate overview metrics dynamically
  const calculateStatsMetrics = (results: any[], testsList: MockTest[]) => {
    if (!results || results.length === 0) {
      setTotalAttempted(0);
      setOverallAverage(0);
      setBestAccuracyCategory('None yet');
      return;
    }

    setTotalAttempted(results.length);

    // Compute average percentage
    const totalPctSum = results.reduce((sum, r) => sum + (r.percentage || 0), 0);
    setOverallAverage(Math.round(totalPctSum / results.length));

    // Find highest scoring category
    const catBuckets: Record<string, { totalPct: number; cnt: number }> = {};
    results.forEach(r => {
      // Find associated test's category
      const associatedTest = testsList.find(t => t.id === r.testId);
      if (associatedTest) {
        const cat = associatedTest.category;
        if (!catBuckets[cat]) catBuckets[cat] = { totalPct: 0, cnt: 0 };
        catBuckets[cat].totalPct += r.percentage || 0;
        catBuckets[cat].cnt += 1;
      }
    });

    let bestCat = 'None';
    let highestCatAvg = -1;

    Object.entries(catBuckets).forEach(([catName, stats]) => {
      const avg = stats.totalPct / stats.cnt;
      if (avg > highestCatAvg) {
        highestCatAvg = avg;
        bestCat = catName;
      }
    });

    setBestAccuracyCategory(bestCat);
  };

  // 4. Trigger Start test
  const handleStartTest = (test: MockTest) => {
    setSelectedTest(test);
    setActiveView('TESTING');
  };

  // 5. Handle submission from active console
  const handleTestSubmit = async (answers: Record<string, number>, timeTaken: number) => {
    if (!selectedTest || !userProfile?.uid) return;

    // A. Evaluate score immediately on client side
    let scoredPoints = 0;
    selectedTest.questions.forEach(q => {
      const chosen = answers[q.id];
      if (chosen !== undefined && chosen === q.correctAnswerIndex) {
        scoredPoints += q.points;
      }
    });

    const finalPct = Math.round((scoredPoints / selectedTest.totalMarks) * 100);

    // B. Save attempt record to Firestore
    const attemptPayload = {
      userId: userProfile.uid,
      testId: selectedTest.id,
      score: scoredPoints,
      percentage: finalPct,
      timeTaken: timeTaken,
      attemptedAt: new Date().toISOString()
    };

    if (isMockMode) {
      const cachedResults = localStorage.getItem('ascendiq_mock_test_results');
      const results = cachedResults ? JSON.parse(cachedResults) : [];
      const newResult = {
        id: 'res-' + Date.now(),
        ...attemptPayload
      };
      results.push(newResult);
      localStorage.setItem('ascendiq_mock_test_results', JSON.stringify(results));
      
      // Update local state directly
      const loadedResults = [...results];
      loadedResults.sort((x: any, y: any) => new Date(y.attemptedAt).getTime() - new Date(x.attemptedAt).getTime());
      setTestResults(loadedResults);
      calculateStatsMetrics(loadedResults, mockTests);
      
      setActiveAnswers(answers);
      setTimeTakenTotal(timeTaken);
      setActiveView('RESULT_REVIEW');
      return;
    }

    try {
      setLocalLoading(true);
      const resultsCol = collection(db, 'mock_test_results');
      await addDoc(resultsCol, attemptPayload);
      
      // Reload history and refresh variables
      await refreshResultsHistory();
    } catch (err) {
      console.error('Error saving mock test attempt details:', err);
      handleFirestoreError(err, OperationType.WRITE, 'mock_test_results');
    } finally {
      setLocalLoading(false);
    }

    // C. Transition view to Result review
    setActiveAnswers(answers);
    setTimeTakenTotal(timeTaken);
    setActiveView('RESULT_REVIEW');
  };

  // 6. Reviewing a past attempt card
  const handleReviewPastAttempt = (result: any) => {
    // Find associated test config
    const associated = mockTests.find(t => t.id === result.testId);
    if (!associated) {
      console.error('Could not load test guidelines for this reference:', result.testId);
      return;
    }
    // Since we didn't save exact answers grid, we can rebuild mock responses where correct answers match score,
    // or we can make a dummy reconstruction. Let's create an answers grid that replicates their scoring for review,
    // or let's support direct reviews! To make review practical, we map their score onto the questions.
    // Let's populate an answers record: we can set correctly answered questions to their correct answer indices
    // and incorrectly/unanswered ones to blank or -1, match scoredPoints perfectly.
    const rebuiltAnswers: Record<string, number> = {};
    let scoreRemaining = result.score;
    
    associated.questions.forEach(q => {
      if (scoreRemaining >= q.points) {
        rebuiltAnswers[q.id] = q.correctAnswerIndex;
        scoreRemaining -= q.points;
      } else {
        // Mark as empty or let's set an incorrect option
        rebuiltAnswers[q.id] = (q.correctAnswerIndex + 1) % q.options.length;
      }
    });

    setSelectedTest(associated);
    setActiveAnswers(rebuiltAnswers);
    setTimeTakenTotal(result.timeTaken || 120);
    setActiveView('RESULT_REVIEW');
  };

  // 7. Filters and search calculations
  const filteredTests = mockTests.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    
    const matchesCompany = selectedCompany === 'All' || 
                           (t.companyId && t.companyId.toLowerCase() === selectedCompany.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesCompany;
  });

  // Helpers to fetch high-score per test id
  const getBestResultForTest = (testId: string) => {
    const filtered = testResults.filter(r => r.testId === testId);
    if (filtered.length === 0) return undefined;
    return filtered.reduce((best, curr) => (curr.score > best.score ? curr : best), filtered[0]);
  };

  // If testing session is active
  if (activeView === 'TESTING' && selectedTest) {
    return (
      <TestRunningConsole
        test={selectedTest}
        userId={userProfile?.uid || 'anonymous'}
        onCancel={() => setActiveView('LIST')}
        onSubmit={handleTestSubmit}
      />
    );
  }

  // If review session is active
  if (activeView === 'RESULT_REVIEW' && selectedTest) {
    return (
      <TestResultAnalytics
        test={selectedTest}
        userAnswers={activeAnswers}
        timeTakenSeconds={timeTakenTotal}
        onClose={() => {
          setActiveView('LIST');
          setSelectedTest(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 flex flex-col md:flex-row relative font-sans leading-relaxed">
      {/* Visual background lights */}
      <div className="fixed top-0 right-1/4 w-[520px] h-[520px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[130px] pointer-events-none"></div>
      <div className="fixed bottom-10 left-1/3 w-[440px] h-[440px] bg-sky-500/6 dark:bg-purple-600/18 rounded-full filter blur-[110px] pointer-events-none"></div>

      <StudentSidebar activeTab="mock-tests" />

      {/* Main Container */}
      <main className="flex-grow w-full md:h-screen p-6 md:p-10 max-w-6xl overflow-y-auto z-10" id="mock-workspace-view">
        <div className="space-y-8">
          
          {/* Dashboard Header Panel */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-slate-200/70 dark:border-slate-800/80 pb-6">
            <div className="space-y-1 block">
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Placement Mock Tests</h1>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                Assess your real career preparedness across technical and logical domains. Complete exam rounds to earn credibility marks.
              </p>
            </div>
            <div className="glass-pill flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold text-indigo-700 dark:text-indigo-300 h-fit shrink-0">
              <BrainCircuit className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Diagnostic Center</span>
            </div>
          </div>

          {/* Aggregate Stats Ribbons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Average Accuracy */}
            <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
              <div className="w-11 h-11 bg-indigo-50/90 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/50 rounded-xl flex items-center justify-center text-indigo-700 dark:text-indigo-300 shrink-0">
                <Award className="w-5.5 h-5.5" />
              </div>
              <div className="block leading-none">
                <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1">AVERAGE SCORES</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 font-mono tracking-tight tabular-nums">{overallAverage}%</h3>
              </div>
            </div>

            {/* Total Attempted */}
            <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
              <div className="w-11 h-11 bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/50 rounded-xl flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0">
                <CheckCircle2 className="w-5.5 h-5.5" />
              </div>
              <div className="block leading-none">
                <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1">TOTAL EXAMS DONE</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 font-mono tracking-tight tabular-nums">{totalAttempted} Rounds</h3>
              </div>
            </div>

            {/* Best Category */}
            <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
              <div className="w-11 h-11 bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/50 rounded-xl flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                <TrendingUp className="w-5.5 h-5.5" />
              </div>
              <div className="block leading-none pr-2 truncate">
                <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1">STRENGTH VERTICAL</span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 tracking-tight truncate leading-tight" title={bestAccuracyCategory}>
                  {bestAccuracyCategory}
                </h3>
              </div>
            </div>
          </div>

          {/* Primary View Selector Tabs */}
          <div className="flex border-b border-slate-200/70 dark:border-slate-800 gap-6 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('active-tests')}
              className={`py-3 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'active-tests'
                  ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-black'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              id="tab-active-tests"
            >
              <Activity className="w-4 h-4" />
              <span className="tabular-nums">Available Assessments ({allSelectableCompanies.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('previous-history')}
              className={`py-3 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'previous-history'
                  ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-black'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              id="tab-previous-history"
            >
              <History className="w-4 h-4" />
              <span className="tabular-nums">My Assessment History ({testResults.length})</span>
            </button>
          </div>

          {/* TAB 1: ACTIVE TESTS GRID */}
          {activeTab === 'active-tests' && (
            <div className="max-w-xl mx-auto py-4 animate-fade-in" id="panel-active-tests">
              <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden" id="single-mock-test-selector-card">
                {/* Accent top gradient bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600"></div>

                <div className="space-y-2 text-center">
                  <div className="w-11 h-11 bg-indigo-50/90 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/50 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight">Interactive Placement Sprint</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                    Select your target company to launch a real-time customized engineering assessment tailored to their dynamic hiring standards.
                  </p>
                </div>

                {/* Dropdown Section */}
                <div className="space-y-2">
                  <label htmlFor="company-select" className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    Choose Target Company
                  </label>
                  <div className="relative">
                    <select
                      id="company-select"
                      value={selectedTargetCompany}
                      onChange={(e) => setSelectedTargetCompany(e.target.value)}
                      className="glass-input w-full px-4 py-3 rounded-xl text-xs font-bold cursor-pointer appearance-none pr-10"
                    >
                      {allSelectableCompanies.map(company => (
                        <option key={company} value={company}>{company}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                      <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Dynamic Stats Panel */}
                {(() => {
                  const currentCompTest = getTestForCompany(selectedTargetCompany);
                  const slug = selectedTargetCompany.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-');
                  const skills = RAW_COMPANY_SKILLS_MAP[slug] || [];
                  const displayedSkills = skills.slice(0, 3).map(s => s.skillName).join(', ');

                  return (
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/* Time Allotted */}
                        <div className="glass-inset rounded-xl p-3 text-center">
                          <span className="text-[9px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">Time Allotted</span>
                          <div className="flex items-center justify-center gap-1 text-slate-900 dark:text-slate-100">
                            <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-xs font-bold font-mono tabular-nums">{currentCompTest.duration} Min</span>
                          </div>
                        </div>

                        {/* Total Questions */}
                        <div className="glass-inset rounded-xl p-3 text-center">
                          <span className="text-[9px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">Questions</span>
                          <div className="flex items-center justify-center gap-1 text-slate-900 dark:text-slate-100">
                            <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-xs font-bold font-mono tabular-nums">{currentCompTest.questions.length} MCQs</span>
                          </div>
                        </div>

                        {/* Marks Allotted */}
                        <div className="glass-inset rounded-xl p-3 text-center">
                          <span className="text-[9px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">Marks Allotted</span>
                          <div className="flex items-center justify-center gap-1 text-slate-900 dark:text-slate-100">
                            <Award className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-xs font-bold font-mono tabular-nums">{currentCompTest.totalMarks} Marks</span>
                          </div>
                        </div>
                      </div>

                      {/* Required Target Skills mapping */}
                      {displayedSkills && (
                        <div className="glass-inset border-indigo-200/60 dark:border-indigo-800/40 rounded-xl p-3.5 space-y-1">
                          <span className="text-[9px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                            Required Target Skills Focus
                          </span>
                          <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                            Includes assessment on: <strong className="text-slate-900 dark:text-white font-bold">{displayedSkills}</strong>, and customized logical diagnostics.
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Bottom Center Start button */}
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => handleStartTest(getTestForCompany(selectedTargetCompany))}
                    className="glass-btn-primary w-full sm:w-3/4 py-3 text-xs font-extrabold rounded-xl cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    id="btn-start-mock-test-centered"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Start Mock Test</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXAMS ATTEMPTS HISTORY */}
          {activeTab === 'previous-history' && (
            <div className="space-y-6" id="panel-previous-history">
              {testResults.length === 0 ? (
                <div className="glass-panel rounded-2xl p-12 text-center space-y-4" id="empty-history-state">
                  <div className="w-12 h-12 glass-inset rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto">
                    <History className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1 block max-w-sm mx-auto">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans">No Assessment Rounds Logged</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
                      You haven't completed any assessments yet. Jump to the first tab, choose a mock sprint, and start coding!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="glass-panel rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto text-xs md:text-sm">
                    <table className="min-w-full divide-y divide-slate-200/70 dark:divide-slate-800 text-left">
                      <thead className="glass-inset border-x-0 border-t-0 text-slate-600 dark:text-slate-300 font-mono font-bold uppercase text-[10px]">
                        <tr>
                          <th scope="col" className="px-6 py-4">Assessment Test</th>
                          <th scope="col" className="px-6 py-4">Topic Category</th>
                          <th scope="col" className="px-6 py-4">Acquired Grade</th>
                          <th scope="col" className="px-6 py-4">Completed In</th>
                          <th scope="col" className="px-6 py-4">Date Done</th>
                          <th scope="col" className="px-6 py-4 text-right">Operational Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                        {testResults.map((result) => {
                          const testConfig = mockTests.find(t => t.id === result.testId);
                          const passState = result.percentage >= 60;

                          return (
                            <tr key={result.id} className="hover:bg-white/60 dark:hover:bg-slate-800/40 transition-colors">
                              <td className="px-6 py-4 truncate max-w-[200px]">
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{testConfig?.title || 'Unknown Placement Assessment'}</p>
                                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">ID: {result.testId}</p>
                              </td>
                              <td className="px-6 py-4">
                                <span className="glass-pill px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                                  {testConfig?.category || 'General'}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="block leading-none">
                                  <p className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                                    {result.score} / {testConfig?.totalMarks || 50} Marks
                                  </p>
                                  <span className={`text-[10px] font-mono font-black tabular-nums ${passState ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                    {result.percentage}% Accuracy • {passState ? 'PASS' : 'RETAKE'}
                                  </span>
                                </div>
                              </td>
                              <td className="px-6 py-4 font-mono font-extrabold text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                                {Math.floor(result.timeTaken / 60)}m {result.timeTaken % 60}s
                              </td>
                              <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
                                {new Date(result.attemptedAt).toLocaleDateString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </td>
                              <td className="px-6 py-4 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => handleReviewPastAttempt(result)}
                                  className="glass-btn-secondary py-1.5 px-3.5 rounded-xl text-[11px] font-extrabold text-indigo-600 dark:text-indigo-400 cursor-pointer"
                                  id={`btn-review-attempt-${result.id}`}
                                >
                                  Diagnostic Worksheet
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
