import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodePanelProps {
  filename: string;
  code: string;
  language?: string;
  caption?: string;
  showLineNumbers?: boolean;
}

const KEYWORDS = new Set([
  'import',
  'from',
  'as',
  'def',
  'async',
  'await',
  'return',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'class',
  'try',
  'except',
  'with',
  'const',
  'let',
  'function',
  'export',
  'True',
  'False',
  'None',
  'and',
  'or',
  'not',
]);

function highlightLine(line: string): React.ReactNode[] {
  const commentIndex = line.indexOf('#');
  const slashCommentIndex = line.indexOf('//');
  let codePart = line;
  let commentPart = '';

  if (commentIndex !== -1 && (slashCommentIndex === -1 || commentIndex < slashCommentIndex)) {
    codePart = line.slice(0, commentIndex);
    commentPart = line.slice(commentIndex);
  } else if (slashCommentIndex !== -1) {
    codePart = line.slice(0, slashCommentIndex);
    commentPart = line.slice(slashCommentIndex);
  }

  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      parts.push(codePart.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${match.index}-${token}`;
    if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      parts.push(
        <span key={key} className="text-[var(--accent-muted)]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={key} className="font-medium text-[var(--text-primary)]">
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      parts.push(
        <span key={key} className="font-semibold text-[var(--accent-muted)]">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    parts.push(codePart.slice(lastIndex));
  }

  if (commentPart) {
    parts.push(
      <span key="comment" className="italic text-[var(--text-muted)]">
        {commentPart}
      </span>
    );
  }

  return parts.length > 0 ? parts : [' '];
}

export function CodePanel({
  filename,
  code,
  language = 'python',
  caption,
  showLineNumbers = true,
}: CodePanelProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.trimEnd().split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="editorial-panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3.5 py-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
            {filename}
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename}`}
          className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          {copied ? <Check className="h-3 w-3 text-[var(--accent-muted)]" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono-tech text-[12px] leading-[1.65] text-[var(--text-primary)]">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="flex">
              {showLineNumbers && (
                <span className="mr-4 w-5 shrink-0 select-none text-right text-[11px] text-[var(--text-muted)] opacity-60">
                  {idx + 1}
                </span>
              )}
              <span className="whitespace-pre">{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
      {caption && (
        <div className="border-t border-[var(--border-hairline)] px-3.5 py-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          {caption}
        </div>
      )}
    </div>
  );
}
