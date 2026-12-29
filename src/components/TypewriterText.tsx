import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  words: readonly string[];
  className?: string;
  typingMs?: number;
  deletingMs?: number;
  pauseMs?: number;
}

export function TypewriterText({
  words,
  className = '',
  typingMs = 64,
  deletingMs = 36,
  pauseMs = 2600,
}: TypewriterTextProps) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reduced || words.length <= 1) {
      setText(words[0] ?? '');
      return;
    }

    const fullWord = words[wordIdx % words.length];
    let delay = deleting ? deletingMs : typingMs;

    if (!deleting && text === fullWord) {
      delay = pauseMs;
    } else if (deleting && text === '') {
      delay = 550;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text === fullWord) {
          setDeleting(true);
        } else {
          setText(fullWord.slice(0, text.length + 1));
        }
      } else if (text === '') {
        setDeleting(false);
        setWordIdx((prev) => (prev + 1) % words.length);
      } else {
        setText(fullWord.slice(0, text.length - 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIdx, words, typingMs, deletingMs, pauseMs, reduced]);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span>{text}</span>
      {!reduced && (
        <span
          className="motion-cursor-blink ml-1 inline-block h-[0.86em] w-[2.5px] translate-y-[0.06em] bg-[#D5B292]"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
