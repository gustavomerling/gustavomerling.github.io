import { useState } from 'react';
import { Heart, MapPin, RotateCcw, Sparkles, X } from 'lucide-react';
import { ProcImage } from '../../../../photos/ProcImage';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { MonopolyLogin } from '../MonopolyLogin';
import { usePublicItems } from '../../../../device/DeviceContext';
import { MATCHA_CANDIDATES, type MatchaCandidate } from './matchaData';

interface MatchaAppProps {
  mobile: boolean;
  /** Existing Glasshouse session skips the sign-in page (SSO). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Singles web app: discover deck + matches behind the Glasshouse SSO. */
export function MatchaApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: MatchaAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [index, setIndex] = useState(0);
  const [matches, setMatches] = useState<MatchaCandidate[]>([]);
  const [lastMatch, setLastMatch] = useState<string | null>(null);

  const candidates = usePublicItems(MATCHA_CANDIDATES);
  const candidate = candidates[index] ?? null;

  const react = (liked: boolean) => {
    if (!candidate) return;
    if (liked && candidate.likesYou) {
      setMatches((prev) => (prev.some((m) => m.id === candidate.id) ? prev : [...prev, candidate]));
      setLastMatch(candidate.name);
    } else {
      setLastMatch(null);
    }
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setIndex(0);
    setMatches([]);
    setLastMatch(null);
  };

  if (!account) {
    return (
      <MonopolyLogin
        brandId="dating"
        name="Singles"
        title="Sign in to Singles"
        subtitle="Your match profile lives in your Glasshouse account. The most public room of all."
        learnMoreText="Learn more about Singles — stay that way."
        emailPlaceholder="you@glasshouse.social"
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
        }}
      />
    );
  }

  return (
    <div className={`bs-gh${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head bs-gh-head--center">
        <span className="bs-gh-logo">
          <LogotypeView id="dating" kind="brand" name="Singles" palette={palette} />
        </span>
      </header>

      <div className="bs-gh-body-grid bs-matcha-body">
        <div className="bs-gh-feed">
          {lastMatch && (
            <p className="bs-matcha-banner" role="status">
              <Sparkles size={15} aria-hidden /> It is a match with {lastMatch}. Say hello in Chat — everyone can watch.
            </p>
          )}

          {candidate ? (
            <>
              <article className="bs-gh-card bs-matcha-card">
                <div className="bs-matcha-photo">
                  <ProcImage kind="photo" seed={candidate.id} alt={`Profile photo for ${candidate.name}`} />
                  <span className="bs-matcha-phototext">
                    <strong>
                      {candidate.name}, {candidate.age}
                    </strong>
                    <span>
                      <MapPin size={12} aria-hidden /> {candidate.distance}
                    </span>
                  </span>
                </div>
                <div className="bs-matcha-cardbody">
                  <p>{candidate.bio}</p>
                  <span className="bs-matcha-chips">
                    {candidate.interests.map((interest) => (
                      <span key={interest} className="bs-matcha-chip">
                        {interest}
                      </span>
                    ))}
                  </span>
                </div>
              </article>

              <div className="bs-matcha-actions">
                <button
                  type="button"
                  className="bs-matcha-pass"
                  onClick={() => react(false)}
                  aria-label={`Pass on ${candidate.name}`}
                >
                  <X size={24} aria-hidden />
                </button>
                <button
                  type="button"
                  className="bs-matcha-like"
                  onClick={() => react(true)}
                  aria-label={`Like ${candidate.name}`}
                >
                  <Heart size={24} aria-hidden />
                </button>
              </div>
            </>
          ) : (
            <section className="bs-gh-card bs-matcha-empty">
              <p>
                <strong>That is everyone nearby.</strong>
              </p>
              <p className="bs-gh-muted">Matches rarely. When they do, they are on this screen.</p>
              <button type="button" className="bs-gh-action" onClick={restart}>
                <RotateCcw size={14} aria-hidden /> Start over
              </button>
            </section>
          )}
        </div>

        <aside className="bs-gh-card bs-matcha-side" aria-label="Your matches">
          <h3 className="bs-gh-h">Matches ({matches.length})</h3>
          {matches.length === 0 ? (
            <p className="bs-gh-muted">No matches yet. Like someone who already likes you.</p>
          ) : (
            matches.map((match) => (
              <span key={match.id} className="bs-gh-personrow">
                <ProcImage kind="avatar" seed={match.name} alt="" className="bs-gh-avatar bs-gh-avatar--img" />
                <span className="bs-gh-persontext">
                  <strong>{match.name}</strong>
                  <span className="bs-gh-muted">{match.distance}</span>
                </span>
              </span>
            ))
          )}
        </aside>
      </div>

      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        Learn more about Singles — stay that way.
      </button>
    </div>
  );
}
