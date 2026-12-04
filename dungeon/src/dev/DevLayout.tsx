import { ArrowLeft, Box, Library } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link, NavLink, Outlet } from 'react-router'

const linkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  color: isActive ? 'var(--ui-accent)' : 'var(--ui-muted)',
  textDecoration: 'none',
  fontWeight: isActive ? 'bold' : 'normal',
})

/** Moldura do /dev: barra de navegação + conteúdo. */
export default function DevLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <nav style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid var(--ui-line)', background: 'var(--ui-bg)', fontSize: 14 }}>
        <strong style={{ letterSpacing: 2 }}>DEV</strong>
        <NavLink to="/dev" end style={linkStyle}>
          <Library size={15} aria-hidden /> Biblioteca
        </NavLink>
        <NavLink to="/dev/sandbox" style={linkStyle}>
          <Box size={15} aria-hidden /> Sandbox
        </NavLink>
        <div style={{ flex: 1 }} />
        <Link to="/" style={{ ...linkStyle({ isActive: false }) }}>
          <ArrowLeft size={15} aria-hidden /> jogo
        </Link>
      </nav>
      <main style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Outlet />
      </main>
    </div>
  )
}
