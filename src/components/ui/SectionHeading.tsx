interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  accentTitle,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="mb-2.5 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className="text-2xl font-bold tracking-[-0.028em] text-fg sm:text-3xl lg:text-[2.2rem]">
        {title}
        {accentTitle ? (
          <>
            {' '}
            <span className="text-gradient inline-block">{accentTitle}</span>
          </>
        ) : null}
      </h2>
      {description ? <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-fg-secondary sm:text-base">{description}</p> : null}
    </div>
  );
}
