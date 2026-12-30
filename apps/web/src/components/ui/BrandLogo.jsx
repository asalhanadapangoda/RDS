export default function BrandLogo({ brand = 'rds', light = false, compact = false }) {
  if (brand === 'avelora') {
    return (
      <span className="inline-flex items-center gap-3">
        <span
          className={`inline-flex items-center rounded-[2px] px-2.5 py-1 ${
            light ? 'bg-[#F7F3EC]' : 'bg-transparent px-0 py-0'
          }`}
        >
          <img
            src="/media/logos/avelora-logo.png"
            alt="Avelora Interior Solutions"
            width={116}
            height={36}
            className="h-7 w-auto object-contain sm:h-8"
          />
        </span>
        {!compact ? (
          <span
            className={`hidden border-l pl-3 text-[10px] font-medium tracking-[0.18em] uppercase sm:inline ${
              light ? 'border-[#463A32] text-[#C9BFB3]' : 'border-[#D8CEC0] text-[#63564B]'
            }`}
          >
            Interior Solutions
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3">
      <img
        src="/media/logos/rds-group-logo.png"
        alt="RDS Group"
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 rounded-[2px] bg-white/95 object-contain p-0.5"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-base font-extrabold tracking-[0.14em] uppercase ${
            light ? 'text-white' : 'text-[#17191D]'
          }`}
        >
          RDS GROUP
        </span>
        {!compact ? (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.16em] uppercase ${
              light ? 'text-[#A7ADB4]' : 'text-[#5B6470]'
            }`}
          >
            Engineering &amp; Steel Construction
          </span>
        ) : null}
      </span>
    </span>
  );
}
