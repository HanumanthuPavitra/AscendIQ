import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, XCircle, AlertCircle, RefreshCw, BarChart2, BookOpen, 
  HelpCircle, ClipboardCheck, ArrowLeft, Award, Percent, BookOpenCheck 
} from 'lucide-react';
import { MockTest } from '../data/seedMockTests';

interface TestResultAnalyticsProps {
  test: MockTest;
  userAnswers: Record<string, number>;
  timeTakenSeconds: number;
  onClose: () => void;
}

export default function TestResultAnalytics({ test, userAnswers, timeTakenSeconds, onClose }: TestResultAnalyticsProps) {
  const [selectedReviewIdx, setSelectedReviewIdx] = useState<number>(0);

  // 1. Calculate stats
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let scoredPoints = 0;

  test.questions.forEach(q => {
    const chosenIdx = userAnswers[q.id];
    if (chosenIdx === undefined) {
      unattemptedCount++;
    } else if (chosenIdx === q.correctAnswerIndex) {
      correctCount++;
      scoredPoints += q.points;
    } else {
      incorrectCount++;
    }
  });

  const totalQuestionsIdx = test.questions.length;
  // Calculate percentage
  const percentage = Math.round((scoredPoints / test.totalMarks) * 100) || 0;
  const isPass = percentage >= 60; // 60% standard placement threshold

  // Format time taken
  const formatTimeTaken = (totSecs: number) => {
    const minutes = Math.floor(totSecs / 60);
    const seconds = totSecs % 60;
    return `${minutes}m ${seconds}s`;
  };

  // 2. Mock some educational advice dynamically based on accuracy
  const getFeedbackMessage = (pct: number) => {
    if (pct >= 90) return 'Stellar Performance! You have a highly competent grip over this technical vertical.';
    if (pct >= 70) return 'Well Prepared! Solid competence shown. Solve remaining gaps to excel on onsite hooks.';
    if (pct >= 55) return 'Moderate Readiness. Rehearse core blueprints and expand study materials to gain speed.';
    return 'Action Needed. Detail fundamental topics, conceptual models, and practice simple exercises first.';
  };

  return (
    <div className="ambient-light-bg min-h-screen text-slate-900 dark:text-slate-100 pb-12 font-sans" id="result-analytics-wrapper">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-secondary px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            id="result-back-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Mock Directory</span>
          </button>
          
          <div className="text-[10px] font-mono bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 font-extrabold rounded-lg px-2.5 py-1 whitespace-nowrap shrink-0">
            EXAM ID: {test.id.toUpperCase()}
          </div>
        </div>

        {/* Primary Score Board Banner */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          {/* Subtle top hairline accent */}
          <div className={`absolute top-0 left-0 right-0 h-1 ${isPass ? 'bg-gradient-to-r from-emerald-500/75 to-teal-500/75' : 'bg-gradient-to-r from-amber-500/75 to-orange-500/75'}`} />
          
          <div className="space-y-4 text-center md:text-left">
            <div className="space-y-1 block">
              <span className="text-[10px] glass-inset text-slate-600 dark:text-slate-300 font-mono font-bold px-2.5 py-0.5 rounded uppercase">
                {test.category}
              </span>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug mt-1.5">
                {test.title} Results
              </h1>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                {getFeedbackMessage(percentage)}
              </p>
            </div>

            {/* Time Taken & Verdict summary */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
              <span className="glass-inset px-3 py-1.5 rounded-lg block tabular-nums">
                Time Taken: <span className="text-slate-900 dark:text-white font-extrabold">{formatTimeTaken(timeTakenSeconds)}</span>
              </span>
              <span className={`px-3 py-1.5 rounded-lg border block ${
                isPass 
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30' 
                  : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30'
              }`}>
                Verdict: <span className="font-extrabold">{isPass ? 'COMPETENCE VERIFIED' : 'PRACTICE ADVISED'}</span>
              </span>
            </div>
          </div>

          {/* Radial score circle */}
          <div className="shrink-0 flex flex-col items-center select-none">
            <div className={`w-28 h-28 rounded-full border-8 flex flex-col items-center justify-center transition-all backdrop-blur-md ${
              isPass 
                ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                : 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400'
            }`}>
              <span className="text-2xl font-mono font-black tabular-nums">{percentage}%</span>
              <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">SCORE</span>
            </div>
            <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 mt-2.5 tabular-nums">
              Scored <span className="text-slate-900 dark:text-white font-extrabold">{scoredPoints}</span> / {test.totalMarks} Marks
            </p>
          </div>
        </div>

        {/* Triple Numerical Grid Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="stats-summary-strip">
          {/* Correct */}
          <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="block leading-none">
              <p className="text-[10px] font-mono font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">CORRECT RESPONSES</p>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight tabular-nums">{correctCount} <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">of {totalQuestionsIdx} Questions</span></h4>
            </div>
          </div>

          {/* Incorrect */}
          <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-200/80 dark:border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0 font-bold">
              <XCircle className="w-5 h-5" />
            </div>
            <div className="block leading-none">
              <p className="text-[10px] font-mono font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">INCORRECT RESPONSES</p>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight tabular-nums">{incorrectCount} <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">of {totalQuestionsIdx} Questions</span></h4>
            </div>
          </div>

          {/* Unattempted */}
          <div className="glass-card glass-card-interactive rounded-2xl p-5 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl glass-inset flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="block leading-none">
              <p className="text-[10px] font-mono font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">UNATTEMPTED NODES</p>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight tabular-nums">{unattemptedCount} <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">of {totalQuestionsIdx} Questions</span></h4>
            </div>
          </div>
        </div>

        {/* Dynamic Topic-Wise/Category Performance Bar */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-4" id="topic-performance-hud">
          <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70 pb-3">
            <div className="flex items-center space-x-2">
              <BarChart2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-sans">Topic-Wise Mastery Matrix</h3>
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 font-bold tabular-nums">Passing Level 60%</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                <span>Subject: {test.category}</span>
                <span className="font-mono tabular-nums">{percentage}% Accuracy</span>
              </div>
              <div className="w-full bg-slate-200/70 dark:bg-slate-800/80 rounded-full h-2.5 overflow-hidden border border-slate-200/60 dark:border-slate-700/60">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    percentage >= 80 
                      ? 'bg-emerald-500' 
                      : percentage >= 60 
                        ? 'bg-indigo-500' 
                        : 'bg-amber-500'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-normal italic font-medium">
              * Note: Topic mastery metrics are aggregate estimates derived from your exact multiple choice responses during other simulated Placement prep runs.
            </p>
          </div>
        </div>

        {/* Detailed Question Review Panel section */}
        <div className="space-y-4" id="question-reviews">
          <div className="flex items-center space-x-2">
            <BookOpenCheck className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-widest font-sans">Question Breakdown & Explanation sheet</h3>
          </div>

          {/* Tab buttons for quick choosing in reviews */}
          <div className="flex flex-wrap gap-2 py-1">
            {test.questions.map((q, qIndex) => {
              const userAnsIdx = userAnswers[q.id];
              const isCorrect = userAnsIdx === q.correctAnswerIndex;
              const isUnattempted = userAnsIdx === undefined;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedReviewIdx(qIndex)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center border cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    selectedReviewIdx === qIndex
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                      : isUnattempted
                        ? 'glass-inset text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                        : isCorrect
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 border-emerald-200/80 dark:border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 border-rose-200/80 dark:border-rose-500/30'
                  }`}
                  id={`review-nav-${qIndex}`}
                >
                  Q{qIndex + 1}
                </button>
              );
            })}
          </div>

          {/* Interactive display of selected problem review card */}
          {(() => {
            const currentQ = test.questions[selectedReviewIdx];
            const chosIndex = userAnswers[currentQ.id];
            const correctIndex = currentQ.correctAnswerIndex;
            const alphabetLabels = ['A', 'B', 'C', 'D'];

            return (
              <div 
                className="glass-panel rounded-3xl overflow-hidden block"
                id={`q-analysis-detail-${currentQ.id}`}
              >
                {/* Header state */}
                <div className="px-5 py-4 border-b border-slate-200/70 dark:border-slate-800/70 glass-inset flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tabular-nums">Question {selectedReviewIdx + 1} detailing</span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold border uppercase whitespace-nowrap ${
                    chosIndex === undefined
                      ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300/80 dark:border-slate-700'
                      : chosIndex === correctIndex
                        ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-300/70 dark:border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-300/70 dark:border-rose-500/30'
                  }`}>
                    {chosIndex === undefined ? 'Unattempted' : chosIndex === correctIndex ? 'Correct' : 'Incorrect'}
                  </span>
                </div>

                {/* Question panel */}
                <div className="p-5 md:p-6 space-y-6">
                  {/* Problem statement */}
                  <div className="space-y-1 block">
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none">Problem Specification</span>
                    <p className="text-sm md:text-base font-bold text-slate-900 dark:text-white leading-normal font-sans pt-1">
                      {currentQ.question}
                    </p>
                  </div>

                  {/* Options status sheet */}
                  <div className="space-y-3.5 pt-2">
                    <span className="text-[10px] font-mono font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none block mb-1">Response Options analysis</span>
                    <div className="grid grid-cols-1 gap-3">
                      {currentQ.options.map((option, optIdx) => {
                        const isChosen = chosIndex === optIdx;
                        const isCorrectOption = correctIndex === optIdx;

                        return (
                          <div
                            key={optIdx}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs md:text-sm ${
                              isCorrectOption
                                ? 'bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-100 font-semibold'
                                : isChosen
                                  ? 'bg-rose-500/10 border-rose-300 dark:border-rose-500/40 text-rose-900 dark:text-rose-100 font-semibold'
                                  : 'glass-inset text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-6 h-6 rounded flex items-center justify-center font-mono font-bold text-xs border shrink-0 ${
                                isCorrectOption
                                  ? 'bg-emerald-500/20 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                                  : isChosen
                                    ? 'bg-rose-500/20 border-rose-300 dark:border-rose-500/40 text-rose-700 dark:text-rose-300'
                                    : 'bg-slate-200/70 dark:bg-slate-800 border-slate-300/70 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                              }`}>
                                {alphabetLabels[optIdx]}
                              </span>
                              <span>{option}</span>
                            </div>

                            {/* Verification symbols */}
                            {isCorrectOption ? (
                              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center shrink-0 whitespace-nowrap">
                                <CheckCircle className="w-4 h-4 mr-1 shrink-0" /> Correct Answer
                              </span>
                            ) : isChosen ? (
                              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center shrink-0 whitespace-nowrap">
                                <XCircle className="w-4 h-4 mr-1 shrink-0" /> Your Choice
                              </span>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Explanation card */}
                  <div className="p-4 glass-inset rounded-2xl space-y-2 block">
                    <span className="text-[10px] font-mono font-black text-indigo-700 dark:text-indigo-300 uppercase tracking-widest flex items-center">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 mr-2 shrink-0" />
                      Conceptual Solution & Explanation:
                    </span>
                    <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Action Controls footer */}
        <div className="flex items-center justify-center pt-6 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-primary px-8 py-3 rounded-xl text-sm font-black cursor-pointer whitespace-nowrap"
            id="result-exit-done"
          >
            Finish Diagnostic Review
          </button>
        </div>

      </div>
    </div>
  );
}
