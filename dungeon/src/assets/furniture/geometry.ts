import * as THREE from 'three'

/**
 * Caixa com materiais por face. `uv`:
 * - 'world': 1 repetição da textura por metro (madeira/pedra contínua, sem esticar);
 * - 'stretch': a textura inteira em cada face (ex.: folha da porta).
 *
 * Ordem das faces do BoxGeometry: +X, -X, +Y, -Y, +Z, -Z.
 */
export function box(
  w: number,
  h: number,
  d: number,
  material: THREE.Material | THREE.Material[],
  uv: 'world' | 'stretch' = 'world',
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d)
  if (uv === 'world') {
    // Tamanho (u, v) de cada face em metros
    const dims: [number, number][] = [
      [d, h], [d, h],
      [w, d], [w, d],
      [w, h], [w, h],
    ]
    const attr = geo.getAttribute('uv') as THREE.BufferAttribute
    for (let f = 0; f < 6; f++)
      for (let i = 0; i < 4; i++) {
        const k = f * 4 + i
        attr.setXY(k, attr.getX(k) * dims[f][0], attr.getY(k) * dims[f][1])
      }
    attr.needsUpdate = true
  }
  return new THREE.Mesh(geo, material)
}

/** Cilindro low-poly (8 lados por padrão, bem Daggerfall) com UV em metros. */
export function cylinder(rTop: number, rBottom: number, h: number, material: THREE.Material, segments = 8): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, h, segments)
  const circ = Math.PI * (rTop + rBottom)
  scaleUV(geo, circ, h)
  return new THREE.Mesh(geo, material)
}

/** Sólido de revolução a partir de um perfil [raio, altura] de baixo para cima (barril, caldeirão). */
export function lathe(profile: [number, number][], material: THREE.Material, segments = 8): THREE.Mesh {
  const geo = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  )
  const maxR = Math.max(...profile.map(([r]) => r))
  const h = profile[profile.length - 1][1] - profile[0][1]
  scaleUV(geo, Math.PI * 2 * maxR, Math.abs(h))
  return new THREE.Mesh(geo, material)
}

function scaleUV(geo: THREE.BufferGeometry, su: number, sv: number) {
  const attr = geo.getAttribute('uv') as THREE.BufferAttribute
  for (let k = 0; k < attr.count; k++) attr.setXY(k, attr.getX(k) * su, attr.getY(k) * sv)
  attr.needsUpdate = true
}

/**
 * Faz a UV (0..1) do mesh apontar só para uma região da textura — atlas
 * simples, ex.: um dos quatro couros coloridos da textura de capa de livro.
 */
export function uvRegion<T extends THREE.Mesh>(mesh: T, u0: number, v0: number, su: number, sv: number): T {
  const attr = mesh.geometry.getAttribute('uv') as THREE.BufferAttribute
  for (let k = 0; k < attr.count; k++) attr.setXY(k, u0 + attr.getX(k) * su, v0 + attr.getY(k) * sv)
  attr.needsUpdate = true
  return mesh
}

/** Adiciona `mesh` em `parent` na posição dada (centro da peça) e devolve o mesh. */
export function put<T extends THREE.Object3D>(parent: THREE.Object3D, mesh: T, x: number, y: number, z: number): T {
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

/** Detalhe miúdo que não precisa fazer sombra (economiza caixas de sombra). */
export function noShadow<T extends THREE.Object3D>(obj: T): T {
  obj.traverse((o) => (o.userData.noShadow = true))
  return obj
}
