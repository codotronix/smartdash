import React from 'react';

export interface ChatMarkdownProps {
  content: string;
  isUser?: boolean;
}

function renderInline(text: string, isUser: boolean): React.ReactNode[] {
  // Match **bold**, *italic*, `code`, and [label](https://...)
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`rounded px-1 py-0.5 font-mono text-[11px] ${
            isUser
              ? 'bg-white/20 text-white'
              : 'bg-[var(--sd-bg-card)] text-[var(--sd-text-primary)] border border-[var(--sd-border)]'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(part);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className={`underline underline-offset-2 ${
            isUser ? 'text-white' : 'text-[var(--sd-accent)]'
          }`}
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(line.trim());
}

export const ChatMarkdown: React.FC<ChatMarkdownProps> = ({ content, isUser = false }) => {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={`code-${i}`}
          className={`overflow-x-auto rounded-lg p-2.5 font-mono text-[11px] ${
            isUser
              ? 'bg-white/15 text-white'
              : 'border border-[var(--sd-border)] bg-[var(--sd-bg-card)] text-[var(--sd-text-primary)]'
          }`}
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Markdown table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="overflow-x-auto rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)]"
        >
          <table className="w-full border-collapse text-left text-[11px] tabular-nums">
            <thead>
              <tr className="border-b border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/70">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-2.5 py-1.5 font-semibold text-[var(--sd-text-primary)]">
                    {renderInline(h, false)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--sd-border)]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-2.5 py-1.5 text-[var(--sd-text-secondary)]">
                      {renderInline(cell, false)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Headings (#, ##, ###)
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      blocks.push(
        <p key={`h-${i}`} className="text-xs font-semibold tracking-tight">
          {renderInline(headingMatch[2], isUser)}
        </p>,
      );
      i += 1;
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="list-disc space-y-1 pl-4">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, isUser)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="list-decimal space-y-1 pl-4">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, isUser)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Blockquote (> ...)
    if (trimmed.startsWith('>')) {
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className={`border-l-2 pl-2.5 italic ${
            isUser
              ? 'border-white/50 text-white/90'
              : 'border-[var(--sd-accent)] text-[var(--sd-text-secondary)]'
          }`}
        >
          {renderInline(trimmed.replace(/^>\s?/, ''), isUser)}
        </blockquote>,
      );
      i += 1;
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s+|[-*]\s+|\d+\.\s+|```|>)/.test(lines[i].trim()) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${i}`} className="leading-relaxed">
        {renderInline(paraLines.join(' '), isUser)}
      </p>,
    );
  }

  return <div className="space-y-2">{blocks}</div>;
};
