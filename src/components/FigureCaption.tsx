interface FigureCaptionProps {
  figureNumber: string;
  caption: string;
  note?: string;
}

export function FigureCaption({ figureNumber, caption, note }: FigureCaptionProps) {
  return (
    <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--border-hairline)] pt-2 font-mono-tech text-[11px] leading-relaxed text-[var(--text-muted)]">
      <span>
        <span className="font-medium text-[var(--accent-muted)]">{figureNumber}</span>
        {' — '}
        {caption}
      </span>
      {note && <span className="uppercase tracking-wider opacity-80">{note}</span>}
    </figcaption>
  );
}
