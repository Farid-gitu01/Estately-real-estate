import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Minimal architectural emblem paired with ESTATELY wordmark.
 */
export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const strokeColor = variant === 'light' ? '#F7F5EF' : '#173C32';
  const accentColor = '#C6A66B';
  const textColor = variant === 'light' ? 'text-ivory' : 'text-forest';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal architectural portal & pitched roofline */}
        <path
          d="M5 27V13.5L16 5L27 13.5V27"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="square"
        />
        <line x1="3" y1="27" x2="29" y2="27" stroke={strokeColor} strokeWidth="1.4" />
        <path
          d="M12.5 27V16.5H19.5V27"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="square"
        />
        <line x1="16" y1="10" x2="16" y2="13.5" stroke={accentColor} strokeWidth="1.4" />
      </svg>
      <span
        className={`font-serif text-[1.45rem] font-semibold tracking-[0.26em] uppercase leading-none ${textColor}`}
      >
        Estately
      </span>
    </span>
  );
};
