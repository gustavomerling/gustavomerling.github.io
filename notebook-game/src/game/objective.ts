import { inApartment } from './places';
import type { GameState } from './slices/types';

/** O que fazer agora, a partir do estado. Mostrado no canto da tela. */
export function objectiveOf(s: GameState): { text: string; key?: string } {
  switch (s.phase) {
    case 'box':
      if (!s.noteRead) return { text: s.held === 'box' ? 'Levar a caixa para dentro do apartamento' : 'Pegar a caixa no corredor' };
      if (s.held === 'note') return { text: 'Grudar o bilhete na parede ou deixar numa superfície' };
      return { text: 'Abrir a caixa' };
    case 'coffee':
      return { text: s.held === 'coffee' ? 'Tomar o café' : 'Pegar um café na cafeteira' };
    case 'work':
      return { text: s.seat === 'work' ? 'Trabalhando' : 'Trabalhar no notebook do trabalho' };
    case 'order':
      return { text: 'Pedir um iFood pelo celular', key: 'C' };
    case 'food':
      if (s.held === 'food') return { text: 'Levar o iFood para a mesa do apartamento' };
      if (s.placed.food) return { text: inApartment(s.placed.food.pos) ? 'Comer' : 'Buscar o iFood na recepção' };
      return { text: 'Esperar o iFood chegar' };
    case 'investigate':
      return { text: s.seat === 'case' ? 'Investigando' : 'Investigar o notebook recebido' };
    case 'sleep':
      return { text: 'Hora de dormir' };
  }
}
