import { useGame } from '../../game/store';
import { SOURCE_APPS } from '../data/sourceApps';

interface SourceAppProps {
  kind: string;
}

/** Visualizador simples para apps de fonte (Mapas, Fotos, Banco, Corridas). */
export function SourceApp({ kind }: SourceAppProps) {
  const profile = useGame((s) => s.osProfile);
  const data = SOURCE_APPS[kind];
  if (!data) {
    return <div className="app-empty">App não encontrado.</div>;
  }
  return (
    <div className="app-source">
      <div className="app-toolbar">
        <span style={{ color: data.accent, fontWeight: 700 }}>{data.title.charAt(0)}</span>
        <strong>{data.title}</strong>
        <span className="notes-state">{profile === 'work' ? 'Trabalho' : 'Marina'}</span>
      </div>
      <div className="app-source-body">
        <p className="app-source-intro">{data.intro}</p>
        {data.sections.map((section, i) => (
          <section key={i} className="app-source-section">
            <h4>{section.title}</h4>
            {section.items.map((item, j) => (
              <div key={j} className="app-source-item">
                <div className="app-source-item-head">
                  <strong>{item.title}</strong>
                  {item.meta && <small>{item.meta}</small>}
                </div>
                {item.lines?.map((line, k) => (
                  <p key={k}>{line}</p>
                ))}
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function MapsApp() {
  return <SourceApp kind="maps" />;
}

export function PhotosApp() {
  return <SourceApp kind="photos" />;
}

export function BankApp() {
  return <SourceApp kind="bank" />;
}

export function RidesApp() {
  return <SourceApp kind="rides" />;
}
