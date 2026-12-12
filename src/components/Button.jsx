import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#0A9BFF] text-white hover:bg-[#0082DB] shadow-sm shadow-[#0A9BFF]/20 hover:shadow-md hover:shadow-[#0A9BFF]/25 focus-visible:ring-[#0A9BFF]',
  secondary:
    'bg-white text-[#0A2540] border border-slate-300 hover:border-[#0A9BFF] hover:text-[#0A9BFF] shadow-xs focus-visible:ring-[#0A9BFF]',
  navy:
    'bg-[#0A2540] text-white hover:bg-[#13365B] shadow-sm focus-visible:ring-[#0A2540]',
  ghost:
    'bg-transparent text-[#0A2540] hover:bg-slate-100 focus-visible:ring-[#0A9BFF]',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs font-semibold rounded-lg',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-lg',
  lg: 'px-6 py-3.5 text-sm sm:text-base font-semibold rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ].join(' ');

  if (props.href) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
