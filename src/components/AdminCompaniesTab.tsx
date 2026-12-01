import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Plus, Edit2, Trash2, Search, Sliders, Check, FileText, Sparkles, Building, Briefcase } from 'lucide-react';
import { getFullyFormedSeedCompanies } from '../data/seedCompanies';
import { ConfirmDialog } from './GlassModal';

interface CompanyData {
  id: string;
  name: string;
  category: 'Product-Based' | 'Service-Based' | 'Startup';
  description: string;
  logoUrl: string;
  hiringProcess: string;
  eligibilityCriteria: string;
}

export default function AdminCompaniesTab() {
  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formId, setFormId] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<'Product-Based' | 'Service-Based' | 'Startup'>('Product-Based');
  const [formDesc, setFormDesc] = useState('');
  const [formLogoUrl, setFormLogoUrl] = useState('');
  const [formHiring, setFormHiring] = useState('');
  const [formEligibility, setFormEligibility] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CompanyData | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'companies'));
      const snapshot = await getDocs(q);
      let list: CompanyData[] = [];
      snapshot.forEach(docSnap => {
        list.push({ id: docSnap.id, ...docSnap.data() } as CompanyData);
      });

      // If Firestore is empty, fallback to the predefined seed list to initialize
      if (list.length === 0) {
        list = getFullyFormedSeedCompanies();
      }
      setCompanies(list);
    } catch (err: any) {
      console.error(err);
      setError('Failed to fetch companies from Firestore. Operating in local sandbox view.');
      setCompanies(getFullyFormedSeedCompanies());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const triggerSuccess = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleOpenCreate = () => {
    setIsEditing(false);
    setFormId('');
    setFormName('');
    setFormCategory('Product-Based');
    setFormDesc('');
    setFormLogoUrl('');
    setFormHiring('');
    setFormEligibility('');
    setShowForm(true);
  };

  const handleOpenEdit = (comp: CompanyData) => {
    setIsEditing(true);
    setFormId(comp.id);
    setFormName(comp.name);
    setFormCategory(comp.category);
    setFormDesc(comp.description);
    setFormLogoUrl(comp.logoUrl);
    setFormHiring(comp.hiringProcess);
    setFormEligibility(comp.eligibilityCriteria);
    setShowForm(true);
  };

  const handleDelete = (comp: CompanyData) => {
    setDeleteTarget(comp);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const comp = deleteTarget;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'companies', comp.id));
      triggerSuccess(`Successfully deleted ${comp.name}`);
      fetchCompanies();
    } catch (err: any) {
      console.error(err);
      // Fallback local list modification
      setCompanies(companies.filter(c => c.id !== comp.id));
      triggerSuccess(`Modified local state representing ${comp.name} deletion.`);
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formName || !formDesc) {
      setError('Please specify company name and overview description.');
      return;
    }

    // Auto-generate safe slug ID if creating
    const finalId = formId || formName.toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/ /g, '-');

    const defaultBg = {
      "Product-Based": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60",
      "Service-Based": "https://images.unsplash.com/photo-1557683316-973673baf926?w=150&auto=format&fit=crop&q=60",
      "Startup": "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=150&auto=format&fit=crop&q=60"
    };

    const payload: CompanyData = {
      id: finalId,
      name: formName,
      category: formCategory,
      description: formDesc,
      logoUrl: formLogoUrl || defaultBg[formCategory],
      hiringProcess: formHiring || `1. Coding MCQ Assessment\n2. Dual Technical Algorithms Panel Rounds\n3. Leadership Alignment Sync`,
      eligibilityCriteria: formEligibility || `B.Tech/BE/MCA/MS or equivalent standard technical builder experience. 60%+ average academic ratio.`
    };

    try {
      await setDoc(doc(db, 'companies', finalId), payload);
      triggerSuccess(`${isEditing ? 'Updated' : 'Created'} company blueprint for ${formName}`);
      setShowForm(false);
      fetchCompanies();
    } catch (err: any) {
      console.error(err);
      setError(`Firestore write failed: ${err.message || err}. Saving to viewport session memory.`);
      // Update locally
      if (isEditing) {
        setCompanies(companies.map(c => c.id === finalId ? payload : c));
      } else {
        setCompanies([payload, ...companies]);
      }
      setShowForm(false);
    }
  };

  const filtered = companies.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6" id="admin-companies-tab">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-700/60 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            Corporate Profiles & Requirement Blueprints
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Configure partner information, target hiring phases, and student core eligibility metrics.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 inline-flex items-center space-x-1.5 py-2 px-4 font-bold text-xs rounded-xl shadow-sm shadow-rose-600/20 cursor-pointer w-fit whitespace-nowrap shrink-0"
          id="btn-add-company"
        >
          <Plus className="w-4 h-4" />
          <span>Add Company Blueprint</span>
        </button>
      </div>

      {success && (
        <div className="glass-inset border-emerald-500/30 bg-emerald-500/10 p-3.5 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center space-x-2" id="company-success">
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="glass-inset border-rose-500/30 bg-rose-500/10 p-3.5 rounded-xl text-rose-800 dark:text-rose-300 text-xs font-semibold" id="company-error">
          {error}
        </div>
      )}

      {/* FILTER SEARCH PANEL */}
      <div className="relative max-w-sm" id="company-search-box">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500 pointer-events-none">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Filter corporate blueprints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="glass-input block w-full pl-9 pr-4 py-2 rounded-xl text-xs"
        />
      </div>

      {/* DYNAMIC FORM */}
      {showForm && (
        <div className="glass-panel rounded-3xl p-6 max-w-2xl text-left space-y-4" id="company-form-container">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide border-b border-slate-200/70 dark:border-slate-700/60 pb-2">
            {isEditing ? `Modify ${formName} Parameters` : 'Create Corporate Instance'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Company Legal Name</label>
                <input
                  type="text"
                  placeholder="e.g. Netflix"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Namespace Identifier (ID)</label>
                <input
                  type="text"
                  placeholder="e.g. netflix (computed automatically if blank)"
                  value={formId}
                  onChange={(e) => setFormId(e.target.value.toLowerCase().replace(/ /g, '-'))}
                  disabled={isEditing}
                  className="glass-input block w-full p-2.5 rounded-xl font-mono text-slate-500 dark:text-slate-400 disabled:opacity-70"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Hiring Classification Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as any)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                >
                  <option value="Product-Based">Product-Based Juggernaut</option>
                  <option value="Service-Based">Service-Based Global Consultant</option>
                  <option value="Startup">High-Autonomy Tech Startup</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Corporate Logo URL</label>
                <input
                  type="text"
                  placeholder="https://unsplash.com/..."
                  value={formLogoUrl}
                  onChange={(e) => setFormLogoUrl(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-600 dark:text-slate-300">Company Overview Summary</label>
              <textarea
                placeholder="Briefly describe what the core products, industries, and system parameters represent."
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                rows={3}
                className="glass-input block w-full p-2.5 rounded-xl"
                required
              />
            </div>

            {/* COMPANY REQUIREMENTS INTEGRATIONS */}
            <div className="glass-inset rounded-xl p-4 space-y-4">
              <span className="text-xs text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" />
                Company Actionable Requirements
              </span>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Hiring Process Phases (one step per line)</label>
                <textarea
                  placeholder="1. Automated Resume Fit Matrix&#10;2. Technical Coding (2 Algorithmic Rounds)&#10;3. Management Evaluation Sync"
                  value={formHiring}
                  onChange={(e) => setFormHiring(e.target.value)}
                  rows={3}
                  className="glass-input block w-full p-2.5 rounded-xl font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-300">Academic & Technical Eligibility Criteria</label>
                <textarea
                  placeholder="e.g. B.Tech/MCA with no active academic backlogs. CGPA 7.0+ standard requirement."
                  value={formEligibility}
                  onChange={(e) => setFormEligibility(e.target.value)}
                  rows={2}
                  className="glass-input block w-full p-2.5 rounded-xl font-sans"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="glass-btn-secondary px-4 py-2 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 px-5 py-2 rounded-xl text-xs font-bold shadow-sm shadow-rose-600/20 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isEditing ? 'Commit Changes' : 'Publish Instance'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CORE GRID */}
      {loading ? (
        <div className="py-20 flex justify-center text-slate-500 dark:text-slate-400 text-xs font-semibold gap-2">
          <span>Retrieving corporate registry...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4" id="company-cards-list">
          {filtered.length === 0 ? (
            <div className="glass-panel p-10 rounded-2xl text-center text-slate-500 dark:text-slate-400 font-medium text-xs">
              No matching companies located in Firestore.
            </div>
          ) : (
            filtered.map((comp) => (
              <div 
                key={comp.id} 
                className="glass-card glass-card-interactive p-5 rounded-2xl text-left flex flex-col md:flex-row justify-between items-start gap-4"
                id={`admin-comp-row-${comp.id}`}
              >
                <div className="flex items-start space-x-4 w-full">
                  <img 
                    src={comp.logoUrl} 
                    alt={comp.name} 
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200/80 dark:border-slate-700/60 shadow-sm flex-shrink-0" 
                  />
                  <div className="space-y-1.5 max-w-xl flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{comp.name}</h4>
                      <span className="text-[9px] bg-rose-500/10 text-rose-700 dark:text-rose-300 font-mono font-bold px-2 py-0.5 rounded border border-rose-500/20 uppercase tracking-wide whitespace-nowrap shrink-0">
                        {comp.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">{comp.description}</p>
                    
                    {/* DETAILS DROPDOWN */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-[11px] text-slate-500 dark:text-slate-400 font-sans border-t border-slate-200/70 dark:border-slate-700/60 mt-2">
                      <div className="space-y-1">
                        <span className="font-bold uppercase tracking-wider block text-[9px] text-rose-600 dark:text-rose-400">Hiring Stages Process</span>
                        <div className="glass-inset text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed p-2.5 rounded-lg font-medium text-[10px]">
                          {comp.hiringProcess}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="font-bold uppercase tracking-wider block text-[9px] text-rose-600 dark:text-rose-400">Academic & Prep Eligibility</span>
                        <div className="glass-inset text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed p-2.5 rounded-lg font-medium text-[10px]">
                          {comp.eligibilityCriteria}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end gap-2 flex-shrink-0 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-200/70 dark:border-slate-700/60 justify-end">
                  <button
                    onClick={() => handleOpenEdit(comp)}
                    className="glass-btn-secondary inline-flex items-center space-x-1.5 py-1.5 px-3 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                    id={`btn-edit-${comp.id}`}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                  <button
                    onClick={() => handleDelete(comp)}
                    className="glass-btn-secondary !bg-rose-500/10 hover:!bg-rose-500/20 !border-rose-500/25 inline-flex items-center space-x-1.5 py-1.5 px-3 text-rose-700 dark:text-rose-300 text-xs font-bold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                    id={`btn-delete-${comp.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Company Blueprint?"
        description={
          deleteTarget
            ? `Are you absolutely sure you want to delete ${deleteTarget.name}? This will remove it from all candidate dashboard matrices.`
            : ''
        }
        confirmLabel="Delete Company"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleting}
        id="confirm-delete-company-dialog"
      />
    </div>
  );
}
