// No Windows, abrir o terminal em "c:\..." (drive minúsculo) faz o vitest carregar
// dois módulos diferentes e falhar com "reading 'config'". Normaliza o drive e roda.
import { spawnSync } from 'node:child_process'

const cwd = process.cwd().replace(/^[a-z]:/, (d) => d.toUpperCase())
const { status } = spawnSync('npx', ['vitest', 'run', ...process.argv.slice(2)], { cwd, stdio: 'inherit', shell: true })
process.exit(status ?? 1)
