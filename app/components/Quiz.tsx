'use client';

import { useEffect, useRef, useState } from 'react';
import type { QuizQuestion } from '../types';

/** A multiple-choice quiz: pick an option to see whether it's right, why, and its source. */
export default function Quiz({
  questions,
  onClose,
}: {
  questions: QuizQuestion[] | 'loading';
  onClose: () => void;
}) {
  // The option picked for each question, by question position. The first pick stands.
  const [picks, setPicks] = useState<Record<number, number>>({});
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView();
  }, []);

  const list = questions === 'loading' ? [] : questions;
  const answered = Object.keys(picks).length;
  const correct = list.filter((q, i) => picks[i] === q.answer).length;

  return (
    <div ref={topRef} className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-columbia-600">
          {questions === 'loading' ? 'Writing your quiz...' : `Quiz: ${correct}/${answered} correct`}
        </h2>
        <button onClick={onClose} className="text-sm text-columbia-600 underline">
          Back to chat
        </button>
      </div>

      {list.map((q, i) => {
        const pick = picks[i];
        const done = pick !== undefined;
        return (
          <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <p className="font-medium text-slate-800 mb-3">
              {i + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((option, j) => (
                <button
                  key={j}
                  onClick={() => setPicks((prev) => ({ ...prev, [i]: j }))}
                  disabled={done}
                  className={`block w-full text-left text-sm px-3 py-2 rounded-lg border transition-colors ${
                    done && j === q.answer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : done && j === pick
                        ? 'border-red-400 bg-red-50 text-red-800'
                        : done
                          ? 'border-slate-200 text-slate-500'
                          : 'border-slate-200 text-slate-700 hover:border-columbia-400 hover:bg-columbia-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {done && (
              <div role="status" className="mt-3 text-sm text-slate-700">
                <p>
                  <strong>{pick === q.answer ? 'Correct.' : 'Not quite.'}</strong> {q.explanation}
                </p>
                <p className="mt-1 text-xs text-slate-500">Source: {q.source}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
