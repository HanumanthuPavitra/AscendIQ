import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import StudentSidebar from '../components/StudentSidebar';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { 
  Search, Star, Compass, AlertCircle, RefreshCw, 
  ChevronRight, Sparkles, Building, CheckCircle2, SlidersHorizontal 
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

export default function StudentCompanies() {
  const navigate = useNavigate();
  const { user, userProfile, updateProfile, authLoading, isMockMode } = useAuth();
  
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Product-Based' | 'Service-Based' | 'Startup'>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load companies
  useEffect(() => {
    async function loadCompanies() {
      if (authLoading || !user) return;
      if (isMockMode) {
        setCompanies(getFullyFormedSeedCompanies());
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const colRef = collection(db, 'companies');
        const snapshot = await getDocs(colRef);
        
        if (snapshot.empty) {
          setCompanies(getFullyFormedSeedCompanies());
        } else {
          const list = snapshot.docs.map(doc => doc.data() as Company);
          setCompanies(list.length > 0 ? list : getFullyFormedSeedCompanies());
        }
      } catch (err) {
        console.warn('Error loading companies from Firestore, falling back to local pre-seed catalog:', err);
        setCompanies(getFullyFormedSeedCompanies());
      } finally {
        setLoading(false);
      }
    }
    
    loadCompanies();
  }, [user, authLoading]);

  // Full-screen loader if auth is initializing
  if (authLoading) {
    return (
      <div className="min-h-screen ambient-light-bg flex items-center justify-center p-6" id="companies-full-screen-loader">
        <div className="glass-panel rounded-3xl px-8 py-7 flex flex-col items-center space-y-4">
          <RefreshCw className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-slate-700 dark:text-slate-300 font-sans font-semibold text-sm">Synchronizing corporate directory...</p>
        </div>
      </div>
    );
  }

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const toggleFavorite = async (e: React.MouseEvent, company: Company) => {
    e.stopPropagation(); // Prevent card navigation trigger
    if (!userProfile) return;
    
    triggerToast('Dream companies can only be updated from your Profile page.');
  };

  const isFavorite = (company: Company) => {
    const favorites = userProfile?.dreamCompanies || [];
    return favorites.some(fav => fav.toLowerCase() === company.name.toLowerCase());
  };

  // Filter and Search logic
  const filteredCompanies = companies.filter(company => {
    const matchesCategory = activeCategory === 'All' || company.category === activeCategory;
    const matchesSearch = 
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoryCounts = {
    All: companies.length,
    'Product-Based': companies.filter(c => c.category === 'Product-Based').length,
    'Service-Based': companies.filter(c => c.category === 'Service-Based').length,
    Startup: companies.filter(c => c.category === 'Startup').length,
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col md:flex-row relative ambient-light-bg">
      {/* Toast Notice Overlay */}
      {toastMessage && (
        <div className="glass-dropdown fixed top-5 right-5 z-50 text-slate-900 dark:text-white font-sans text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Background soft lighting bubble */}
      <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-indigo-500/7 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-sky-500/6 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Left Sidebar Menu */}
      <StudentSidebar activeTab="companies" />

      {/* Main Container */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl overflow-y-auto relative z-10" id="companies-workspace">
        <div className="space-y-8">
          
          {/* Header Panel */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200/70 dark:border-slate-800/80 pb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">Corporate Dossiers</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Explore tech targets, step-by-step interview blueprints, and custom qualifications filtered by sector.
              </p>
            </div>
            <div className="glass-pill flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-indigo-700 dark:text-indigo-300 shrink-0">
              <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="tabular-nums">{companies.length} Placed Catalog Nodes</span>
            </div>
          </div>

          {/* Filtering Control Bar */}
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2" id="category-filter-bar">
                {(['All', 'Product-Based', 'Service-Based', 'Startup'] as const).map(cat => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center space-x-2 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'glass-btn-primary'
                          : 'glass-btn-secondary text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono tabular-nums ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}>
                        {categoryCounts[cat]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Real-time Search Input */}
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search corporate brands or requirements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="glass-input w-full pl-10 pr-14 py-3 text-xs rounded-xl font-medium"
                  id="search-input-field"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="glass-btn-secondary absolute right-3 top-2 text-[10px] text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg font-bold cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Loader and Seeder Progress Bar */}
          {loading ? (
            <div className="min-h-[400px] glass-panel rounded-2xl p-12 flex flex-col items-center justify-center space-y-6 animate-fade-in">
              <RefreshCw className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <div className="text-center space-y-2">
                <h3 className="font-extrabold text-slate-900 dark:text-white tracking-tight text-base">Preparing AscendIQ Knowledge Base</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md leading-relaxed font-medium">
                  Retrieving corporate hiring pipelines and technical blueprints...
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Companies Grid Display */}
              {filteredCompanies.length === 0 ? (
                <div className="glass-panel p-12 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
                  <AlertCircle className="w-12 h-12 text-slate-400 dark:text-slate-500" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">No Matching Entries</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm">
                      We couldn't locate any companies matching "{searchQuery}" under "{activeCategory}". Try adjusting your filters.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                    }}
                    className="glass-btn-secondary text-xs text-indigo-700 dark:text-indigo-300 font-bold px-4 py-2 rounded-xl cursor-pointer"
                  >
                    Reset Active Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="companies-grid">
                  {filteredCompanies.map(company => {
                    const favorited = isFavorite(company);
                    return (
                      <div
                        key={company.id}
                        onClick={() => navigate(`/company/${company.id}`)}
                        className="glass-card glass-card-interactive rounded-2xl flex flex-col justify-between overflow-hidden cursor-pointer group"
                        id={`company-card-${company.id}`}
                      >
                        {/* Top banner / visual row */}
                        <div className="relative h-24 bg-gradient-to-br from-indigo-50/90 via-purple-50/80 to-blue-50/70 dark:from-indigo-950/60 dark:via-purple-950/40 dark:to-slate-900/60 overflow-hidden shrink-0 border-b border-indigo-200/50 dark:border-indigo-800/40">
                          <div className="absolute inset-0 bg-gradient-to-t from-indigo-100/30 dark:from-slate-950/40 via-transparent to-transparent"></div>
                          
                          {/* Favorite toggle overlay */}
                          <button
                            type="button"
                            onClick={(e) => toggleFavorite(e, company)}
                            className={`absolute top-3 right-3 p-2 rounded-xl border transition-all cursor-pointer ${
                              favorited
                                ? 'bg-amber-500 text-white border-amber-400 scale-110 shadow-xs'
                                : 'bg-white/80 dark:bg-slate-900/70 text-slate-500 dark:text-slate-300 border-slate-200/80 dark:border-slate-700/70 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:scale-105 shadow-2xs'
                            }`}
                            title={favorited ? 'Remove from targets' : 'Add to target companies'}
                          >
                            <Star className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
                          </button>

                          {/* Brand name and Badge overlay */}
                          <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end gap-2">
                            <h3 className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight truncate">
                              {company.name}
                            </h3>
                            <span className={`text-[9px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-md tracking-wider border backdrop-blur-sm shrink-0 ${
                              company.category === 'Product-Based' ? 'bg-blue-50/90 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700/60' :
                              company.category === 'Service-Based' ? 'bg-purple-50/90 text-purple-700 border-purple-200/80 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-700/60' :
                              'bg-emerald-50/90 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/60'
                            }`}>
                              {company.category}
                            </span>
                          </div>
                        </div>

                        {/* Description block */}
                        <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans line-clamp-3">
                            {company.description}
                          </p>

                          {/* Preview key metrics */}
                          <div className="border-t border-slate-200/60 dark:border-slate-800 pt-3 space-y-1 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                            <div className="flex justify-between gap-2">
                              <span className="font-mono text-slate-500 dark:text-slate-400">QUALIFICATION:</span>
                              <span className="text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{company.eligibilityCriteria.split('\n')[0]}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                              <span className="font-mono text-slate-500 dark:text-slate-400">ASSESSMENT:</span>
                              <span className="text-slate-800 dark:text-slate-200 truncate max-w-[150px]">{company.hiringProcess.split('\n')[0]}</span>
                            </div>
                          </div>
                        </div>

                        {/* Footer action */}
                        <div className="glass-inset border-x-0 border-b-0 px-5 py-3.5 flex justify-between items-center text-xs text-indigo-600 dark:text-indigo-400 font-bold group-hover:bg-indigo-50/40 dark:group-hover:bg-indigo-950/30 transition-colors">
                          <span className="flex items-center space-x-1.5">
                            <Building className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                            <span>Detailed Dossier</span>
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition-transform" />
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

        </div>
      </main>
    </div>
  );
}
