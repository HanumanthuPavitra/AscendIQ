import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Plus, Edit2, Trash2, Search, Check, Sparkles, Cpu, Award } from 'lucide-react';
import { getFullyFormedSeedCompanySkills, getResourcesAndHoursForSkill } from '../data/seedCompanySkills';
import { ConfirmDialog } from './GlassModal';

interface CompanyData {
  id: string;
  name: string;
}

interface SkillData {
  id: string;
  companyId: string;
  skillName: string;
  description: string;
  importanceLevel: 'High' | 'Medium' | 'Low';
  learningResources: any;
  practiceResources?: any;
  estimatedHours?: number;
}

export default function AdminSkillsTab() {
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCompFilter, setSelectedCompFilter] = useState('ALL');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formId, setFormId] = useState('');
  const [formCompanyId, setFormCompanyId] = useState('');
  const [formSkillName, setFormSkillName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formImportance, setFormImportance] = useState<'High' | 'Medium' | 'Low'>('High');
  const [formResources, setFormResources] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<SkillData | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Companies list
      const cSnap = await getDocs(query(collection(db, 'companies')));
      const companyList: CompanyData[] = [];
      cSnap.forEach(d => {
        companyList.push({ id: d.id, name: d.data().name });
      });

      // 2. Fetch Skills list
      const sSnap = await getDocs(query(collection(db, 'company_skills')));
      let skillList: SkillData[] = [];
      sSnap.forEach(d => {
        skillList.push({ id: d.id, ...d.data() } as SkillData);
      });

      // Fallback
      if (companyList.length === 0) {
        setCompanies([
          { id: 'google', name: 'Google' },
          { id: 'stripe', name: 'Stripe' },
          { id: 'meta', name: 'Meta' },
          { id: 'netflix', name: "Netflix" }
        ]);
      } else {
        setCompanies(companyList);
      }

      if (skillList.length === 0) {
        // Hydrate from seeds
        const seedCompaniesForSkills = companyList.length > 0 ? companyList.map(c => ({ ...c, difficulty: 'Medium', industry: 'Tech', description: '', techKeywords: [], stages: [], interviewTips: [], typicalQuestions: [] })) : [
          { id: 'google', name: 'Google', difficulty: 'Medium', industry: 'Tech', description: '', techKeywords: [], stages: [], interviewTips: [], typicalQuestions: [] },
          { id: 'stripe', name: 'Stripe', difficulty: 'Medium', industry: 'Tech', description: '', techKeywords: [], stages: [], interviewTips: [], typicalQuestions: [] }
        ];
        // @ts-ignore
        skillList = getFullyFormedSeedCompanySkills(seedCompaniesForSkills);
      }

      setSkills(skillList);
    } catch (err: any) {
      console.error(err);
      setError('Failed to sync skills database. Standard local profiles displayed.');
      // Offline fallback
      setCompanies([
        { id: 'google', name: 'Google' },
        { id: 'stripe', name: 'Stripe' },
        { id: 'meta', name: 'Meta' },
        { id: 'netflix', name: "Netflix" }
      ]);
      // @ts-ignore
      setSkills(getFullyFormedSeedCompanySkills([
        { id: 'google', name: 'Google' },
        { id: 'stripe', name: 'Stripe' }
      ]));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerSuccess = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleOpenCreate = () => {
    setIsEditing(false);
    setFormId('');
    setFormCompanyId(companies[0]?.id || 'google');
    setFormSkillName('');
    setFormDesc('');
    setFormImportance('High');
    setFormResources('');
    setShowForm(true);
  };

  const handleOpenEdit = (sk: any) => {
    setIsEditing(true);
    setFormId(sk.id);
    setFormCompanyId(sk.companyId);
    setFormSkillName(sk.skillName);
    setFormDesc(sk.description);
    setFormImportance(sk.importanceLevel);
    if (Array.isArray(sk.learningResources)) {
      setFormResources(sk.learningResources.map((r: any) => r.title).join(', '));
    } else {
      setFormResources(sk.learningResources || '');
    }
    setShowForm(true);
  };

  const handleDelete = (sk: SkillData) => {
    setDeleteTarget(sk);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const sk = deleteTarget;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'company_skills', sk.id));
      triggerSuccess(`Successfully deleted skill: ${sk.skillName}`);
      loadData();
    } catch (err: any) {
      console.error(err);
      setSkills(skills.filter(i => i.id !== sk.id));
      triggerSuccess(`Modified local slate representation for ${sk.skillName}`);
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formSkillName || !formDesc || !formCompanyId) {
      setError('Please specify the associated company, skill name, and key description.');
      return;
    }

    const finalId = formId || `${formCompanyId}-${formSkillName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

    // Under-the-hood structuring to support learningResources, practiceResources arrays and estimatedHours
    const structured = getResourcesAndHoursForSkill(formSkillName, formResources);

    const payload: SkillData = {
      id: finalId,
      companyId: formCompanyId,
      skillName: formSkillName,
      description: formDesc,
      importanceLevel: formImportance,
      learningResources: structured.learningResources,
      practiceResources: structured.practiceResources,
      estimatedHours: structured.estimatedHours
    };

    try {
      await setDoc(doc(db, 'company_skills', finalId), payload);
      triggerSuccess(`${isEditing ? 'Saved' : 'Created'} skill blueprint for ${formSkillName}`);
      setShowForm(false);
      loadData();
    } catch (err: any) {
      console.error(err);
      setError(`Write failed: ${err.message || err}`);
      // local update
      if (isEditing) {
        setSkills(skills.map(s => s.id === finalId ? payload : s));
      } else {
        setSkills([payload, ...skills]);
      }
      setShowForm(false);
    }
  };

  const filtered = skills.filter(sk => {
    const matchesSearch = sk.skillName.toLowerCase().includes(search.toLowerCase()) || sk.description.toLowerCase().includes(search.toLowerCase());
    const matchesComp = selectedCompFilter === 'ALL' || sk.companyId === selectedCompFilter;
    return matchesSearch && matchesComp;
  });

  return (
    <div className="space-y-6" id="admin-skills-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-700/60 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            Company Skill Matrix Directories
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Add skill gaps, curriculum dependencies, and guide priority indexes mapped per company platform.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 inline-flex items-center space-x-1.5 py-2 px-4 font-bold text-xs rounded-xl shadow-sm shadow-rose-600/20 cursor-pointer w-fit whitespace-nowrap shrink-0"
          id="btn-add-skill"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill gap Metric</span>
        </button>
      </div>

      {success && (
        <div className="glass-inset border-emerald-500/30 bg-emerald-500/10 p-3 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center space-x-2" id="skill-success">
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="glass-inset border-rose-500/30 bg-rose-500/10 p-3.5 rounded-xl text-rose-800 dark:text-rose-300 text-xs font-semibold animate-fade-in" id="skill-error">
          {error}
        </div>
      )}

      {/* FILTER SEARCH PANEL */}
      <div className="flex flex-col sm:flex-row items-center gap-4" id="skill-filter-panel">
        <div className="relative w-full sm:w-72">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search skill requirements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input block w-full pl-9 pr-4 py-2 rounded-xl text-xs"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">Filter Company:</span>
          <select
            value={selectedCompFilter}
            onChange={(e) => setSelectedCompFilter(e.target.value)}
            className="glass-input p-2 py-1.5 rounded-xl text-xs"
          >
            <option value="ALL">All Companies</option>
            {companies.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* DYNAMIC FORM */}
      {showForm && (
        <div className="glass-panel rounded-3xl p-6 max-w-xl text-left space-y-4" id="skill-form">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide border-b border-slate-200/70 dark:border-slate-700/60 pb-2">
            {isEditing ? `Modify Skill: ${formSkillName}` : 'Add New Skill Expectation'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Associated Business Hub</label>
                <select
                  value={formCompanyId}
                  onChange={(e) => setFormCompanyId(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                >
                  {companies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Skill Name Title</label>
                <input
                  type="text"
                  placeholder="e.g. Distributed Caching"
                  value={formSkillName}
                  onChange={(e) => setFormSkillName(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                  required
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-slate-600 dark:text-slate-300">Importance Rating Metric</label>
                <select
                  value={formImportance}
                  onChange={(e) => setFormImportance(e.target.value as any)}
                  className="glass-input block w-full sm:w-48 p-2.5 rounded-xl"
                >
                  <option value="High">High Priority Expectation</option>
                  <option value="Medium">Medium Baseline competency</option>
                  <option value="Low">Low auxiliary nice-to-have</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-600 dark:text-slate-300">Detailed Action/Explanation Gap Summary</label>
              <textarea
                placeholder="Explain the background knowledge requirements to successfully address this skill gap."
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                rows={3}
                className="glass-input block w-full p-2.5 rounded-xl"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-600 dark:text-slate-300">Educational Learning Resources (Freeform URLs or steps)</label>
              <textarea
                placeholder="e.g. 1. System Design Interview (Alex Xu) Vol 2&#10;2. Stripe Engineering Blog on distributed transactions"
                value={formResources}
                onChange={(e) => setFormResources(e.target.value)}
                rows={2}
                className="glass-input block w-full p-2.5 rounded-xl"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="glass-btn-secondary px-4 py-2 text-slate-700 dark:text-slate-200 rounded-xl font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 px-5 py-2 rounded-xl font-bold shadow-sm shadow-rose-600/20 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isEditing ? 'Commit Changes' : 'Publish Skill'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RENDER LIST */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 dark:text-slate-400 font-semibold text-xs">
          Syncing skills matrix...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="skill-rows-list">
          {filtered.length === 0 ? (
            <div className="glass-panel col-span-2 p-12 rounded-2xl text-center text-slate-500 dark:text-slate-400 font-medium text-xs">
              No skills match requirements.
            </div>
          ) : (
            filtered.map((sk) => {
              const compName = companies.find(c => c.id === sk.companyId)?.name || sk.companyId.toUpperCase();
              return (
                <div 
                  key={sk.id} 
                  className="glass-card glass-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between"
                  id={`skill-row-${sk.id}`}
                >
                  <div className="space-y-1.5 focus:outline-none">
                    <div className="flex items-center justify-between flex-wrap gap-1.5 pb-2 border-b border-slate-200/70 dark:border-slate-700/60">
                      <span className="glass-inset text-[10px] font-bold uppercase py-0.5 px-2 rounded-md text-slate-600 dark:text-slate-300 font-mono whitespace-nowrap shrink-0">
                        {compName}
                      </span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                        sk.importanceLevel === 'High' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20' :
                        sk.importanceLevel === 'Medium' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20' :
                        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20'
                      }`}>
                        {sk.importanceLevel} Priority
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white pt-1.5 font-sans tracking-tight">{sk.skillName}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal font-sans">{sk.description}</p>
                    
                    <div className="glass-inset p-2.5 rounded-xl mt-2.5 text-[11px] text-slate-700 dark:text-slate-200">
                      <strong className="block text-[9px] text-indigo-700 dark:text-indigo-300 uppercase tracking-wide font-mono mb-0.5">Assigned Syllabus Resources</strong>
                      <span className="whitespace-pre-wrap">
                        {Array.isArray(sk.learningResources)
                          ? sk.learningResources.map((r: any) => `• ${r.title} (${r.url})`).join('\n')
                          : sk.learningResources}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-4 mt-4 border-t border-slate-200/70 dark:border-slate-700/60">
                    <button
                      onClick={() => handleOpenEdit(sk)}
                      className="glass-btn-secondary inline-flex items-center space-x-1.5 py-1.5 px-2.5 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                      id={`btn-edit-sk-${sk.id}`}
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(sk)}
                      className="glass-btn-secondary !bg-rose-500/10 hover:!bg-rose-500/20 !border-rose-500/25 inline-flex items-center space-x-1.5 py-1.5 px-2.5 text-rose-700 dark:text-rose-300 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                      id={`btn-delete-sk-${sk.id}`}
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Skill Requirement?"
        description={
          deleteTarget
            ? `Are you sure you want to delete ${deleteTarget.skillName}?`
            : ''
        }
        confirmLabel="Delete Skill"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleting}
        id="confirm-delete-skill-dialog"
      />
    </div>
  );
}
