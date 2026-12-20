import type { ReactNode } from 'react';
import { BrandLogo } from '../../BrandLogo';
import { MonopolyLogo } from '../../MonopolyLogo';
import { monopolySiteSubjectById } from '../genericSite';
import type { GenericSiteSpec, SiteSubject } from '../siteTypes';

interface SiteFooterProps {
  spec: GenericSiteSpec;
  /** Navigates the modal to another subject's site (brand -> its monopoly). */
  onNavigateSubject?: (subject: SiteSubject) => void;
}

/** Minimal footer: icon + copyright. On brand sites the monopoly name links to its site. */
export function SiteFooter({ spec, onNavigateSubject }: SiteFooterProps) {
  const { subject } = spec;
  const monopolySubject =
    subject.kind === 'brand' ? monopolySiteSubjectById(subject.monopolyId) : null;

  // Brand note reads "© 2026 Name — a Monopoly company. ...": link the name.
  let note: ReactNode = spec.footer.note;
  if (monopolySubject && onNavigateSubject) {
    const at = spec.footer.note.indexOf(subject.monopolyName);
    if (at >= 0) {
      note = (
        <>
          {spec.footer.note.slice(0, at)}
          <button
            type="button"
            className="bs-footer-link"
            onClick={() => onNavigateSubject(monopolySubject)}
            aria-label={`Visit the ${subject.monopolyName} website`}
          >
            {subject.monopolyName}
          </button>
          {spec.footer.note.slice(at + subject.monopolyName.length)}
        </>
      );
    }
  }

  return (
    <footer className="bs-footer">
      {subject.kind === 'brand' ? (
        <BrandLogo brandId={subject.id} size={30} palette={subject.palette} />
      ) : (
        <MonopolyLogo monopolyId={subject.monopolyId} size={30} />
      )}
      <p className="bs-footer-note">{note}</p>
    </footer>
  );
}
