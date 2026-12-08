import type { ReactNode } from 'react';
import { RESUME } from '@/data/portfolio';

export function ResumeLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <a className={className} href={RESUME.href} download={RESUME.downloadName} onClick={onClick}>
      {children}
    </a>
  );
}
