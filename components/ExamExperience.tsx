'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Flag,
  HelpCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { previewQuestion } from '@/data/academyData';
import { formatClock, formatNumber } from '@/lib/format';
import { getExam, submitExam } from '@/lib/api-client';
import type {
  AnswerOption,
  ExamPayload,
  ExamQuestion,
  ExamQuestionReview,
  ExamSubmissionResult,
} from '@/types/academy';

type AnswerMap = Record<string, AnswerOption['key']>;

function demoPayload(testId: string): ExamPayload {
  const { id, prompt, options, subject, marks, negativeMarks } = previewQuestion;
  const question: ExamQuestion = { id, prompt, options, subject, marks, negativeMarks };
  return {
    id: testId,
    title: 'লাহোর প্রস্তাব — নমুনা প্রশ্ন',
    category: 'প্রিলিমিনারি · বাংলাদেশ বিষয়াবলি',
    examType: 'model-test',
    questionCount: 1,
    durationMinutes: 5,
    totalMarks: 1,
    negativeMarkingEnabled: false,
    questions: [question],
  };
}

function buildDemoResult(answers: AnswerMap, negativeMarking: boolean): ExamSubmissionResult {
  const selectedAnswer = answers[previewQuestion.id];
  const correctAnswer = previewQuestion.correctAnswer ?? 'C';
  const isCorrect = selectedAnswer === correctAnswer;
  const isAnswered = Boolean(selectedAnswer);
  const incorrectCount = isAnswered && !isCorrect ? 1 : 0;
  const correctCount = isCorrect ? 1 : 0;
  const penalty = negativeMarking && incorrectCount ? (previewQuestion.negativeMarks ?? 0) : 0;
  const awardedMarks = Math.max(0, (isCorrect ? (previewQuestion.marks ?? 1) : 0) - penalty);

  return {
    score: awardedMarks,
    totalMarks: previewQuestion.marks ?? 1,
    correctCount,
    incorrectCount,
    unansweredCount: isAnswered ? 0 : 1,
    questionReviews: [
      {
        questionId: previewQuestion.id,
        selectedAnswer,
        correctAnswer,
        isCorrect,
        explanation: previewQuestion.explanation,
        awardedMarks,
      },
    ],
  };
}

function bengaliOptionLabel(key: AnswerOption['key']): string {
  return key === 'A' ? 'ক' : key === 'B' ? 'খ' : key === 'C' ? 'গ' : 'ঘ';
}

