import * as THREE from 'three'

// Chão do sandbox: plano cinza claro com grid branca de 1 m. Sem buraco nem piscina.

const FLOOR_HALF = 100 // metade do tamanho do chão
const GRID_STEP = 1
const GRID_Y = 0.01
const GRID_COLOR = 0xffffff
const FLOOR_COLOR = 0xc4cad3 // cinza claro, para a grid branca aparecer

// Monta o chão e a grid
export function buildGround(scene) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(FLOOR_HALF * 2, FLOOR_HALF * 2),
    new THREE.MeshStandardMaterial({ color: FLOOR_COLOR, roughness: 0.9 }),
  )
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)

  const H = FLOOR_HALF
  const gridPoints = []
  for (let c = -H; c <= H; c += GRID_STEP) {
    gridPoints.push(-H, GRID_Y, c, H, GRID_Y, c) // linha ao longo de X
    gridPoints.push(c, GRID_Y, -H, c, GRID_Y, H) // linha ao longo de Z
  }
  const gridGeometry = new THREE.BufferGeometry()
  gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3))
  scene.add(new THREE.LineSegments(gridGeometry, new THREE.LineBasicMaterial({ color: GRID_COLOR })))
}
