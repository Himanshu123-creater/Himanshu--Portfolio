import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  external?: boolean;
  download?: string;
  onClick?: () => void;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'primary',
  href,
  external = false,
  download,
  onClick,
  icon,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC143C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D] cursor-pointer';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#DC143C] text-white shadow-[0_0_28px_rgba(220,20,60,0.35)] hover:bg-[#e51942] hover:shadow-[0_0_38px_rgba(220,20,60,0.55)] active:scale-[0.98]'
      : 'border border-white/15 bg-white/[0.03] text-[#F4F4F6] backdrop-blur-md hover:border-[#DC143C]/60 hover:bg-white/[0.07] hover:text-white active:scale-[0.98]';

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label={ariaLabel}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
