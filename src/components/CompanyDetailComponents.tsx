import React, { useState } from 'react';
import { ArrowLeft, Code, ChevronRight, Check, Trophy, ChevronDown, ChevronUp, BookOpen, AlertCircle, HelpCircle, GraduationCap, Link2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CompanySkill } from '../types';
import { InterviewQuestion } from '../data/seedInterviewQuestions';
import { GlassModal } from './GlassModal';

// -------------------------------------------------------------
// Type Definitions
// -------------------------------------------------------------
interface CompanyHeaderProps {
  name: string;
  category: string;
  logoUrl: string;
  description: string;
}

interface SkillsCardProps {
  skills: CompanySkill[];
  onViewAll: () => void;
}

interface InterviewQuestionsCardProps {
  questions: InterviewQuestion[];
  onViewQuestions: () => void;
}

interface SkillsModalProps {
  isOpen: boolean;
  onClose: () => void;
  skills: CompanySkill[];
}

interface QuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: InterviewQuestion[];
}

// -------------------------------------------------------------
// 1. CompanyHeader Component
// -------------------------------------------------------------
export function CompanyHeader({ name, category, logoUrl, description }: CompanyHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in" id="company-header-container">
      {/* Back button navigation */}
      <div>
        <button
          onClick={() => navigate('/companies')}
          className="glass-btn-secondary group hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer whitespace-nowrap shrink-0"
          id="back-to-catalog-btn"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Corporate Catalog</span>
        </button>
      </div>

      {/* Hero Header Card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 relative z-10">
          <div className="flex items-center space-x-4">
            {/* Brand Logo image */}
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-slate-200/80 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800">
              <img
                src={logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80"}
                referrerPolicy="no-referrer"
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">{name}</h1>
                <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-md tracking-wide mt-0.5 whitespace-nowrap shrink-0 ${
                  category === 'Product-Based' ? 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20' :
                  category === 'Service-Based' ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20' :
                  'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20'
                }`}>
                  {category}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Corporate Syllabus & Recruitment Pathway</p>
            </div>
          </div>
        </div>

        {/* Brand Bio */}
        <div className="border-t border-slate-200/70 dark:border-slate-700/60 pt-5 relative z-10">
          <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">Organization Profile</span>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans pt-1.5 font-medium">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. SkillsCard Component
// -------------------------------------------------------------
export function SkillsCard({ skills, onViewAll }: SkillsCardProps) {
  const topFiveSkills = skills.slice(0, 5);

  return (
    <div 
      className="glass-card glass-card-interactive rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full"
      id="skills-card-main"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-700/60 pb-4">
          <div className="flex items-center space-x-3">
            <span className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
              <Code className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-mono">Required Skills</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans font-medium">Core technical competency targets</p>
            </div>
          </div>
          <span className="glass-pill px-2.5 py-1 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold rounded-lg shrink-0 whitespace-nowrap tabular-nums">
            {skills.length} Total
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
          Understand core target domains, operational structures, and technical baseline criteria requested for candidate filtration.
        </p>

        {/* Top 5 Preview List */}
        <div className="space-y-3">
          <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono block">
            Top Skills Preview
          </span>
          {topFiveSkills.length === 0 ? (
            <p className="text-xs text-slate-400 dark:text-slate-500 italic">No skills listed for this company yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {topFiveSkills.map((skill, idx) => (
                <div 
                  key={skill.id || idx} 
                  className="glass-inset flex items-center space-x-2 p-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400/40 transition-colors"
                >
                  <span className="w-4 h-4 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0 text-[10px] font-bold tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="truncate">{skill.skillName}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200/70 dark:border-slate-700/60 mt-6">
        <button
          onClick={onViewAll}
          className="glass-btn-primary w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
          id="btn-view-all-skills"
        >
          <span>View All Skills</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. InterviewQuestionsCard Component
// -------------------------------------------------------------
export function InterviewQuestionsCard({ questions, onViewQuestions }: InterviewQuestionsCardProps) {
  // Helper to normalize and count questions in each target category
  const getCategoryCount = (groupName: string) => {
    return questions.filter(q => {
      const cat = q.category?.toLowerCase() || '';
      if (groupName === 'DSA') {
        return cat === 'dsa';
      }
      if (groupName === 'Technical') {
        return ['programming', 'databases', 'operating systems', 'computer networks', 'company specific'].includes(cat) || (!['dsa', 'system design', 'behavioral', 'hr questions'].includes(cat));
      }
      if (groupName === 'System Design') {
        return cat === 'system design';
      }
      if (groupName === 'Behavioral') {
        return cat === 'behavioral';
      }
      if (groupName === 'HR') {
        return cat.includes('hr') || cat.includes('human');
      }
      return false;
    }).length;
  };

  const categoriesToShow = [
    { name: 'DSA', desc: 'Algorithms & Structures' },
    { name: 'Technical', desc: 'Syllabus Core & Concepts' },
    { name: 'System Design', desc: 'Scalable System Scopes' },
    { name: 'Behavioral', desc: 'Leadership & Situations' },
    { name: 'HR', desc: 'Cultural Fit & Identity' }
  ];

  return (
    <div 
      className="glass-card glass-card-interactive rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full"
      id="interview-questions-card-main"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-700/60 pb-4">
          <div className="flex items-center space-x-3">
            <span className="p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 rounded-xl shrink-0">
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-mono">Interview Questions</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans font-medium">Reconstruction of curated live assessments</p>
            </div>
          </div>
          <span className="glass-pill px-2.5 py-1 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold rounded-lg shrink-0 whitespace-nowrap tabular-nums">
            {questions.length} Items
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
          Tune preparation strategies targeting dynamic corporate guidelines and highly typical mock test queries.
        </p>

        {/* Categories checklist preview */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono block">
            Available Categories
          </span>
          <div className="space-y-1.5">
            {categoriesToShow.map((catSpec) => {
              const count = getCategoryCount(catSpec.name);
              return (
                <div 
                  key={catSpec.name} 
                  className="glass-inset flex items-center justify-between p-2.5 rounded-xl hover:border-indigo-400/30 transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{catSpec.name}</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 font-medium truncate">{catSpec.desc}</p>
                  </div>
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 tabular-nums ${
                    count > 0 ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20' : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {count} {count === 1 ? 'Q' : 'Qs'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200/70 dark:border-slate-700/60 mt-6">
        <button
          onClick={onViewQuestions}
          className="glass-btn-primary w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 cursor-pointer whitespace-nowrap shrink-0"
          id="btn-view-questions"
        >
          <span>View Questions</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. SkillsModal Component
// -------------------------------------------------------------
export function SkillsModal({ isOpen, onClose, skills }: SkillsModalProps) {
  return (
    <GlassModal
      isOpen={isOpen}
      onClose={onClose}
      title="Enterprise Assessment Syllabus"
      subtitle={`Detailed listing of ${skills.length} target skill sets`}
      icon={<GraduationCap className="w-5 h-5" />}
      iconTone="indigo"
      maxWidth="3xl"
      id="skills-modal-overlay"
      bodyClassName="p-6 md:p-8 space-y-6"
      footer={
        <div className="text-center">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-primary px-6 py-2.5 text-xs font-bold rounded-xl cursor-pointer whitespace-nowrap shrink-0"
          >
            Close Syllabus
          </button>
        </div>
      }
    >
      {skills.length === 0 ? (
        <div className="text-center py-12 space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">No skills syllabus entries parsed for this firm.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {skills.map((skill, idx) => (
            <div 
              key={skill.id || idx}
              className="glass-inset hover:border-indigo-400/40 p-5 rounded-xl transition-all space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-700/60 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 font-mono tabular-nums">0{idx + 1}.</span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">{skill.skillName}</span>
                </div>
                <span className={`text-[9px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                  skill.importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20' :
                  skill.importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20' :
                  'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20'
                }`}>
                  {skill.importanceLevel} Importance
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans pr-1">
                {skill.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Learning Resources */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-extrabold uppercase font-mono text-indigo-700 dark:text-indigo-300 tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Learning Resources</span>
                  </span>
                  {!skill.learningResources || skill.learningResources.length === 0 ? (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {skill.learningResources.map((res, rIdx) => (
                        <a
                          key={rIdx}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-card flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 dark:text-slate-200 hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-400/40 transition-all font-semibold"
                        >
                          <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{res.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Practice Resources */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-extrabold uppercase font-mono text-emerald-700 dark:text-emerald-300 tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Practice Resources</span>
                  </span>
                  {!skill.practiceResources || skill.practiceResources.length === 0 ? (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pl-1">No resources available yet.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {skill.practiceResources.map((res, rIdx) => (
                        <a
                          key={rIdx}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-card flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-400/40 transition-all font-semibold"
                        >
                          <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{res.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </GlassModal>
  );
}

// -------------------------------------------------------------
// 5. QuestionsModal Component
// -------------------------------------------------------------
export function QuestionsModal({ isOpen, onClose, questions }: QuestionsModalProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  // Standard category display groups
  const categories = ['DSA', 'Technical', 'System Design', 'Behavioral', 'HR'];

  const getQuestionsByCategory = (catName: string) => {
    return questions.filter(q => {
      const cat = q.category?.toLowerCase() || '';
      if (catName === 'DSA') {
        return cat === 'dsa';
      }
      if (catName === 'Technical') {
        return ['programming', 'databases', 'operating systems', 'computer networks', 'company specific'].includes(cat) || (!['dsa', 'system design', 'behavioral', 'hr questions'].includes(cat));
      }
      if (catName === 'System Design') {
        return cat === 'system design';
      }
      if (catName === 'Behavioral') {
        return cat === 'behavioral';
      }
      if (catName === 'HR') {
        return cat.includes('hr') || cat.includes('human');
      }
      return false;
    });
  };

  return (
    <GlassModal
      isOpen={isOpen}
      onClose={onClose}
      title="Predefined Interview Q&As"
      subtitle="Dynamic accordion bank categorized for preparation"
      icon={<Trophy className="w-5 h-5" />}
      iconTone="amber"
      maxWidth="3xl"
      id="questions-modal-overlay"
      bodyClassName="p-6 md:p-8 space-y-6"
      footer={
        <div className="text-center">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-primary px-6 py-2.5 text-xs font-bold rounded-xl cursor-pointer whitespace-nowrap shrink-0"
          >
            Close Questions
          </button>
        </div>
      }
    >
      {questions.length === 0 ? (
        <div className="text-center py-12 space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto" />
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">No interview questions loaded for this company profile.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map(cat => {
            const catQuestions = getQuestionsByCategory(cat);
            if (catQuestions.length === 0) return null;

            return (
              <div key={cat} className="space-y-3.5" id={`category-sec-${cat.toLowerCase()}`}>
                <div className="flex items-center space-x-2 border-b border-slate-200/70 dark:border-slate-700/60 pb-2">
                  <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-100 uppercase tracking-widest font-mono">
                    {cat} <span className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">({catQuestions.length})</span>
                  </h4>
                </div>

                <div className="space-y-2">
                  {catQuestions.map((q, qIdx) => {
                    const isExpanded = expandedId === q.id;
                    return (
                      <div 
                        key={q.id || qIdx}
                        className={`glass-card rounded-xl overflow-hidden transition-all duration-200 ${
                          isExpanded ? 'border-indigo-400/50 dark:border-indigo-500/40' : ''
                        }`}
                      >
                        {/* Accordion Header */}
                        <button
                          onClick={() => toggleExpand(q.id)}
                          className="w-full text-left p-4 flex items-start justify-between gap-4 cursor-pointer bg-transparent"
                        >
                          <div className="flex items-start space-x-3 pr-2">
                            <span className="text-[10.5px] font-mono text-indigo-700 dark:text-indigo-300 font-extrabold mt-0.5 tabular-nums">
                              0{qIdx + 1}.
                            </span>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-relaxed font-sans">
                              {q.question}
                            </span>
                          </div>
                          <span className="mt-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors shrink-0">
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </button>

                        {/* Accordion Expanded Panel Content */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.15 }}
                              className="border-t border-slate-200/70 dark:border-slate-700/60 bg-slate-50/40 dark:bg-slate-900/40"
                            >
                              <div className="p-4 md:p-5 space-y-4">
                                <div className="space-y-1.5">
                                  <span className="text-[9.5px] font-extrabold uppercase font-mono text-indigo-700 dark:text-indigo-300 tracking-wider flex items-center gap-1.5">
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>Model Answer</span>
                                  </span>
                                  <div className="glass-inset p-4 rounded-xl text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-sans font-medium">
                                    {q.answer}
                                  </div>
                                </div>

                                {q.explanation && (
                                  <div className="space-y-1.5">
                                    <span className="text-[9.5px] font-extrabold uppercase font-mono text-emerald-700 dark:text-emerald-300 tracking-wider flex items-center gap-1.5">
                                      <HelpCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                      <span>Conceptual Explanation & Complexity</span>
                                    </span>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed pl-1 font-sans font-medium">
                                      {q.explanation}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </GlassModal>
  );
}
