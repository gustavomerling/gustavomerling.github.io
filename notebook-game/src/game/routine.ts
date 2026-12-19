// Fases do dia e o relógio do jogo (minutos desde 00h).
export type Phase = 'box' | 'coffee' | 'work' | 'order' | 'food' | 'investigate' | 'sleep';

export const CLOCK = {
  wake: 8 * 60,
  workEnd: 18 * 60,
  midnight: 24 * 60,
  /** 8h → 18h em 5 s e 18h → 00h em 5 s. */
  workRate: (10 * 60) / 5,
  nightRate: (6 * 60) / 5,
} as const;

/** Segundos até o entregador deixar o pedido na recepção. */
export const FOOD_DELAY = 4;

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function formatClock(minutes: number, seconds = false) {
  const total = Math.floor(minutes * 60);
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  return seconds ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}`;
}

/** Texto do cartão, na voz de quem sumiu. Atualizado pela história gerada. */
export const NOTE = {
  lines: [
    'Se esta caixa chegou até você, é porque eu não pude voltar.',
    'Só você consegue abrir o que está aqui dentro. Não conte para ninguém.',
    'Lembre que Fomos Felizes Naquele Sítio Antigo.',
  ],
  sign: 'Marina',
  /** Iniciais maiúsculas da frase. */
  password: 'LFFNSA',
};

/** Atualiza o bilhete com a história gerada. */
export function updateNote(lines: string[], sign: string, password: string) {
  NOTE.lines = lines;
  NOTE.sign = sign;
  NOTE.password = password;
}
