import { useEffect, useRef, useState } from 'react';
import { Check, Copy, AlertCircle } from 'lucide-react';

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

export default function CopyEmailButton({
  text,
  variant = 'light',
  label = 'Copy email',
  className = '',
}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'copied' | 'failed'
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef(null);
  const lastAnnouncementRef = useRef('');

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const announce = (msg) => {
    // Append NBSP when repeated so screen readers (e.g. VoiceOver) re-announce reliably
    let next = msg;
    if (next === lastAnnouncementRef.current) {
      next += '\u00A0';
    }
    lastAnnouncementRef.current = next;
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(next));
  };

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }

    setStatus(ok ? 'copied' : 'failed');
    announce(ok ? 'Copied email address' : 'Copy failed');

    timerRef.current = setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 2200);
  };

  const isDark = variant === 'dark';

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
          isDark
            ? 'border-[#262626] bg-[#181818] text-neutral-300 hover:border-white hover:text-white'
            : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
        }`}
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === 'failed' ? (
          <>
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Failed</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
      <span className="visually-hidden" role="status">
        {announcement}
      </span>
    </span>
  );
}
