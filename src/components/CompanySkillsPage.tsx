import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from './StudentSidebar';
import { CompanySkill } from '../types';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { getFullyFormedSeedCompanySkills } from '../data/seedCompanySkills';
import { 
  RefreshCw, AlertCircle, ArrowLeft, Search, Clock, 
  ExternalLink, Filter, HelpCircle, ChevronRight, Home, 
  BookOpen, Sparkles, Code, Server, Database, Cloud, 
  Network, MessageSquare, Briefcase, Award, Cpu, Layers
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
  category: 'Product-Based' | 'Service-Based' | 'Startup' | string;
  description: string;
  logoUrl: string;
  industry?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export default function CompanySkillsPage() {
  const params = useParams<{ companyId: string }>();
  const { companyId } = params;
  const navigate = useNavigate();
  const { userProfile } = useAuth();

  const [company, setCompany] = useState<Company | null>(null);
  const [skills, setSkills] = useState<CompanySkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [docExists, setDocExists] = useState<boolean>(true);
  
  // Interactive search & filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Standard skill category mapper
  const getSkillCategory = (name: string, categoryFromDb?: string): string => {
    const rawCat = (categoryFromDb || '').toLowerCase().trim();
    const rawName = name.toLowerCase().trim();

    if (rawCat === 'dsa' || rawCat.includes('datastruc') || rawCat.includes('algorithm') || rawName.includes('dsa') || rawName.includes('data structure') || rawName.includes('algorithm') || rawName.includes('problem solving') || rawName.includes('recursion') || rawName.includes('tree') || rawName.includes('graph') || rawName.includes('heap') || rawName.includes('list')) {
      return 'DSA';
    }
    if (rawCat.includes('system design') || rawCat.includes('architecture') || rawName.includes('system design') || rawName.includes('scalability') || rawName.includes('distributed') || rawName.includes('architecture') || rawName.includes('microservice') || rawName.includes('load balance') || rawName.includes('shard')) {
      return 'System Design';
    }
    if (rawCat.includes('database') || rawCat.includes('sql') || rawCat.includes('dbms') || rawName.includes('database') || rawName.includes('sql') || rawName.includes('nosql') || rawName.includes('query') || rawName.includes('dbms') || rawName.includes('postgres') || rawName.includes('mysql') || rawName.includes('caching') || rawName.includes('redis') || rawName.includes('schema') || rawName.includes('index')) {
      return 'Database';
    }
    if (rawCat.includes('cloud') || rawCat.includes('azure') || rawCat.includes('aws') || rawName.includes('cloud') || rawName.includes('azure') || rawName.includes('aws') || rawName.includes('gcp') || rawName.includes('devops') || rawName.includes('pipeline') || rawName.includes('deploy') || rawName.includes('ci/cd') || rawName.includes('docker') || rawName.includes('kubernetes')) {
      return 'Cloud';
    }
    if (rawCat.includes('network') || rawName.includes('network') || rawName.includes('networking') || rawName.includes('cisco') || rawName.includes('protocol')) {
      return 'Networking';
    }
    if (rawCat.includes('operating system') || rawCat === 'os' || rawName.includes('operating system') || rawName === 'os' || rawName.includes('linux') || rawName.includes('unix') || rawName.includes('kernel') || rawName.includes('multithreading')) {
      return 'Operating Systems';
    }
    if (rawCat.includes('backend') || rawName.includes('backend') || rawName.includes('microservice') || rawName.includes('api') || rawName.includes('node.js') || rawName.includes('express')) {
      return 'Backend';
    }
    if (rawCat.includes('frontend') || rawName.includes('frontend') || rawName.includes('react') || rawName.includes('ui/ux') || rawName.includes('tailwind') || rawName.includes('css') || rawName.includes('html') || rawName.includes('web development')) {
      return 'Frontend';
    }
    if (rawCat.includes('communication') || rawCat.includes('soft') || rawCat.includes('behavior') || rawName.includes('communication') || rawName.includes('behavioral') || rawName.includes('english') || rawName.includes('interpersonal') || rawName.includes('soft skill') || rawName.includes('interview tips') || rawName.includes('aptitude') || rawName.includes('personality')) {
      return 'Communication';
    }
    if (rawCat.includes('programming') || rawCat.includes('language') || rawCat.includes('code') || rawName.includes('java') || rawName.includes('python') || rawName.includes('javascript') || rawName.includes('js') || rawName.includes('typescript') || rawName.includes('ts') || rawName.includes('c++') || rawName.includes('c#') || rawName.includes('oop') || rawName.includes('programming') || rawName.includes('scripting') || rawName.includes('syntax')) {
      return 'Programming';
    }
    
    return 'Domain Specific';
  };

  // Filter chips
  const filterCategories = [
    'All',
    'Programming',
    'DSA',
    'System Design',
    'Cloud',
    'Database',
    'Networking',
    'Operating Systems',
    'Backend',
    'Frontend',
    'Communication',
    'Domain Specific'
  ];

  // Load Company and Skills from Firestore with instant SVR (Stale-While-Revalidate)
  useEffect(() => {
    async function fetchSkillsAndCompany() {
      if (!companyId) return;
      
      const companySlug = companyId.toLowerCase().trim();
      
      // 1. Load instantly from local pre-seed data (0ms delay)
      const staticCompanies = getFullyFormedSeedCompanies();
      const localComp = staticCompanies.find(c => c.id === companySlug);
      let activeCompany: Company | null = null;
      if (localComp) {
        activeCompany = {
          id: localComp.id,
          name: localComp.name,
          category: localComp.category,
          description: localComp.description,
          logoUrl: localComp.logoUrl
        };
      }
      
      let initialSkills: CompanySkill[] = [];
      if (activeCompany) {
        initialSkills = getFullyFormedSeedCompanySkills([activeCompany]);
        // Sort skills systematically
        const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
        initialSkills.sort((a, b) => {
          const valA = importanceMap[a.importanceLevel] || 0;
          const valB = importanceMap[b.importanceLevel] || 0;
          if (valB !== valA) return valB - valA;
          return a.skillName.localeCompare(b.skillName);
        });
        
        setCompany(activeCompany);
        setSkills(initialSkills);
        setDocExists(true);
        setLoading(false); // Enable immediate screen render!
      } else {
        setLoading(true);
      }

      // 2. Fetch/revalidate from Firestore in background
      try {
        const companyDocRef = doc(db, 'companies', companySlug);
        const companySnapshot = await getDoc(companyDocRef);

        if (companySnapshot.exists()) {
          const dbComp = companySnapshot.data() as Company;
          activeCompany = {
            id: dbComp.id || companySlug,
            name: dbComp.name,
            category: dbComp.category,
            description: dbComp.description,
            logoUrl: dbComp.logoUrl,
            industry: dbComp.industry,
            difficulty: dbComp.difficulty
          };
          setCompany(activeCompany);
        }

        const docRef = doc(db, "company_skills", companySlug);
        const snapshot = await getDoc(docRef);

        let fetchedSkills: CompanySkill[] = [];
        let hasData = false;

        if (snapshot.exists()) {
          const docData = snapshot.data();
          const dbSkills = docData.skills || [];
          if (dbSkills.length > 0) {
            hasData = true;
            fetchedSkills = dbSkills.map((s: any, idx: number) => ({
              id: s.id || `${companySlug}-${idx}`,
              companyId: companySlug,
              skillName: s.name || s.skillName || "",
              category: s.category || "",
              description: s.description || "",
              importanceLevel: s.importance || s.importanceLevel || "Medium",
              learningResources: (s.learningResources || []).map((r: any) => ({ title: r.title || "Reference Guide", url: r.url || "" })),
              practiceResources: (s.practiceResources || []).map((r: any) => ({ title: r.title || "Exercise Sandbox", url: r.url || "" })),
              estimatedHours: s.estimatedHours || 35
            }));
          }
        }

        // Secondary fallback
        if (!hasData) {
          try {
            const { collection, query, where, getDocs } = await import('firebase/firestore');
            const skillsCol = collection(db, 'company_skills');
            const sq = query(skillsCol, where('companyId', '==', companySlug));
            const skillsSnapshot = await getDocs(sq);
            if (!skillsSnapshot.empty) {
              hasData = true;
              fetchedSkills = skillsSnapshot.docs.map(d => {
                const data = d.data();
                return {
                  id: d.id,
                  companyId: companySlug,
                  skillName: data.skillName || data.name || "",
                  category: data.category || "",
                  description: data.description || "",
                  importanceLevel: data.importanceLevel || data.importance || "Medium",
                  learningResources: (data.learningResources || []).map((r: any) => ({ title: r.title || "Reference Guide", url: r.url || "" })),
                  practiceResources: (data.practiceResources || []).map((r: any) => ({ title: r.title || "Exercise Sandbox", url: r.url || "" })),
                  estimatedHours: data.estimatedHours || 35
                };
              });
            }
          } catch (queryErr) {
            console.warn("Failed standard secondary query attempt:", queryErr);
          }
        }

        if (hasData && fetchedSkills.length > 0) {
          // Sort skills systematically
          const importanceMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
          fetchedSkills.sort((a, b) => {
            const valA = importanceMap[a.importanceLevel] || 0;
            const valB = importanceMap[b.importanceLevel] || 0;
            if (valB !== valA) return valB - valA;
            return a.skillName.localeCompare(b.skillName);
          });
          setSkills(fetchedSkills);
          setDocExists(true);
        }
      } catch (err: any) {
        console.warn('Firestore fetch failed, keeping local preseed skills:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchSkillsAndCompany();
  }, [companyId]);

  // Handle category mapping & query filtering
  const filteredSkillsList = skills.filter(skill => {
    const normCategory = getSkillCategory(skill.skillName, skill.category);
    
    const matchesSearch = 
      skill.skillName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || normCategory === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'Programming':
        return <Code className="w-3.5 h-3.5" />;
      case 'DSA':
        return <Award className="w-3.5 h-3.5" />;
      case 'System Design':
        return <Server className="w-3.5 h-3.5" />;
      case 'Cloud':
        return <Cloud className="w-3.5 h-3.5" />;
      case 'Database':
        return <Database className="w-3.5 h-3.5" />;
      case 'Networking':
        return <Network className="w-3.5 h-3.5" />;
      case 'Operating Systems':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'Backend':
        return <Server className="w-3.5 h-3.5" />;
      case 'Frontend':
        return <Layers className="w-3.5 h-3.5" />;
      case 'Communication':
        return <MessageSquare className="w-3.5 h-3.5" />;
      default:
        return <Briefcase className="w-3.5 h-3.5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen ambient-light-bg text-slate-900 dark:text-slate-100 flex flex-col md:flex-row" id="skills-catalog-loading">
        <StudentSidebar activeTab="companies" />
        <main className="flex-grow p-6 md:p-10 max-w-7xl overflow-y-auto">
          <div className="space-y-6 max-w-5xl mx-auto">
            {/* Skeletal Breadcrumb */}
            <div className="h-4 animate-shimmer rounded-full w-1/3 mb-2" />
            
            {/* Skeletal Header Banner */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="flex items-center space-x-5 w-full">
                <div className="w-14 h-14 rounded-2xl animate-shimmer shrink-0" />
                <div className="space-y-2 w-full max-w-md">
                  <div className="h-6 animate-shimmer rounded-lg w-3/4" />
                  <div className="h-4 animate-shimmer rounded-lg w-1/2" />
                </div>
              </div>
              <div className="h-14 animate-shimmer rounded-2xl w-32 shrink-0 hidden sm:block" />
            </div>

            {/* Skeletal Search Bar */}
            <div className="glass-panel rounded-2xl p-5 md:p-6 h-14" />

            {/* Skeletal Grid of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div key={idx} className="glass-card p-5 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="h-4 animate-shimmer rounded w-1/3" />
                    <div className="h-4 animate-shimmer rounded w-1/4" />
                  </div>
                  <div className="h-5 animate-shimmer rounded w-3/4" />
                  <div className="space-y-2">
                    <div className="h-3 animate-shimmer rounded" />
                    <div className="h-3 animate-shimmer rounded" />
                    <div className="h-3 animate-shimmer rounded w-5/6" />
                  </div>
                  <div className="h-8 animate-shimmer rounded-xl" />
                  <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                    <div className="h-8 animate-shimmer rounded-xl" />
                    <div className="h-8 animate-shimmer rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen ambient-light-bg flex animate-fade-in" id="skills-catalog-empty">
        <StudentSidebar activeTab="companies" />
        <div className="flex-grow p-8 flex items-center justify-center max-w-4xl mx-auto">
          <div className="glass-panel rounded-3xl p-8 md:p-10 max-w-md w-full flex flex-col items-center justify-center text-center space-y-6">
            <div className="bg-rose-500/10 dark:bg-rose-500/15 border border-rose-200/70 dark:border-rose-500/25 p-4 rounded-3xl">
              <AlertCircle className="w-12 h-12 text-rose-600 dark:text-rose-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-sans">Corporate Syllabus Unavailable</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed font-medium">
                We couldn't retrieve the list of system requirements or skills profiles for this corporate registry slug. An administrator needs to initialize this catalog manually.
              </p>
            </div>
            <button
              onClick={() => navigate('/companies')}
              className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Company Directories</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ambient-light-bg text-slate-900 dark:text-slate-100 flex flex-col md:flex-row" id="company-skills-master-layout">
      {/* Sidebar navigation */}
      <StudentSidebar activeTab="companies" />

      {/* Main Workspace Frame */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl overflow-y-auto" id="skills-page-workspace">
        <div className="space-y-6 max-w-5xl mx-auto">
          
          {/* Breadcrumb Navigation: Home → Companies → {Company Name} → Skills */}
          <nav className="flex flex-wrap items-center space-x-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400 select-none pb-2" aria-label="Breadcrumb Navigation" id="breadcrumb-navbar">
            <Link to="/student/dashboard" className="flex items-center hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap" id="bc-home-link">
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="ml-1">Home</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 shrink-0" />
            <Link to="/companies" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap" id="bc-companies-list">
              Companies
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 shrink-0" />
            <Link to={`/companies/${company.id}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap" id="bc-company-name">
              {company.name}
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600 shrink-0" />
            <span className="text-slate-900 dark:text-white font-sans font-bold whitespace-nowrap" id="bc-skills-active">
              Skills
            </span>
          </nav>

          {/* Company Brief Header */}
          <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6" id="skills-comp-header-banner">
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center bg-white/90 dark:bg-slate-800/90 p-2">
                <img
                  src={company.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80"}
                  referrerPolicy="no-referrer"
                  alt={company.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{company.name} Technical Skills</h1>
                  <span className="text-[9px] font-extrabold font-mono px-2 py-0.5 rounded-md tracking-wider border bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30 uppercase whitespace-nowrap shrink-0">
                    {company.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  Review hiring assessment skills benchmarks and preparation curriculum designed for {company.name}.
                </p>
              </div>
            </div>
            
            {/* Total required skills status block */}
            <div className="glass-inset px-4 py-3 rounded-2xl flex flex-col items-center justify-center shrink-0 min-w-[120px] text-center" id="stat-req-skills">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-sans tracking-tight tabular-nums">{skills.length}</span>
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">Total Required Skills</span>
            </div>
          </div>

          {/* Interactive Search & Filter Section */}
          <div className="glass-panel rounded-3xl p-5 md:p-6 space-y-4" id="skills-filter-section">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${company.name} specific tools, system definitions, design strategies, or keywords...`}
                className="glass-input w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-semibold"
                id="skills-search-input"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5" id="skill-category-filters">
              <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono mr-2 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Filters:</span>
              </span>
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wide cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategory === cat 
                      ? 'glass-btn-primary' 
                      : 'glass-btn-secondary text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  id={`filter-chip-${cat.toLowerCase().replace(' ', '-')}`}
                >
                  <span className="flex items-center space-x-1">
                    {cat !== 'All' && <span className="opacity-75 shrink-0">{getCategoryIcon(cat)}</span>}
                    <span>{cat}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Skills Grid: Responsive (1 column mobile, 2 tablet, 3 desktop) */}
          <div id="skills-listing-grid" className="animate-fade-in">
            {!docExists || skills.length === 0 ? (
              <div className="glass-panel rounded-3xl p-16 text-center space-y-4" id="empty-state-card">
                <HelpCircle className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white font-sans">No skills available for this company.</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed font-semibold">
                    No technical skills or preparation requirements have been seeded for this company profile yet.
                  </p>
                </div>
              </div>
            ) : filteredSkillsList.length === 0 ? (
              <div className="glass-panel rounded-3xl p-16 text-center space-y-4" id="empty-state-card">
                <HelpCircle className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">No matching skills found</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed font-medium">
                    We couldn't locate any listed skills matching "{searchQuery}" under the selected filter criteria.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="glass-btn-secondary px-4 py-2 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  id="btn-filters-reset"
                >
                  Reset Configuration Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSkillsList.map((skill, index) => {
                  const mappedCat = getSkillCategory(skill.skillName, skill.category);
                  return (
                    <div 
                      key={skill.id || index}
                      className="glass-card glass-card-interactive p-5 rounded-3xl flex flex-col justify-between relative overflow-hidden group"
                      id={`skill-card-${skill.id || index}`}
                    >
                      {/* Accent strip */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500/20 group-hover:bg-indigo-500 transition-all"></div>
                      
                      <div className="space-y-4 mt-1">
                        {/* Title and Category Badge */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded glass-inset text-slate-700 dark:text-slate-200 uppercase flex items-center space-x-1 whitespace-nowrap">
                              {getCategoryIcon(mappedCat)}
                              <span className="ml-1">{mappedCat}</span>
                            </span>
                            
                            <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border whitespace-nowrap shrink-0 ${
                              skill.importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-500/30' :
                              skill.importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30' :
                              'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30'
                            }`}>
                              {skill.importanceLevel} Importance
                            </span>
                          </div>
                          
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                            {skill.skillName}
                          </h3>
                        </div>

                        {/* Skill description */}
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium line-clamp-3">
                          {skill.description}
                        </p>

                        {/* Estimated learning hours */}
                        <div className="flex items-center space-x-2 glass-inset px-3 py-1.5 rounded-xl text-xs font-bold font-mono text-slate-700 dark:text-slate-200 w-full justify-center tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                          <span>Estimated Study: {skill.estimatedHours || 40} learning hours</span>
                        </div>
                      </div>

                      {/* Curated Resources Section */}
                      <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 space-y-4">
                        
                        {/* 5. Learning Resources Column */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-black uppercase font-mono text-indigo-600 dark:text-indigo-400 tracking-wider flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                            <span>Learning Resources</span>
                          </span>
                          {!skill.learningResources || skill.learningResources.length === 0 ? (
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
                          ) : (
                            <div className="space-y-1.5" id={`learning-resources-list-${index}`}>
                              {skill.learningResources.map((res, rIdx) => (
                                <a
                                  key={rIdx}
                                  href={res.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/res flex items-center justify-between glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-500/40 px-3 py-2 rounded-xl text-[11px] text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all font-bold"
                                  id={`link-learning-res-${index}-${rIdx}`}
                                >
                                  <div className="truncate pr-1.5 flex flex-col">
                                    <span className="truncate">{res.title}</span>
                                    {res.type && (
                                      <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-mono tracking-wide mt-0.5">
                                        Type: {res.type}
                                      </span>
                                    )}
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover/res:text-indigo-600 dark:group-hover/res:text-indigo-400 shrink-0 ml-1" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* 6. Practice Resources Column */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-black uppercase font-mono text-emerald-600 dark:text-emerald-400 tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                            <span>Practice Exercises</span>
                          </span>
                          {!skill.practiceResources || skill.practiceResources.length === 0 ? (
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
                          ) : (
                            <div className="space-y-1.5" id={`practice-resources-list-${index}`}>
                              {skill.practiceResources.map((res, rIdx) => (
                                <a
                                  key={rIdx}
                                  href={res.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/res flex items-center justify-between glass-inset hover:border-emerald-300/70 dark:hover:border-emerald-500/40 px-3 py-2 rounded-xl text-[11px] text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all font-bold"
                                  id={`link-practice-res-${index}-${rIdx}`}
                                >
                                  <div className="truncate pr-1.5 flex flex-col">
                                    <span className="truncate">{res.title}</span>
                                    {res.type && (
                                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono tracking-wide mt-0.5">
                                        Type: {res.type}
                                      </span>
                                    )}
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover/res:text-emerald-600 dark:group-hover/res:text-emerald-400 shrink-0 ml-1" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

