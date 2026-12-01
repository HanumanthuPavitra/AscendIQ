import React, { useState, useEffect } from 'react';
import { Clock, ShieldAlert, ArrowLeft, ArrowRight, CheckSquare, Trash2, Milestone, ChevronRight, HelpCircle } from 'lucide-react';
import { MockTest, MCQQuestion } from '../data/seedMockTests';
import { ConfirmDialog } from './GlassModal';

interface TestRunningConsoleProps {
  test: MockTest;
  userId: string;
  onCancel: () => void;
  onSubmit: (finalAnswers: Record<string, number>, timeTakenSeconds: number) => void;
}

export default function TestRunningConsole({ test, userId, onCancel, onSubmit }: TestRunningConsoleProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState<number>(test.duration * 60); // duration is in minutes
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);
  
  const draftKey = `ascendiq_test_draft_${userId}_${test.id}`;

  // 1. Restore answers from localStorage on mount
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        setAnswers(JSON.parse(savedDraft));
      }
    } catch (e) {
      console.error('Error loading saved test draft:', e);
    }
  }, [draftKey]);

  // 2. Countdown timer loop
  useEffect(() => {
    if (timeLeft <= 0) {
      // Auto-submit immediately once timer runs down
      handleFinalSubmit(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // 3. Save answers draft to localStorage on change
  const handleSelectAnswer = (questionId: string, optionIdx: number) => {
    const updatedAnswers = {
      ...answers,
      [questionId]: optionIdx
    };
    setAnswers(updatedAnswers);
    try {
      localStorage.setItem(draftKey, JSON.stringify(updatedAnswers));
    } catch (e) {
      console.error('Error writing answers to drafts:', e);
    }
  };

  const handleClearAnswer = (questionId: string) => {
    const updatedAnswers = { ...answers };
    delete updatedAnswers[questionId];
    setAnswers(updatedAnswers);
    try {
      localStorage.setItem(draftKey, JSON.stringify(updatedAnswers));
    } catch (e) {
      console.error('Error updating cache:', e);
    }
  };

  // 4. Submit test results handler
  const handleFinalSubmit = (forcedTimeout = false) => {
    // Delete drafts on successful termination
    try {
      localStorage.removeItem(draftKey);
    } catch (e) {
      console.error(e);
    }
    const timeTaken = (test.duration * 60) - timeLeft;
    onSubmit(answers, Math.max(1, timeTaken));
  };

  // Convert time to standard dynamic reading notation MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion: MCQQuestion = test.questions[currentIdx];
  const totalQuestions = test.questions.length;
  const isTimeCritical = timeLeft < 120; // less than 2 minutes

  return (
    <div className="ambient-light-bg text-slate-900 dark:text-slate-100 min-h-screen flex flex-col relative overflow-hidden font-sans" id="test-console-portal">
      {/* Dynamic light accent */}
      <div className="absolute top-0 right-1/3 w-[320px] h-[320px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full filter blur-[110px] pointer-events-none"></div>

      {/* Header bar */}
      <header className="glass-nav px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0 z-10 sticky top-0">
        <div className="flex items-center space-x-3">
          <button 
            type="button"
            onClick={onCancel}
            className="glass-btn-secondary py-1.5 px-3 text-xs rounded-lg font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            id="btn-quit-test"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quit Test
          </button>
          <div className="block">
            <span className="text-[10px] uppercase font-mono font-black text-rose-700 dark:text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-200/80 dark:border-rose-500/30">Assessment Engine</span>
            <h2 className="text-sm md:text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-none mt-1">{test.title}</h2>
          </div>
        </div>

        {/* Real-time Ticking Countdown Monitor */}
        <div className="flex items-center gap-4">
          <div 
            className={`px-4 py-2 rounded-xl flex items-center space-x-2.5 border transition-all backdrop-blur-md ${
              isTimeCritical 
                ? 'bg-rose-500/15 border-rose-300 dark:border-rose-500/50 text-rose-700 dark:text-rose-300 font-extrabold' 
                : 'glass-inset text-indigo-900 dark:text-indigo-200'
            }`}
            id="timer-clock-widget"
          >
            <Clock className={`w-4 h-4 ${isTimeCritical ? 'text-rose-600 dark:text-rose-400' : 'text-indigo-600 dark:text-indigo-400'}`} />
            <div className="block text-right">
              <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-widest leading-none font-mono">TIME REMAINING</span>
              <span className="text-sm md:text-lg font-mono font-black text-slate-900 dark:text-white tabular-nums">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirmSubmit(true)}
            className="glass-btn-primary !bg-none px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-xl text-xs font-black shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            id="btn-trigger-submit"
          >
            <CheckSquare className="w-4 h-4" />
            <span>Finish Examination</span>
          </button>
        </div>
      </header>

      {/* Main active split-workspace */}
      <main className="flex-grow flex flex-col lg:flex-row min-h-0 overflow-hidden leading-relaxed z-10">
        
        {/* Left Side: Sidebar Question Grid Navigation */}
        <aside className="w-full lg:w-72 bg-white/75 dark:bg-slate-900/75 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800/80 p-5 shrink-0 flex flex-col justify-between overflow-y-auto" id="question-navigator-side">
          <div className="space-y-5">
            <div className="block">
              <h4 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200 uppercase tracking-widest flex items-center gap-1">
                <Milestone className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Index Directory
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Jump to any specific query node directly.</p>
            </div>

            {/* Questions list grid */}
            <div className="grid grid-cols-5 lg:grid-cols-4 gap-2.5">
              {test.questions.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const isAttempted = answers[q.id] !== undefined;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-11 rounded-lg text-xs font-bold transition-all relative cursor-pointer flex items-center justify-center border tabular-nums ${
                      isCurrent
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : isAttempted
                          ? 'bg-emerald-500/15 border-emerald-300/80 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 font-extrabold'
                          : 'glass-inset hover:border-indigo-300/70 dark:hover:border-indigo-500/40 text-slate-700 dark:text-slate-200'
                    }`}
                    id={`btn-nav-to-q-${idx}`}
                  >
                    <span>{idx + 1}</span>
                    {isAttempted && !isCurrent && (
                      <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guidelines overview inside navigator */}
          <div className="glass-inset p-4 rounded-2xl space-y-3.5 text-xs text-slate-600 dark:text-slate-300 mt-6 lg:mt-0">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
              <ShieldAlert className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Exam Protocols:</span>
            </div>
            <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-slate-600 dark:text-slate-300">
              <li>Auto-Save records choices instantly.</li>
              <li>You may clear choices at any point.</li>
              <li>Test auto-submits on timer completion.</li>
            </ul>
          </div>
        </aside>

        {/* Right Side: Scrollable active question panel */}
        <section className="flex-grow flex flex-col min-h-0 overflow-y-auto p-6 md:p-10 space-y-8" id="question-arena-view">
          
          {/* Question layout statement */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/30 rounded-lg text-[10px] font-mono font-bold uppercase tabular-nums">
                Problem Statement {currentIdx + 1} of {totalQuestions}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold tabular-nums">
                ({currentQuestion.points} Marks)
              </span>
            </div>

            <div className="glass-panel rounded-3xl p-6 md:p-8 relative block">
              <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white font-sans tracking-tight leading-relaxed select-text whitespace-pre-wrap">
                {currentQuestion.question}
              </h3>
            </div>
          </div>

          {/* Options select layout */}
          <div className="space-y-3.5">
            <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-2">Select the most accurate response below:</span>
            
            <div className="grid grid-cols-1 gap-3.5">
              {currentQuestion.options.map((opt, optIndex) => {
                const isSelected = answers[currentQuestion.id] === optIndex;
                const indexLabels = ['A', 'B', 'C', 'D'];

                return (
                  <button
                    key={optIndex}
                    type="button"
                    onClick={() => handleSelectAnswer(currentQuestion.id, optIndex)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-xs md:text-sm ${
                      isSelected 
                        ? 'bg-indigo-500/10 dark:bg-indigo-500/20 border-indigo-500 text-slate-900 dark:text-white shadow-sm font-bold backdrop-blur-md' 
                        : 'glass-card glass-card-interactive text-slate-800 dark:text-slate-100'
                    }`}
                    id={`choice-btn-${test.id}-${optIndex}`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Letter prefix */}
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-extrabold text-xs border shrink-0 ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-600 text-white' 
                          : 'glass-inset text-slate-700 dark:text-slate-200'
                      }`}>
                        {indexLabels[optIndex] || optIndex}
                      </span>
                      <span className="leading-relaxed text-slate-900 dark:text-slate-100">{opt}</span>
                    </div>

                    {/* Radio visual bubble */}
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-indigo-600 dark:border-indigo-400' : 'border-slate-300 dark:border-slate-600'
                    }`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400"></div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Extra utility row: Clear Response */}
          {answers[currentQuestion.id] !== undefined && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => handleClearAnswer(currentQuestion.id)}
                className="inline-flex items-center space-x-1.5 text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-all font-mono font-bold cursor-pointer"
                id="btn-clear-selection"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Selection</span>
              </button>
            </div>
          )}

          {/* Action Footer navigation */}
          <div className="border-t border-slate-200/70 dark:border-slate-800/70 pt-6 flex justify-between items-center mt-auto gap-4">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => prev - 1)}
              className="glass-btn-secondary px-4 py-2.5 disabled:opacity-40 disabled:pointer-events-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              id="btn-prev-q"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            {currentIdx < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                id="btn-next-q"
              >
                <span>Proceed</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(true)}
                className="glass-btn-primary !bg-none px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-xl text-xs font-black shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                id="btn-nav-finish"
              >
                <span>Submit Examination</span>
                <CheckSquare className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </section>
      </main>

      {/* Confirmation UI Overlay dialog */}
      <ConfirmDialog
        isOpen={showConfirmSubmit}
        onClose={() => setShowConfirmSubmit(false)}
        onConfirm={() => handleFinalSubmit(false)}
        title="Complete Assessment?"
        description={
          <>
            You have answered{' '}
            <span className="text-indigo-700 dark:text-indigo-300 font-extrabold tabular-nums">
              {Object.keys(answers).length}
            </span>{' '}
            out of <span className="tabular-nums">{totalQuestions}</span> questions. Are you ready to submit for instant corporate evaluation?
          </>
        }
        confirmLabel="Yes, Submit"
        cancelLabel="Return"
        variant="success"
        icon={<HelpCircle className="w-6 h-6" />}
        id="confirm-submit-overlay"
        cancelButtonId="btn-cancel-submit"
        confirmButtonId="btn-confirm-submit"
      />
    </div>
  );
}
