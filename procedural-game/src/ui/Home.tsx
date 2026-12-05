export type HomeEntry = {
  href: string
  title: string
  description: string
  milestone: string
  ready: boolean
  params?: string
}

function EntryCard({ entry }: { entry: HomeEntry }) {
  const body = (
    <>
      <header>
        <h2>{entry.title}</h2>
        <span className={entry.ready ? 'home-badge' : 'home-badge planned'}>{entry.ready ? entry.milestone : 'em breve'}</span>
      </header>
      <p>{entry.description}</p>
      {entry.params && <code>{entry.params}</code>}
    </>
  )
  if (!entry.ready) return <li className="home-card planned">{body}</li>
  return (
    <li className="home-card">
      <a href={entry.href}>{body}</a>
    </li>
  )
}

/** Página inicial: índice das rotas do projeto (jogo, ferramentas e laboratórios). */
export function Home({ entries }: { entries: HomeEntry[] }) {
  return (
    <main className="home">
      <header className="home-head">
        <h1>Procedural FPS</h1>
        <p className="hint">FPS de magia em masmorras procedurais. Cada página abaixo testa uma parte do jogo isolada.</p>
      </header>
      <ul className="home-grid">
        {entries.map((entry) => (
          <EntryCard key={entry.href} entry={entry} />
        ))}
      </ul>
    </main>
  )
}
