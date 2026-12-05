import { useEffect, useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { OperationProgram } from '../data/types';
import { TOKEN_CLASSES, tokenizeCLines } from '../utils/cSyntaxHighlight';

interface CodeViewerProps {
  program: OperationProgram;
}

export function CodeViewer({ program }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const tokenizedLines = useMemo(() => tokenizeCLines(program.code), [program.code]);

  useEffect(() => {
    setCopied(false);
  }, [program.id]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(program.code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = program.code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = program.code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      aria-label={`${program.label} C source code`}
      className="flex flex-col rounded-lg border border-[#1E293B] bg-[#0E1420] overflow-hidden"
    >
      {/* Code Header Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-[#1E293B] bg-[#111827]">
        <div className="flex items-center gap-2.5 min-w-0 text-xs text-[#94A3B8]">
          <span className="font-mono text-[#E2E8F0] truncate">{program.filename}</span>
          <span aria-hidden="true" className="text-[#475569]">
            ·
          </span>
          <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
            {tokenizedLines.length} lines
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#475569]">
            ·
          </span>
          <span className="hidden sm:inline whitespace-nowrap shrink-0">C</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
            copied
              ? 'bg-[#065F46]/40 text-[#6EE7B7] border border-[#10B981]/40'
              : 'bg-[#1E293B] text-[#F1F5F9] border border-[#334155] hover:bg-[#273549] hover:border-[#475569]'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Scrollable Code Area with Line Numbers */}
      <div className="overflow-x-auto">
        <pre className="m-0 py-4 text-[13px] sm:text-[13.5px] leading-6 font-mono">
          <code className="block min-w-max">
            {tokenizedLines.map((tokens, lineIdx) => (
              <div
                key={lineIdx}
                className="flex hover:bg-[#161F30]/60 transition-colors duration-100"
              >
                <span
                  aria-hidden="true"
                  className="select-none w-12 sm:w-14 shrink-0 pr-4 pl-3 text-right text-[#475569] tabular-nums"
                >
                  {lineIdx + 1}
                </span>
                <span className="pr-6 whitespace-pre">
                  {tokens.length === 0 ? (
                    '\u00A0'
                  ) : (
                    tokens.map((token, tokenIdx) => (
                      <span key={tokenIdx} className={TOKEN_CLASSES[token.type]}>
                        {token.value}
                      </span>
                    ))
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
