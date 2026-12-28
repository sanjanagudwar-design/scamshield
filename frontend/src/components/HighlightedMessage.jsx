const HIGHLIGHT_COLORS = {
  SENSITIVE_INFO: 'bg-red-200/80 text-red-950 dark:bg-red-900/70 dark:text-red-100',
  UPFRONT_FEE: 'bg-orange-200/80 text-orange-950 dark:bg-orange-900/70 dark:text-orange-100',
  URGENCY_FEAR: 'bg-amber-200/80 text-amber-950 dark:bg-amber-900/70 dark:text-amber-100',
  EASY_MONEY_JOB: 'bg-purple-200/80 text-purple-950 dark:bg-purple-900/70 dark:text-purple-100',
  SUSPICIOUS_LINK: 'bg-rose-200/80 text-rose-950 dark:bg-rose-900/70 dark:text-rose-100',
};

export default function HighlightedMessage({ text = '', matches = [] }) {
  if (!matches || matches.length === 0) {
    return (
      <p className="whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200 leading-relaxed">
        {text}
      </p>
    );
  }

  const sorted = [...matches].sort((a, b) => a.startIndex - b.startIndex);
  const parts = [];
  let cursor = 0;

  sorted.forEach((match, idx) => {
    const start = Math.max(cursor, match.startIndex);
    const end = Math.min(text.length, match.endIndex);
    if (start > cursor) {
      parts.push(<span key={`t-${idx}`}>{text.slice(cursor, start)}</span>);
    }
    if (end > start) {
      const color = HIGHLIGHT_COLORS[match.category] || 'bg-amber-200/80 text-amber-950';
      parts.push(
        <mark
          key={`m-${idx}`}
          title={match.reason}
          className={`px-1 py-0.5 rounded font-medium ${color}`}
        >
          {text.slice(start, end)}
        </mark>
      );
      cursor = end;
    }
  });

  if (cursor < text.length) {
    parts.push(<span key="tail">{text.slice(cursor)}</span>);
  }

  return (
    <p className="whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200 leading-relaxed">
      {parts}
    </p>
  );
}
