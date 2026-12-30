import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../site.config';

export function LogoMark({ className = 'w-6 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 20L5.5 11H10L6.5 20H2Z" fill={SITE_CONFIG.theme.colors.accentOrange} />
      <path d="M10.5 20L15 6H19.5L15 20H10.5Z" fill={SITE_CONFIG.theme.colors.accentOrange} />
      <path d="M19 20L24.5 2H28L22.5 20H19Z" fill={SITE_CONFIG.theme.colors.accentOrange} />
    </svg>
  );
}

export function SignalBarsIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 14" fill="none" aria-hidden="true" className={className}>
      <rect x="1.5" y="8" width="3" height="5" fill="currentColor" />
      <rect x="6.5" y="4.5" width="3" height="8.5" fill="currentColor" />
      <rect x="11.5" y="1" width="3" height="12" fill="currentColor" />
    </svg>
  );
}

export function SectionTag({
  label,
  dark = false,
  className = '',
}: {
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 font-mono-label text-[11px] font-semibold tracking-[0.16em] ${
        dark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
      } ${className}`}
    >
      <span
        className="inline-block font-bold text-[#FF4D1F] -skew-x-12 text-xs leading-none"
        aria-hidden="true"
      >
        /
      </span>
      <span>{label}</span>
    </div>
  );
}

export function TwoToneHeading({
  lead,
  muted,
  dark = false,
  accentMuted = false,
  as: Tag = 'h2',
  className = '',
}: {
  lead: string;
  muted: string;
  dark?: boolean;
  accentMuted?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}) {
  const leadColor = dark ? 'text-white' : 'text-[#0D1014]';
  const mutedColor = accentMuted
    ? 'text-[#FF4D1F]'
    : dark
      ? 'text-[#8A94A6]'
      : 'text-[#646E7E]';

  return (
    <Tag
      className={`font-heading font-black uppercase tracking-[-0.03em] leading-[0.96] ${className}`}
    >
      <span className={leadColor}>{lead}</span>
      <span className={mutedColor}>{muted}</span>
    </Tag>
  );
}

interface SkewButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'light' | 'dark' | 'outline-dark' | 'outline-light';
  href?: string;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
  className?: string;
  showEndCap?: boolean;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function SkewButton({
  children,
  variant = 'primary',
  href,
  to,
  onClick,
  type = 'button',
  target,
  rel,
  className = '',
  showEndCap = true,
  size = 'md',
  fullWidth = false,
}: SkewButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'text-[11px] h-9'
      : size === 'lg'
        ? 'text-[13px] h-13'
        : 'text-[12px] h-11';

  const padClasses =
    size === 'sm' ? 'px-4' : size === 'lg' ? 'px-6' : 'px-5';

  const variantClasses: Record<NonNullable<SkewButtonProps['variant']>, string> = {
    primary: 'bg-[#FF4D1F] text-white hover:bg-[#E63D12]',
    light: 'bg-white text-[#0D1014] hover:bg-[#E6E9EF]',
    dark: 'bg-[#0D1014] text-white hover:bg-[#1B222C]',
    'outline-dark':
      'bg-transparent text-white border border-white/25 hover:border-[#FF4D1F] hover:text-[#FF4D1F]',
    'outline-light':
      'bg-transparent text-[#0D1014] border border-[#0D1014]/25 hover:border-[#FF4D1F] hover:text-[#FF4D1F]',
  };

  const endCapColors: Record<NonNullable<SkewButtonProps['variant']>, string> = {
    primary: 'bg-[#0D1014] text-white',
    light: 'bg-[#0D1014] text-[#FF4D1F]',
    dark: 'bg-[#FF4D1F] text-white',
    'outline-dark': 'bg-[#FF4D1F] text-white',
    'outline-light': 'bg-[#0D1014] text-white',
  };

  const hasCap =
    showEndCap && (variant === 'primary' || variant === 'dark' || variant === 'light');

  const innerContent = (
    <span
      className={`group relative inline-flex items-stretch -skew-x-12 font-mono-label font-semibold overflow-hidden transition-colors duration-200 ${
        fullWidth ? 'w-full' : ''
      } ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center ${
          fullWidth ? 'flex-1' : ''
        } ${padClasses}`}
      >
        <span className="skew-x-12 inline-flex items-center gap-2 whitespace-nowrap">
          {children}
        </span>
      </span>
      {hasCap && (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center px-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 ${endCapColors[variant]}`}
        >
          <span className="skew-x-12 inline-flex items-center">
            <SignalBarsIcon className="w-3.5 h-3.5" />
          </span>
        </span>
      )}
    </span>
  );

  const wrapperClass = fullWidth
    ? 'block w-full focus-visible:outline-offset-4'
    : 'inline-block focus-visible:outline-offset-4';

  if (to) {
    return (
      <Link to={to} className={wrapperClass}>
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={wrapperClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${wrapperClass} cursor-pointer`}
    >
      {innerContent}
    </button>
  );
}

export function MonoTextLink({
  to,
  href,
  children,
  dark = false,
  className = '',
}: {
  to?: string;
  href?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  const content = (
    <span
      className={`group inline-flex items-center gap-2.5 font-mono-label text-xs font-semibold tracking-[0.14em] link-underline pb-0.5 ${
        dark ? 'text-white' : 'text-[#0D1014]'
      } ${className}`}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="w-3.5 h-3.5 text-[#FF4D1F] transition-transform duration-300 group-hover:translate-x-1"
      >
        <path
          d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
      </svg>
    </span>
  );

  if (to) {
    return <Link to={to}>{content}</Link>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  eager = false,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  style?: React.CSSProperties;
}) {
  const [errored, setErrored] = React.useState(false);

  if (errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#151A21] via-[#0D1014] to-[#1D242E] ${className}`}
        style={style}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setErrored(true)}
      className={`object-cover ${className}`}
      style={style}
    />
  );
}
