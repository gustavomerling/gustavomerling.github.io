/**
 * Layout da "pele" dos personagens de blocos: um atlas de 64×64 onde cada
 * parte do corpo é uma caixa desdobrada (rede de cubo). A textura pinta nessas
 * regiões e a geometria mapeia cada face da caixa para a mesma região: 1 pixel
 * da textura = 1 "pixel" do corpo.
 *
 * Rede de uma caixa w×h×d (largura, altura, profundidade) com origem (ox, oy):
 *
 *            [ topo w×d ][ base w×d ]
 *  [dir d×h ][ frente w×h ][ esq d×h ][ costas w×h ]
 *
 * Direita/esquerda são do PERSONAGEM (ele olha para +Z; a direita dele é -X).
 * Cada face aparece como é vista de fora, em pé; a fileira de baixo dá a volta
 * no corpo sem costura.
 */

export const SKIN_SIZE = 64

export type BodyPart = 'head' | 'body' | 'armR' | 'armL' | 'legR' | 'legL' | 'footR' | 'footL'
export type Face = 'top' | 'bottom' | 'right' | 'front' | 'left' | 'back'

export interface PartLayout {
  /** Tamanho em pixels: largura (X), altura (Y), profundidade (Z). */
  w: number
  h: number
  d: number
  /** Canto superior esquerdo da rede no atlas. */
  ox: number
  oy: number
}

/** Proporções clássicas de boneco de blocos: 8 de cabeça, 12 de tronco, 12 de perna. */
export const PARTS: Record<BodyPart, PartLayout> = {
  head: { w: 8, h: 8, d: 8, ox: 0, oy: 0 },
  body: { w: 8, h: 12, d: 4, ox: 0, oy: 16 },
  armR: { w: 4, h: 12, d: 4, ox: 32, oy: 16 },
  armL: { w: 4, h: 12, d: 4, ox: 48, oy: 16 },
  legR: { w: 4, h: 12, d: 4, ox: 0, oy: 32 },
  legL: { w: 4, h: 12, d: 4, ox: 16, oy: 32 },
  // Bico da bota: sai 2 px para a frente da perna (em primeira pessoa é o que se vê dos pés)
  footR: { w: 4, h: 2, d: 3, ox: 32, oy: 32 },
  footL: { w: 4, h: 2, d: 3, ox: 48, oy: 32 },
}

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

/** Região do atlas de uma face. */
export function faceRect(p: PartLayout, face: Face): Rect {
  const { w, h, d, ox, oy } = p
  switch (face) {
    case 'top':
      return { x: ox + d, y: oy, w, h: d }
    case 'bottom':
      return { x: ox + d + w, y: oy, w, h: d }
    case 'right':
      return { x: ox, y: oy + d, w: d, h }
    case 'front':
      return { x: ox + d, y: oy + d, w, h }
    case 'left':
      return { x: ox + d + w, y: oy + d, w: d, h }
    case 'back':
      return { x: ox + 2 * d + w, y: oy + d, w, h }
  }
}

/** As 4 faces laterais na ordem da volta (direita → frente → esquerda → costas). */
export const SIDES: Face[] = ['right', 'front', 'left', 'back']
