import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MagneticPull } from './Motion';

type ButtonVariant = 'navy' | 'bronze' | 'outline-light' | 'outline-dark';

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 rounded-[6px] border px-5 py-2.5 text-[14px] font-medium leading-none transition-all duration-150 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B292] focus-visible:ring-offset-2 cursor-pointer select-none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  navy: 'border-[#1D213E] bg-[#1D213E] text-white hover:bg-[#2A3056] hover:border-[#2A3056]',
  bronze: 'border-[#D5B292] bg-[#D5B292] text-[#14182F] hover:bg-[#DFC2A7] hover:border-[#DFC2A7]',
  'outline-light':
    'border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50',
  'outline-dark':
    'border-black/15 bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] hover:border-black/25',
};

interface ActionLinkProps {
  to: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

export function ActionLink({
  to,
  variant = 'navy',
  className = '',
  children,
}: ActionLinkProps) {
  return (
    <MagneticPull>
      <Link to={to} className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}>
        {children}
      </Link>
    </MagneticPull>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function ActionButton({
  variant = 'navy',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <MagneticPull>
      <button {...props} className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}>
        {children}
      </button>
    </MagneticPull>
  );
}