export function ExamExperience({ testId }: { testId: string }) {
  const [exam, setExam] = useState<ExamPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [result, setResult] = useState<ExamSubmissionResult | null>(null);
  const [negativeMarking, setNegativeMarking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const isDemo = testId === 'demo';

  useEffect(() => {
    let active = true;
    setLoading(true);
    getExam(testId)
      .then((data) => {
        if (!active) return;
        const loaded = data ?? (isDemo ? demoPayload(testId) : null);
        setExam(loaded);
        if (loaded) setSecondsLeft((loaded.durationMinutes ?? 0) * 60);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        const loaded = isDemo ? demoPayload(testId) : null;
        setExam(loaded);
        if (loaded) setSecondsLeft((loaded.durationMinutes ?? 0) * 60);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [testId, isDemo]);

  useEffect(() => {
    if (!exam || result) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [exam, result]);

  useEffect(() => {
    if (exam && secondsLeft === 0 && !result && exam.durationMinutes) {
      setShowConfirm(true);
    }
  }, [secondsLeft, exam, result]);

  const questions = exam?.questions ?? [];
  const question = questions[currentIndex];
  const unanswered = questions.filter((item) => !answers[item.id]).length;
  const isNegativeMarkingAvailable = Boolean(
    exam?.negativeMarkingEnabled && exam?.negativeMarksPerWrongAnswer,
  );
  const reviewByQuestion = useMemo(
    () => new Map((result?.questionReviews ?? []).map((item) => [item.questionId, item])),
    [result],
  );

  async function finishExam() {
    if (!exam || submitting) return;
    setSubmitting(true);
    setSubmitError('');

    try {
      const submitted = isDemo
        ? buildDemoResult(answers, negativeMarking)
        : await submitExam(exam.id, answers, negativeMarking);
      setResult(submitted);
      setShowConfirm(false);
    } catch (error) {
      setSubmitError('উত্তর জমা দেওয়া যায়নি। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="exam-loading"><span className="loading-spinner" />পরীক্ষার তথ্য লোড হচ্ছে...</div>;
  }

  if (!exam) {
    return (
      <div className="empty-state exam-empty">
        <AlertCircle size={26} />
        <h2 className="bangla">পরীক্ষাটি পাওয়া যায়নি</h2>
        <p className="bangla">এই পরীক্ষা প্রকাশিত আছে কি না যাচাই করুন, অথবা পরীক্ষার তালিকায় ফিরে যান।</p>
        <Link href="/model-test" className="button button-primary">মডেল টেস্টে ফিরে যান</Link>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const completion = Math.round((answeredCount / Math.max(questions.length, 1)) * 100);

  return (
    <div className="exam-experience">
      <div className="exam-topbar">
        <Link href={exam.examType === 'quiz' ? '/quiz' : '/model-test'} className="exam-back">
          <ArrowLeft size={17} /> পরীক্ষার তালিকায় ফিরুন
        </Link>
        <div className="exam-topbar-meta">
          <span className="exam-category-label">{exam.category ?? 'অনলাইন পরীক্ষা'}</span>
          <span className={`exam-timer ${secondsLeft <= 60 ? 'is-warning' : ''}`}>
            <Clock3 size={16} />{formatClock(secondsLeft)}
          </span>
        </div>
      </div>

      {!result ? (
        <>
          <div className="exam-progress-header">
            <div>
              <span className="eyebrow">{isDemo ? 'নমুনা পরীক্ষা' : 'চলমান পরীক্ষা'}</span>
              <h1 className="bangla">{exam.title}</h1>
              <p className="bangla">প্রশ্ন {formatNumber(currentIndex + 1)} / {formatNumber(questions.length)} · উত্তর দেওয়া হয়েছে {formatNumber(answeredCount)}টি</p>
            </div>
            <div className="exam-progress-ring"><strong>{formatNumber(completion)}%</strong><span>সম্পন্ন</span></div>
          </div>
          <div className="exam-progress-line"><span style={{ width: `${completion}%` }} /></div>

          <div className="exam-layout">
            <section className="exam-question-panel">
              <div className="exam-question-heading">
                <span>প্রশ্ন {formatNumber(currentIndex + 1)}</span>
                <span>{question?.subject ?? 'বহুনির্বাচনী'}</span>
              </div>
              {question && (
                <QuestionCard
                  question={question}
                  selected={answers[question.id] ?? ''}
                  onSelect={(value) => setAnswers((previous) => ({ ...previous, [question.id]: value }))}
                />
              )}
              <div className="exam-question-nav">
                <button className="button button-secondary" type="button" disabled={currentIndex === 0} onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))}>
                  <ArrowLeft size={16} /> আগের প্রশ্ন
                </button>
                <button className="button button-primary" type="button" disabled={currentIndex >= questions.length - 1} onClick={() => setCurrentIndex((value) => Math.min(questions.length - 1, value + 1))}>
                  পরের প্রশ্ন <ArrowRight size={16} />
                </button>
              </div>
            </section>

            <aside className="exam-side-panel">
              <div className="exam-side-card">
                <h3 className="bangla">প্রশ্নের তালিকা</h3>
                <p className="bangla">নম্বর নির্বাচন করে প্রশ্নে যেতে পারবেন।</p>
                <div className="question-number-grid">
                  {questions.map((item, index) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`${currentIndex === index ? 'is-current' : ''} ${answers[item.id] ? 'is-answered' : ''}`}
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`প্রশ্ন ${index + 1}`}
                    >
                      {formatNumber(index + 1)}
                    </button>
                  ))}
                </div>
                <div className="question-legend">
                  <span><i className="legend-current" />বর্তমান</span>
                  <span><i className="legend-answered" />উত্তর দেওয়া</span>
                  <span><i className="legend-empty" />বাকি</span>
                </div>
              </div>

              <div className="exam-side-card exam-settings">
                <h3 className="bangla">পরীক্ষার সেটিংস</h3>
                <label className={`toggle-row ${!isNegativeMarkingAvailable ? 'is-disabled' : ''}`}>
                  <span>
                    <b className="bangla">নেগেটিভ মার্কিং</b>
                    <small className="bangla">
                      {isNegativeMarkingAvailable
                        ? `প্রতি ভুল উত্তরে ${exam.negativeMarksPerWrongAnswer} নম্বর কর্তন`
                        : 'এই পরীক্ষার নিয়মাবলি পাওয়া যায়নি'}
                    </small>
                  </span>
                  <input type="checkbox" checked={negativeMarking} disabled={!isNegativeMarkingAvailable} onChange={(event) => setNegativeMarking(event.target.checked)} />
                </label>
              </div>

              <div className="exam-submit-card">
                <div><strong className="bangla">পরীক্ষা শেষ করবেন?</strong><p className="bangla">{formatNumber(unanswered)}টি প্রশ্নের উত্তর দেওয়া বাকি।</p></div>
                <button type="button" className="button button-primary button-block" onClick={() => setShowConfirm(true)}>
                  উত্তর জমা দিন <ArrowRight size={16} />
                </button>
              </div>
            </aside>
          </div>
          {isDemo && <p className="prototype-disclaimer"><ShieldCheck size={15} /> এটি পরীক্ষার UI দেখানোর জন্য একটি ডেমো। প্রকৃত প্রশ্ন, ব্যাখ্যা ও নম্বর মূল পরীক্ষার তথ্য থেকে দেখানো হবে।</p>}
        </>
      ) : (
        <div className="exam-result-view">
          <div className="result-summary">
            <span className="result-icon"><CheckCircle2 size={31} /></span>
            <span className="eyebrow">পরীক্ষা সম্পন্ন</span>
            <h1 className="bangla">আপনার ফলাফল</h1>
            <div className="result-score"><strong>{formatNumber(result.score)}</strong><span>/ {formatNumber(result.totalMarks)}</span></div>
            <p className="bangla">উত্তর সঠিক: {formatNumber(result.correctCount)} · ভুল: {formatNumber(result.incorrectCount)} · উত্তর দেওয়া হয়নি: {formatNumber(result.unansweredCount)}</p>
          </div>

          <div className="answer-review">
            <div className="answer-review-heading"><h2 className="bangla">উত্তর ও ব্যাখ্যা পর্যালোচনা</h2><span>{formatNumber(questions.length)}টি প্রশ্ন</span></div>
            {questions.map((item, index) => {
              const review: ExamQuestionReview | undefined = reviewByQuestion.get(item.id);
              const selectedAnswer = review?.selectedAnswer ?? answers[item.id];
              return (
                <article key={item.id} className="answer-review-item">
                  <div className="answer-review-title">
                    <b>{formatNumber(index + 1)}.</b>
                    <h3 className="bangla">{item.prompt}</h3>
                    <span className={review?.isCorrect ? 'answer-correct-tag' : selectedAnswer ? 'answer-incorrect-tag' : 'answer-incorrect-tag'}>
                      {review ? (review.isCorrect ? 'সঠিক' : selectedAnswer ? 'ভুল' : 'উত্তর নেই') : 'ফলাফল অনুপলব্ধ'}
                    </span>
                  </div>
                  <div className="answer-review-options">
                    {item.options.map((option) => (
                      <div
                        key={option.key}
                        className={`answer-review-option ${option.key === review?.correctAnswer ? 'is-correct' : ''} ${selectedAnswer === option.key && option.key !== review?.correctAnswer ? 'is-wrong' : ''}`}
                      >
                        <span>{bengaliOptionLabel(option.key)}</span>
                        <p className="bangla">{option.label}</p>
                        {option.key === review?.correctAnswer && <Check size={15} />}
                      </div>
                    ))}
                  </div>
                  {review?.explanation && <div className="answer-explanation"><b className="bangla">ব্যাখ্যা</b><p className="bangla">{review.explanation}</p></div>}
                </article>
              );
            })}
          </div>

          <div className="result-actions">
            <Link href={exam.examType === 'quiz' ? '/quiz' : '/model-test'} className="button button-secondary">পরীক্ষার তালিকায় ফিরুন</Link>
            <button type="button" onClick={() => { setAnswers({}); setCurrentIndex(0); setResult(null); setSecondsLeft((exam.durationMinutes ?? 0) * 60); }} className="button button-primary">
              আবার পরীক্ষা দিন <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {showConfirm && !result && (
        <div className="dialog-backdrop" role="presentation">
          <section className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
            <button type="button" className="dialog-close" onClick={() => setShowConfirm(false)} aria-label="বন্ধ করুন"><X size={18} /></button>
            <span className="confirm-dialog-icon"><Flag size={22} /></span>
            <h2 id="confirm-title" className="bangla">পরীক্ষা জমা দিতে চান?</h2>
            <p className="bangla">আপনি {formatNumber(unanswered)}টি প্রশ্নের উত্তর দেননি। জমা দিলে আর উত্তর পরিবর্তন করা যাবে না।</p>
            {submitError && <p className="inline-error" role="alert">{submitError}</p>}
            <div className="confirm-dialog-actions">
              <button type="button" className="button button-secondary" onClick={() => setShowConfirm(false)}>ফিরে যান</button>
              <button type="button" className="button button-primary" onClick={finishExam} disabled={submitting}>
                {submitting ? 'জমা হচ্ছে...' : 'হ্যাঁ, জমা দিন'} <ArrowRight size={16} />
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function QuestionCard({
  question,
  selected,
  onSelect,
}: {
  question: ExamQuestion;
  selected: string;
  onSelect: (value: AnswerOption['key']) => void;
}) {
  return (
    <div className="exam-question-content">
      <span className="exam-question-label"><HelpCircle size={16} /> প্রশ্ন</span>
      <h2 className="bangla">{question.prompt}</h2>
      <div className="exam-answer-grid">
        {question.options.map((option) => (
          <button
            key={option.key}
            type="button"
            className={`exam-answer-option ${selected === option.key ? 'is-selected' : ''}`}
            onClick={() => onSelect(option.key)}
            aria-pressed={selected === option.key}
          >
            <span>{bengaliOptionLabel(option.key)}</span>
            <b className="bangla">{option.label}</b>
            {selected === option.key && <Check size={18} />}
          </button>
        ))}
      </div>
    </div>
  );
}
