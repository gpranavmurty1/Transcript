import React from 'react';
import { Brain, CheckCircle, XCircle } from 'lucide-react';

const formatMap = {
    scenario: 'Scenario',
    prompt_critique: 'Prompt Critique',
    output_critique: 'Output Critique',
};

const dimensionColor = (dim) => {
    if (dim === 'judgment') return { color: 'var(--accent)', bg: 'rgba(0,95,255,0.1)' };
    if (dim === 'craft') return { color: 'var(--success)', bg: 'rgba(27,238,146,0.1)' };
    return { color: 'var(--warning)', bg: 'rgba(255,193,0,0.12)' };
};

const QuizQuestion = ({ question, selectedOption, onSelect, showResult }) => {
    const { color, bg } = dimensionColor(question.dimension);
    const isCorrect = selectedOption === question.correctOption;

    return (
        <div>
            {/* Metadata chips */}
            <div className="flex items-center gap-2 mb-5">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: bg, color }}>
                    {question.dimension.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>
                    {formatMap[question.format]}
                </span>
            </div>

            {/* Question text — preserve line breaks for prompts */}
            <p className="text-base font-medium leading-relaxed mb-6 whitespace-pre-line"
                style={{ color: 'var(--text-primary)' }}>
                {question.question}
            </p>

            {/* Options */}
            <div className="flex flex-col gap-3 mb-4">
                {question.options.map((opt, i) => {
                    const isSelected = selectedOption === i;
                    const isRight = showResult && i === question.correctOption;
                    const isWrong = showResult && isSelected && !isCorrect;

                    let borderColor = 'var(--border)';
                    let bg2 = 'var(--bg-card)';
                    let textColor = 'var(--text-primary)';

                    if (isRight) { borderColor = 'var(--success)'; bg2 = 'rgba(27,238,146,0.08)'; }
                    else if (isWrong) { borderColor = 'var(--danger)'; bg2 = 'rgba(255,51,2,0.08)'; }
                    else if (isSelected && !showResult) { borderColor = color; bg2 = bg; }

                    return (
                        <button
                            key={i}
                            onClick={() => !showResult && onSelect(i)}
                            disabled={showResult}
                            className="text-left p-4 rounded-2xl transition-all flex items-start gap-3"
                            style={{ border: `2px solid ${borderColor}`, background: bg2, color: textColor, cursor: showResult ? 'default' : 'pointer' }}
                        >
                            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                                style={{ background: isSelected || isRight ? borderColor : 'var(--border)', color: isSelected || isRight ? '#fff' : 'var(--text-muted)' }}>
                                {String.fromCharCode(65 + i)}
                            </span>
                            <span className="text-sm leading-relaxed">{opt}</span>
                            {showResult && isRight && <CheckCircle size={16} className="flex-shrink-0 ml-auto mt-0.5" style={{ color: 'var(--success)' }} />}
                            {showResult && isWrong && <XCircle size={16} className="flex-shrink-0 ml-auto mt-0.5" style={{ color: 'var(--danger)' }} />}
                        </button>
                    );
                })}
            </div>

            {/* Explanation (shown after answer) */}
            {showResult && (
                <div className="rounded-2xl p-4 mt-2"
                    style={{ background: isCorrect ? 'rgba(27,238,146,0.08)' : 'rgba(0,95,255,0.06)', border: `1px solid ${isCorrect ? 'var(--success)' : 'var(--border-accent)'}` }}>
                    <div className="flex items-center gap-2 mb-1.5">
                        <Brain size={14} style={{ color: isCorrect ? 'var(--success)' : 'var(--accent)' }} />
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: isCorrect ? 'var(--success)' : 'var(--accent)' }}>
                            {isCorrect ? 'Correct!' : 'Not quite'}
                        </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {question.explanation}
                    </p>
                </div>
            )}
        </div>
    );
};

export default QuizQuestion;
