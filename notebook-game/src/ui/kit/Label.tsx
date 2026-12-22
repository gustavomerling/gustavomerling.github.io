import type { ReactNode } from 'react';

interface LabelProps {
  children: ReactNode;
  /** Printed next to the barcode, at the bottom. */
  foot?: ReactNode;
  wide?: boolean;
}

/** The shipping label every menu is printed on. */
export function Label({ children, foot, wide }: LabelProps) {
  return (
    <section className={`label${wide ? ' label-wide' : ''}`}>
      {children}
      <footer className="label-foot">
        <i className="label-barcode" aria-hidden />
        {foot}
      </footer>
    </section>
  );
}
