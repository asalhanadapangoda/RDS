export default function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  action = null,
  className = '',
}) {
  const isCentered = align === 'center';
  return (
    <div
      className={`flex flex-col gap-6 ${
        isCentered
          ? 'mx-auto max-w-3xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-4' : 'max-w-2xl space-y-4'}>
        {eyebrow ? (
          <div
            className={`inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase ${
              dark ? 'text-[#D4AF37]' : 'text-[var(--brand-highlight-text)]'
            }`}
          >
            <span
              className={`h-[1px] w-8 ${dark ? 'bg-[#D4AF37]' : 'bg-[var(--brand-highlight)]'}`}
            />
            <span>{eyebrow}</span>
          </div>
        ) : null}
        <h2
          className={`font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem] ${
            dark ? 'text-white' : 'text-[var(--brand-text-heading)]'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`text-base leading-relaxed sm:text-lg ${
              dark ? 'text-[#A7ADB4]' : 'text-[var(--brand-text-body)]'
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
