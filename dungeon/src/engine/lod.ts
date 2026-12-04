import * as THREE from 'three'

/**
 * Nível de detalhe por distância: quanto menor a coisa, mais cedo ela some.
 * Uma taça (14 cm) some a ~18 m; um arbusto (90 cm) a ~50 m; uma alça de
 * baú some antes do baú. Junto com a névoa, ninguém percebe a troca.
 */
export function hideDistance(size: number) {
  return 12 + size * 45
}

/** Abaixo disso (raio da esfera envolvente, m) uma peça de móvel é "detalhe". */
export const DETAIL_RADIUS = 0.08
/** Distância em que os detalhes de móveis somem. */
export const DETAIL_FAR = 16

interface Entry {
  obj: THREE.Object3D
  far2: number
}

/**
 * Liga/desliga a visibilidade de objetos pela distância à câmera. A posição
 * vem do matrixWorld (vale para peças que se movem, como portas abrindo).
 * Esconder não tira do raycast (dá para mirar/pegar algo que sumiu de longe).
 */
export class DistanceLod {
  private entries: Entry[] = []

  add(obj: THREE.Object3D, far: number) {
    this.entries.push({ obj, far2: far * far })
  }

  /** Tira todos os objetos dentro de `root` (ao remover um móvel/objeto). */
  removeWithin(root: THREE.Object3D) {
    const inside = new Set<THREE.Object3D>()
    root.traverse((o) => inside.add(o))
    this.entries = this.entries.filter((e) => !inside.has(e.obj))
  }

  clear() {
    this.entries = []
  }

  update(eye: THREE.Vector3) {
    for (const { obj, far2 } of this.entries) {
      const e = obj.matrixWorld.elements
      const dx = e[12] - eye.x
      const dy = e[13] - eye.y
      const dz = e[14] - eye.z
      obj.visible = dx * dx + dy * dy + dz * dz < far2
    }
  }

  /** Detalhes pequenos de um modelo (alças, aros, pregos) para sumirem de longe. */
  addDetails(root: THREE.Object3D, far = DETAIL_FAR) {
    root.updateMatrixWorld(true)
    const s = new THREE.Vector3()
    root.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || o === root) return
      const g = o.geometry
      if (!g.boundingSphere) g.computeBoundingSphere()
      o.getWorldScale(s)
      if (g.boundingSphere!.radius * Math.max(s.x, s.y, s.z) < DETAIL_RADIUS) this.add(o, far)
    })
  }
}
