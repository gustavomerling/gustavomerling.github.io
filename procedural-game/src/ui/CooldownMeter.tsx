import { useEffect, useRef } from 'react'
import { attackCooldownFraction } from '../game/combat'
import { combat } from '../game/runtime'
import { shieldFraction } from '../game/shield'

/**
 * Anéis em volta da mira: dentro a recarga da bola de fogo, fora a energia do escudo
 * (esvazia enquanto levantado, enche na recarga; vermelho quando quebrou e ainda não encheu).
 * O escudo em si é o quadrado azul na frente da câmera (`render/ShieldMesh.tsx`).
 * Muda a cada frame, então não passa pelo React: um requestAnimationFrame lê o combate e escreve no estilo.
 */
export function CooldownMeter() {
  const ring = useRef<HTMLDivElement>(null)
  const shield = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const tick = () => {
      const s = combat.shield
      ring.current?.style.setProperty('--cooldown', String(attackCooldownFraction(combat)))
      shield.current?.style.setProperty('--shield', String(shieldFraction(s)))
      shield.current?.classList.toggle('up', s.up)
      shield.current?.classList.toggle('broken', s.broken)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  return (
    <>
      <div ref={shield} className="shield-ring" aria-hidden />
      <div ref={ring} className="cooldown" aria-hidden />
    </>
  )
}
