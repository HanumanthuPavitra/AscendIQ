import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Plus, Edit2, Trash2, Check, HelpCircle, Save, AlertCircle, RefreshCw, Filter } from 'lucide-react';
import { ConfirmDialog } from './GlassModal';

interface CompanyData {
  id: string;
  name: string;
}

export default function AdminMockTestsTab() {
  const [customQs, setCustomQs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form toggle states
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Form Fields
  const [formId, setFormId] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [category, setCategory] = useState('DSA');
  const [question, setQuestion] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [points, setPoints] = useState(10);

  // Preset target companies list
  const presetCompanies: CompanyData[] = [
    { id: 'google', name: 'Google' },
    { id: 'microsoft', name: 'Microsoft' },
    { id: 'stripe', name: 'Stripe' },
    { id: 'meta', name: 'Meta' },
    { id: 'amazon', name: 'Amazon' },
    { id: 'netflix', name: 'Netflix' },
    { id: 'apple', name: 'Apple' },
    { id: 'uber', name: 'Uber' }
  ];

  // MCQ Categories
  const categoriesList = ['Aptitude', 'DSA', 'Programming', 'CS Fundamentals', 'System Design', 'Company Specific'];

  // Load custom questions
  const loadCustomQuestions = async () => {
    setLoading(true);
    setError(null);
    let list: any[] = [];
    try {
      const qSnap = await getDocs(query(collection(db, 'mock_test_questions')));
      qSnap.forEach(d => {
        list.push({ id: d.id, ...d.data() });
      });
    } catch (err) {
      console.warn('Failed to load individual MCQ questions from Firestore, checking local storage fallback:', err);
    }

    // Load or sync from localStorage fallback keys
    const cachedPool = localStorage.getItem('ascendiq_custom_questions_pool');
    const cachedMock = localStorage.getItem('ascendiq_mock_questions');
    const cached = cachedPool || cachedMock;
    
    if (cached) {
      try {
        const localList = JSON.parse(cached);
        const mergedMap = new Map();
        // Prefer database records
        list.forEach(q => mergedMap.set(q.id, q));
        // Fill with local items
        localList.forEach((q: any) => {
          if (!mergedMap.has(q.id)) {
            mergedMap.set(q.id, q);
          }
        });
        list = Array.from(mergedMap.values());
      } catch (e) {
        console.warn('Local storage parse failure:', e);
      }
    }

    // Keep localStorage synchronized
    localStorage.setItem('ascendiq_custom_questions_pool', JSON.stringify(list));
    localStorage.setItem('ascendiq_mock_questions', JSON.stringify(list));

    setCustomQs(list);
    setLoading(false);
  };

  useEffect(() => {
    loadCustomQuestions();
  }, []);

  // Save/Create a Question
  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!question.trim()) {
      setError('Please provide a question statement.');
      return;
    }
    if (!opt0.trim() || !opt1.trim() || !opt2.trim() || !opt3.trim()) {
      setError('Please provide all 4 options for the student evaluation.');
      return;
    }
    if (!explanation.trim()) {
      setError('Please provide an explanation key (shown to the student after completing their exam).');
      return;
    }

    const finalId = formId || `custom-q-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const payload = {
      id: finalId,
      companyId: companyId || '', // Empty means universal / any company
      category,
      question: question.trim(),
      options: [opt0.trim(), opt1.trim(), opt2.trim(), opt3.trim()],
      correctAnswerIndex: Number(correctAnswerIndex),
      explanation: explanation.trim(),
      points: Number(points) || 10,
      updatedAt: new Date().toISOString()
    };

    try {
      // 1. Attempt Firestore save
      await setDoc(doc(db, 'mock_test_questions', finalId), payload);
    } catch (err: any) {
      console.warn('Firestore write bypassed or failed (running under mock mode):', err.message);
    }

    // 2. Guarantee local persistence for immediate hot updates in development/preview iframe
    const cached = localStorage.getItem('ascendiq_custom_questions_pool');
    let localList = cached ? JSON.parse(cached) : [];
    const idx = localList.findIndex((item: any) => item.id === finalId);
    if (idx > -1) {
      localList[idx] = payload;
    } else {
      localList.push(payload);
    }
    localStorage.setItem('ascendiq_custom_questions_pool', JSON.stringify(localList));
    localStorage.setItem('ascendiq_mock_questions', JSON.stringify(localList));

    // Reset Form & Show Success Message
    setSuccess(`${isEditing ? 'Updated' : 'Created'} MCQ Question successfully! This question will be automatically integrated into mock tests.`);
    resetForm();
    loadCustomQuestions();
  };

  // Open Edit Form
  const handleOpenEdit = (q: any) => {
    setFormId(q.id);
    setCompanyId(q.companyId || '');
    setCategory(q.category || 'DSA');
    setQuestion(q.question);
    setOpt0(q.options?.[0] || '');
    setOpt1(q.options?.[1] || '');
    setOpt2(q.options?.[2] || '');
    setOpt3(q.options?.[3] || '');
    setCorrectAnswerIndex(q.correctAnswerIndex ?? 0);
    setExplanation(q.explanation || '');
    setPoints(q.points || 10);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete Question
  const handleDelete = (id: string) => {
    setDeleteTargetId(id);
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;
    const id = deleteTargetId;
    setDeleting(true);
    setError(null);
    setSuccess(null);

    try {
      // 1. Delete from Firestore
      await deleteDoc(doc(db, 'mock_test_questions', id));
    } catch (err: any) {
      console.warn('Firestore delete bypassed or failed:', err.message);
    }

    // 2. Sync local storage
    const cached = localStorage.getItem('ascendiq_custom_questions_pool');
    if (cached) {
      let localList = JSON.parse(cached);
      localList = localList.filter((item: any) => item.id !== id);
      localStorage.setItem('ascendiq_custom_questions_pool', JSON.stringify(localList));
      localStorage.setItem('ascendiq_mock_questions', JSON.stringify(localList));
    }

    setSuccess('Successfully deleted MCQ question from pool.');
    setDeleting(false);
    setDeleteTargetId(null);
    loadCustomQuestions();
  };

  const resetForm = () => {
    setFormId('');
    setCompanyId('');
    setCategory('DSA');
    setQuestion('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setCorrectAnswerIndex(0);
    setExplanation('');
    setPoints(10);
    setIsEditing(false);
    setShowForm(false);
  };

  const alphabet = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6 text-left" id="admin-mock-tests-panel">
      
      {/* Overview Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/70 pb-5">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">Mock Exam MCQ Question Pool</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Publish MCQ questions that automatically merge into student evaluation sprint rounds.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
                setIsEditing(false);
              }
            }}
            className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 inline-flex items-center space-x-1.5 py-2 px-4 text-xs font-bold rounded-xl shadow-sm shadow-rose-600/20 cursor-pointer whitespace-nowrap shrink-0"
            id="btn-toggle-q-form"
          >
            <Plus className="w-4 h-4" />
            <span>{showForm ? 'Close Editor' : 'Publish MCQ Question'}</span>
          </button>

          <button
            onClick={loadCustomQuestions}
            className="p-2 glass-btn-secondary hover:border-rose-300/70 dark:hover:border-rose-500/40 rounded-xl text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
            title="Reload questions"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Success / Error Alerts */}
      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/30 rounded-2xl flex items-start space-x-2.5 text-xs text-emerald-800 dark:text-emerald-200 backdrop-blur-md" id="alert-success">
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-200/80 dark:border-rose-500/30 rounded-2xl flex items-start space-x-2.5 text-xs text-rose-800 dark:text-rose-200 backdrop-blur-md" id="alert-error">
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STREAMLINED CREATION / EDITION PANEL */}
      {showForm && (
        <div className="glass-panel rounded-3xl p-6 space-y-5 animate-fade-in" id="q-form-container">
          <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>{isEditing ? 'Edit MCQ Question' : 'Create New MCQ Question'}</span>
            </h3>
            <button onClick={resetForm} className="glass-btn-secondary px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer">
              Clear Form
            </button>
          </div>

          <form onSubmit={handleSaveQuestion} className="space-y-4 text-xs font-semibold">
            
            {/* Meta Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Company Selection */}
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-200">Company Target</label>
                <select
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                >
                  <option value="">Universal / Any Company</option>
                  {presetCompanies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-normal">
                  Associate this question with a specific company test sprint.
                </span>
              </div>

              {/* Question Category / Syllabus Type */}
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-200">Question Category / Topic</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="glass-input block w-full p-2.5 rounded-xl"
                >
                  {categoriesList.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-normal">
                  Helps classify the question concept.
                </span>
              </div>

              {/* Marks / Weight */}
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-200">Marks Points</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={points}
                  onChange={(e) => setPoints(Math.max(1, Number(e.target.value)))}
                  className="glass-input block w-full p-2.5 rounded-xl tabular-nums"
                  required
                />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-normal">
                  Weight of this question (defaults to 10 points).
                </span>
              </div>

            </div>

            {/* Question Prompt block */}
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-200">Question Prompt / Problem Statement</label>
              <textarea
                placeholder="Enter the question here. Keep it clear, concise, and focused on specific engineering or logical evaluation."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={3}
                className="glass-input block w-full p-3 rounded-xl font-sans"
                required
              />
            </div>

            {/* Options block (exactly 4 options) */}
            <div className="space-y-2">
              <label className="text-slate-700 dark:text-slate-200 block">Multiple Choice Options</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 glass-input rounded-xl px-3 py-1.5">
                    <span className="w-5 h-5 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center text-[10px] font-mono shrink-0">A</span>
                    <input
                      type="text"
                      placeholder="Option A value"
                      value={opt0}
                      onChange={(e) => setOpt0(e.target.value)}
                      className="block w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white text-xs font-semibold"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2 glass-input rounded-xl px-3 py-1.5">
                    <span className="w-5 h-5 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center text-[10px] font-mono shrink-0">B</span>
                    <input
                      type="text"
                      placeholder="Option B value"
                      value={opt1}
                      onChange={(e) => setOpt1(e.target.value)}
                      className="block w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white text-xs font-semibold"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2 glass-input rounded-xl px-3 py-1.5">
                    <span className="w-5 h-5 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center text-[10px] font-mono shrink-0">C</span>
                    <input
                      type="text"
                      placeholder="Option C value"
                      value={opt2}
                      onChange={(e) => setOpt2(e.target.value)}
                      className="block w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white text-xs font-semibold"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2 glass-input rounded-xl px-3 py-1.5">
                    <span className="w-5 h-5 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center text-[10px] font-mono shrink-0">D</span>
                    <input
                      type="text"
                      placeholder="Option D value"
                      value={opt3}
                      onChange={(e) => setOpt3(e.target.value)}
                      className="block w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white text-xs font-semibold"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Correct Choice Index Selector */}
            <div className="space-y-1.5">
              <label className="text-slate-700 dark:text-slate-200">Select Correct Answer</label>
              <select
                value={correctAnswerIndex}
                onChange={(e) => setCorrectAnswerIndex(Number(e.target.value))}
                className="glass-input block w-48 p-2.5 rounded-xl"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal block">
                The evaluation algorithm automatically grades submissions against this selection.
              </span>
            </div>

            {/* Detailed Explanation / Justification block */}
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-200">Detailed Explanation / Justification</label>
              <textarea
                placeholder="Describe the full step-by-step reasoning, formula derivation, or conceptual breakdown. This will be displayed in the last analysis page after submission of the exam so candidates can learn."
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                className="glass-input block w-full p-3 rounded-xl font-sans"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 glass-btn-secondary text-slate-700 dark:text-slate-200 rounded-xl font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="glass-btn-primary !bg-none bg-gradient-to-r from-rose-600 to-rose-700 inline-flex items-center space-x-1 px-5 py-2 rounded-xl shadow-sm shadow-rose-600/20 font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{isEditing ? 'Save Question' : 'Publish Question'}</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* QUESTIONS DIRECTORY LISTING */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200/70 dark:border-slate-800/70 pb-3 flex items-center space-x-2 tabular-nums">
          <Filter className="w-4 h-4 text-rose-500 dark:text-rose-400" />
          <span>Active Questions Pool ({customQs.length})</span>
        </h2>

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-2">
            <RefreshCw className="w-5 h-5 text-rose-600 dark:text-rose-400 animate-spin" />
            <p className="text-xs text-slate-500 dark:text-slate-400">Loading published question pool...</p>
          </div>
        ) : customQs.length === 0 ? (
          <div className="py-12 text-center text-slate-500 dark:text-slate-400 text-xs">
            No MCQ questions published yet. Click "Publish MCQ Question" to build your first evaluation block!
          </div>
        ) : (
          <div className="space-y-4">
            {customQs.map((q) => {
              const matchedCompany = presetCompanies.find(c => c.id === q.companyId)?.name || q.companyId || 'Universal / All Companies';
              return (
                <div key={q.id} className="glass-card glass-card-interactive p-5 rounded-2xl text-left space-y-3">
                  
                  {/* Badge & Meta Row */}
                  <div className="flex justify-between items-center flex-wrap gap-2 text-[10px] font-mono font-bold">
                    <div className="flex items-center space-x-2">
                      <span className="bg-rose-500/10 border border-rose-200/80 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 px-2 py-0.5 rounded uppercase">
                        {matchedCompany}
                      </span>
                      <span className="glass-inset text-slate-700 dark:text-slate-200 px-2 py-0.5 rounded uppercase">
                        {q.category || 'Core'}
                      </span>
                    </div>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      Weight: {q.points || 10} Marks
                    </span>
                  </div>

                  {/* Question Statement */}
                  <p className="text-sm font-bold text-slate-900 dark:text-white font-sans leading-relaxed">
                    {q.question}
                  </p>

                  {/* Options List Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {q.options?.map((opt: string, idx: number) => {
                      const isCorrect = idx === q.correctAnswerIndex;
                      return (
                        <div key={idx} className={`p-2.5 rounded-xl border flex items-center space-x-2 ${
                          isCorrect 
                            ? 'bg-emerald-500/10 border-emerald-300/70 dark:border-emerald-500/35 text-emerald-800 dark:text-emerald-200' 
                            : 'glass-inset text-slate-600 dark:text-slate-300 font-normal'
                        }`}>
                          <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold border shrink-0 ${
                            isCorrect 
                              ? 'bg-emerald-500/20 border-emerald-300/80 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300' 
                              : 'bg-slate-200/70 dark:bg-slate-800 border-slate-300/70 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                          }`}>
                            {alphabet[idx]}
                          </span>
                          <span className="truncate">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation Section */}
                  {q.explanation && (
                    <div className="glass-inset p-3.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-normal">
                      <span className="font-mono font-bold text-rose-700 dark:text-rose-300 block mb-1">EXPLANATION SOLUTION (Displayed after Exam submission):</span>
                      <p className="whitespace-pre-wrap">{q.explanation}</p>
                    </div>
                  )}

                  {/* Quick Edit / Delete Buttons */}
                  <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
                    <button
                      onClick={() => handleOpenEdit(q)}
                      className="inline-flex items-center space-x-1 py-1.5 px-3 glass-btn-secondary text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>Edit Question</span>
                    </button>
                    <button
                      onClick={() => handleDelete(q.id)}
                      className="glass-btn-secondary !bg-rose-500/10 hover:!bg-rose-500/20 !border-rose-500/25 inline-flex items-center space-x-1 py-1.5 px-3 text-rose-700 dark:text-rose-300 text-xs font-bold rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        onClose={() => {
          if (!deleting) setDeleteTargetId(null);
        }}
        onConfirm={confirmDelete}
        title="Delete MCQ Question?"
        description="Are you sure you want to delete this question? This action cannot be undone."
        confirmLabel="Delete Question"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleting}
        id="confirm-delete-mcq-dialog"
      />
    </div>
  );
}
