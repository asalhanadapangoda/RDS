import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-[var(--brand-accent)] text-white hover:bg-[var(--brand-accent-hover)] border border-transparent shadow-[0_8px_22px_-10px_rgba(37,59,85,0.55)] hover:shadow-[0_14px_28px_-10px_rgba(37,59,85,0.65)]',
  gold: 'bg-[#D4AF37] text-[#17191D] hover:bg-[#C39F2D] border border-transparent shadow-[0_8px_22px_-10px_rgba(212,175,55,0.5)] hover:shadow-[0_14px_28px_-10px_rgba(212,175,55,0.6)]',
  outlineDark:
    'border border-white/45 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#17191D]',
  outlineLight:
    'border border-[#17191D]/25 bg-white text-[#17191D] shadow-xs hover:border-[#17191D] hover:bg-[#17191D] hover:text-white',
  ghost:
    'text-[var(--brand-accent)] hover:text-[var(--brand-text-heading)] px-0 py-1 border-b border-current rounded-none',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const sizes =
    variant === 'ghost'
      ? 'text-sm font-semibold'
      : size === 'sm'
        ? 'px-5 py-2.5 text-sm font-semibold'
        : size === 'lg'
          ? 'px-8 py-3.5 text-[15px] font-semibold'
          : 'px-6 py-3 text-sm font-semibold';

  const shape =
    variant === 'ghost'
      ? ''
      : 'rounded-xl hover:-translate-y-0.5 active:translate-y-0';

  const classes = `focus-ring-brand group inline-flex items-center justify-center gap-2.5 font-heading transition-all duration-200 ${shape} ${sizes} ${
    VARIANTS[variant] || VARIANTS.primary
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
