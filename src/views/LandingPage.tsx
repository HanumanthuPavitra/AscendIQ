import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, Sparkles, FileText, Compass, MessageSquare, Briefcase, 
  Search, Share2, CreditCard, Tv, Terminal, CheckCircle2, ChevronRight, BarChart3, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { COMPANIES_DATA } from '../data/companies';
import Navbar from '../components/Navbar';
import useTitle from '../hooks/useTitle';

export default function LandingPage() {
  const navigate = useNavigate();
  useTitle('Ecosystem for Career Excellence');


  // Scroll handler for matching sections
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Select dynamic Lucide Icon based on profile description
  const renderCompanyIcon = (logoName: string) => {
    switch (logoName) {
      case 'Search': return <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Tv': return <Tv className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      default: return <Briefcase className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  // Helper to color-code difficulty
  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'Hard': return 'bg-rose-50/90 text-rose-700 border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/50';
      case 'Medium': return 'bg-amber-50/90 text-amber-700 border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50';
      default: return 'bg-emerald-50/90 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50';
    }
  };

  // Handle CTA routing
  const handleCompanyClick = () => {
    navigate('/student/login');
  };

  return (
    <div className="min-h-screen ambient-light-bg text-slate-800 dark:text-slate-100 overflow-x-hidden relative">
      <Navbar onScrollToSection={scrollToSection} />

      {/* Subtle Ambient Background Washes */}
      <div className="absolute top-0 left-1/4 w-[560px] h-[560px] bg-indigo-500/8 dark:bg-indigo-600/20 rounded-full filter blur-[120px] pointer-events-none -translate-y-1/2"></div>
      <div className="absolute top-[50vh] right-[5%] w-[480px] h-[480px] bg-sky-500/6 dark:bg-sky-600/15 rounded-full filter blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[120vh] left-[10%] w-[520px] h-[520px] bg-indigo-500/7 dark:bg-violet-800/18 rounded-full filter blur-[130px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Glow pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 glass-pill px-4 py-1.5 rounded-full mb-8 cursor-pointer shadow-xs hover:shadow-md hover:border-indigo-300/70 dark:hover:border-indigo-600/50 transition-all"
          onClick={() => navigate('/auth')}
          id="hero-announcement"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="text-xs font-semibold tracking-wide text-slate-800 dark:text-indigo-200">
            Powered by Gemini 3.5 AI Engines
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-5xl leading-[1.08] mb-6"
          id="hero-title"
        >
          Land Your Dream Job with <span className="text-bg-gradient-color font-extrabold">AI-Powered Preparation</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed mb-10"
          id="hero-subtitle"
        >
          Upload your resume, discover skill gaps, and prepare for your dream companies with automated blueprints and instant interview feedback.
        </motion.p>

        {/* Hero Actions */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md"
        >
          <button 
            onClick={() => navigate('/auth')}
            className="glass-btn-primary w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl cursor-pointer whitespace-nowrap"
            id="hero-btn-getstarted"
          >
            Get Started
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
          <button 
            onClick={() => scrollToSection('companies')}
            className="glass-btn-secondary w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-2xl cursor-pointer whitespace-nowrap"
            id="hero-btn-explore"
          >
            Explore Companies
          </button>
        </motion.div>

        {/* Mini Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-5xl mt-16 rounded-3xl glass-panel p-2.5"
          id="hero-preview"
        >
          <div className="glass-inset bg-gradient-to-br from-white/75 via-indigo-50/40 to-sky-50/35 dark:from-slate-900/75 dark:via-indigo-950/30 dark:to-slate-900/60 rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center text-left">
            <div className="flex-1 space-y-4">
              <div className="flex items-center space-x-2 bg-indigo-50/85 border border-indigo-200/70 px-3 py-1 rounded-xl text-xs font-bold text-indigo-700 w-fit dark:bg-indigo-950/50 dark:border-indigo-800/50 dark:text-indigo-300">
                <Terminal className="w-3.5 h-3.5" />
                <span>AscendIQ Intelligence Engine</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-sans text-slate-900 dark:text-white tracking-tight">Interactive AI Resume Scan</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Our Gemini engine automatically extracts matching benchmarks, highlights your critical missing competencies, and maps out a week-by-week learning roadmap customized to your chosen tech firm.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Instant Gap Scoring</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Live Mock Code Tests</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">STAR Method Analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Recruiter Dashboards</span>
                </div>
              </div>
            </div>
            {/* Mock Visual Graph */}
            <div className="w-full md:w-80 glass-card p-5 rounded-2xl space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-500 mb-2 border-b border-slate-200/70 pb-2 dark:border-slate-800/70">
                <span className="font-extrabold text-[10px] tracking-wider text-slate-600 dark:text-slate-400">BENCHMARK ANALYSIS</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">READY</span>
              </div>
              <div className="space-y-3 tabular-nums">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-700 dark:text-slate-300 font-sans font-medium">Target Fit (Stripe - Senior)</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">82%</span>
                  </div>
                  <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[82%] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-700 dark:text-slate-300 font-sans font-medium">Algorithms & Complexity</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">90%</span>
                  </div>
                  <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 dark:bg-indigo-500 h-full w-[90%] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-700 dark:text-slate-300 font-sans font-medium">Pragmatic API Integration</span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">45%</span>
                  </div>
                  <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full w-[45%] rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-indigo-50/75 dark:bg-indigo-950/40 rounded-xl border border-indigo-200/60 dark:border-indigo-800/50 text-indigo-950 dark:text-indigo-200 text-[11px] leading-relaxed font-sans">
                <strong>Gemini Tip:</strong> Stripe API integration tests require explicit attention to idempotency.
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Catalog Section */}
      <section id="features" className="py-24 border-t border-slate-200/70 dark:border-slate-800/70 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Accelerated Blueprints Designed for Tech Aspirants
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Stop guessing what recruiters want. AscendIQ breaks down candidate criteria through tailored, AI-informed workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-card glass-card-interactive p-8 rounded-3xl flex flex-col space-y-4" id="feature-card-1">
            <div className="w-12 h-12 bg-indigo-50/80 dark:bg-indigo-950/50 rounded-2xl border border-indigo-200/60 dark:border-indigo-800/50 flex items-center justify-center shadow-xs">
              <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900 dark:text-white">AI-Powered Resume Auditor</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">
              Upload your resume as a text copy or file to parse matching indexes instantly. Match text parameters against current corporate expectations.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card glass-card-interactive p-8 rounded-3xl flex flex-col space-y-4" id="feature-card-2">
            <div className="w-12 h-12 bg-indigo-50/80 dark:bg-indigo-950/50 rounded-2xl border border-indigo-200/60 dark:border-indigo-800/50 flex items-center justify-center shadow-xs">
              <MessageSquare className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900 dark:text-white">Adaptive Interactive Coach</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">
              Take simulated live mock assessments. Get rated instantly with customized critiques, structural edits, and exemplary sample answers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card glass-card-interactive p-8 rounded-3xl flex flex-col space-y-4" id="feature-card-3">
            <div className="w-12 h-12 bg-indigo-50/80 dark:bg-indigo-950/50 rounded-2xl border border-indigo-200/60 dark:border-indigo-800/50 flex items-center justify-center shadow-xs">
              <Compass className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900 dark:text-white">Company Target Dossiers</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">
              Review exclusive interview directories, stages, difficulty benchmarks, and helpful guidelines tailored to major tech organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Companies Exploration Matrix */}
      <section id="companies" className="py-24 border-t border-slate-200/60 dark:border-slate-800/70 bg-white/45 dark:bg-slate-950/35 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
                Explore Top Destination Companies
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                Understand the specific interview steps, custom stacks, and technical filters employed by top engineering organizations.
              </p>
            </div>
            <button 
              onClick={() => navigate('/auth')}
              className="mt-6 md:mt-0 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center space-x-1 hover:underline cursor-pointer whitespace-nowrap"
              id="btn-all-companies"
            >
              <span>Unlock all prep dossiers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANIES_DATA.map((company) => (
              <div 
                key={company.id}
                className="glass-card glass-card-interactive p-6 rounded-3xl flex flex-col space-y-5 group"
                id={`company-card-${company.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="p-2.5 bg-indigo-50/80 dark:bg-indigo-950/50 rounded-2xl border border-indigo-200/60 dark:border-indigo-800/50 shadow-2xs">
                    {renderCompanyIcon(company.logo)}
                  </div>
                  <span className={`text-[10px] font-extrabold tracking-wider px-2.5 py-1 rounded-xl border ${
                    getDifficultyBadge(company.difficulty)
                  }`}>
                    {company.difficulty.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                    {company.name}
                  </h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold font-sans mt-0.5">{company.industry}</p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed flex-grow font-sans">
                  {company.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {company.techKeywords.slice(0, 3).map((kw, i) => (
                    <span key={i} className="glass-inset text-[10px] text-slate-700 dark:text-slate-200 px-2.5 py-0.5 rounded-lg font-bold">
                      {kw}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={handleCompanyClick}
                  className="glass-btn-secondary w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-bold rounded-xl text-indigo-700 dark:text-indigo-200 hover:!bg-indigo-600 hover:!text-white hover:!border-indigo-600 cursor-pointer"
                  id={`btn-prep-${company.id}`}
                >
                  Start Preparation Dossier
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety / Compliance Banner */}
      <section className="py-12 border-t border-slate-200/60 dark:border-slate-800/70 bg-white/50 dark:bg-slate-950/45 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-slate-600 dark:text-slate-300 text-xs">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
            <p className="leading-relaxed max-w-lg text-slate-600 dark:text-slate-300 font-sans">
              AscendIQ maintains absolute confidentiality. Resume texts are processed live for analysis and are never cached permanently.
            </p>
          </div>
          <div className="flex items-center space-x-2.5 font-mono text-[10px] glass-pill px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-indigo-700 dark:text-indigo-300 font-bold tracking-wider">SYSTEM ENGINES: ACTIVE</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-xs text-slate-500 dark:text-slate-400 max-w-7xl mx-auto px-4 border-t border-slate-200/60 dark:border-slate-800/70">
        <p>&copy; {new Date().getFullYear()} AscendIQ. Engineered for AI-informed career coaching.</p>
      </footer>
    </div>
  );
}
