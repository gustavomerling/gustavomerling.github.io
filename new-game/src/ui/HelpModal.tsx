import { X } from 'lucide-react';
import { tr } from '../i18n';

export function HelpModal({ onClose }: { onClose(): void }) {
  return (
    <div className="overlay dim" onClick={onClose}>
      <div className="menu-card help" onClick={(e) => e.stopPropagation()}>
        <button className="btn ghost icon close" onClick={onClose} aria-label={tr('Fechar', 'Close')}>
          <X size={18} />
        </button>
        <h2>{tr('Como jogar', 'How to play')}</h2>
        <p>
          {tr(
            'Os humanos vivem sozinhos: pegam galhos e pedras, acendem fogueira, pescam e assam peixe, fazem ferramentas, cortam árvores, constroem e mobiliam a casa. Depois a vila cresce: cada casa ganha uma roça (arar, plantar, regar com balde, colher legumes), um caminho de pedra até a vizinha, uma ponte sobre o rio e um cercado onde domesticam galinhas que botam ovos. Dormem quando estão cansados (na cama, se tiverem, ou perto do fogo) e, descansados, podem seguir acordados de noite.',
            'Humans live on their own: they gather branches and stones, light a campfire, fish and cook, make tools, chop trees, then build and furnish a house. Then the village grows: each house gets a farm (till, plant, water with a bucket, harvest vegetables), a stone path to the neighbor, a bridge over the river and a pen where they tame egg-laying chickens. They sleep when tired (in bed if they have one, or by the fire) and, once rested, may stay awake at night.',
          )}
        </p>
        <p>
          {tr(
            'Cada humano tem um ofício (agricultor, lenhador, pedreiro, pastor ou pescador): faz primeiro o seu trabalho e faz mais rápido. Quem chega sem casa pode dividir a de quem mora sozinho; a casa ganha um quarto novo com outra cama. Um casal com duas camas e bem alimentado pode ter um filho, que cresce em dois dias. De vez em quando chega um visitante pela borda: traz um presente e às vezes fica.',
            'Each human has a trade (farmer, woodcutter, mason, herder or fisher): they do that work first, and faster. Newcomers without a home can share the house of someone living alone; the house gets a new room with another bed. A well-fed couple with two beds can have a child, who grows up in two days. Now and then a visitor arrives from the edge: they bring a gift and sometimes stay.',
          )}
        </p>
        <ul>
          <li>{tr('1 Selecionar: clique num humano para ver ofício, inventário, necessidades e o que está fazendo.', '1 Select: click a human to see their trade, inventory, needs and what they are doing.')}</li>
          <li>{tr('2 Humano: solte um humano. Cabem 2, e mais 2 a cada casa pronta e a cada andar.', '2 Human: drop a human. Room for 2, plus 2 per finished house and per floor.')}</li>
          <li>{tr('A vila cresce sozinha: casa cheia (uma cama por morador) vira prédio, com escada interna, até 4 andares. Cada andar ganha uma cama e +2 de população.', 'The village grows on its own: a full house (one bed per resident) becomes a building with an inner staircase, up to 4 floors. Each floor adds a bed and +2 population.')}</li>
        </ul>
        <p>
          {tr(
            'Cada objetivo cumprido mostra uma conquista e pausa o jogo. Todos feitos = vitória.',
            'Each completed objective shows an achievement and pauses the game. Complete them all to win.',
          )}
        </p>
        <p className="muted">
          {tr(
            'Velocidades: 1 = tempo real, 2 = 5×, 3 = 10×, 4 = 20×; espaço pausa, Esc abre o menu. Câmera: arraste, roda para zoom, WASD ou setas; Q e E giram 90°. V alterna a casa completa e a casa de boneca (sem telhado e sem as paredes da frente, para ver dentro).',
            'Speeds: 1 = real time, 2 = 5×, 3 = 10×, 4 = 20×; space pauses, Esc opens the menu. Camera: drag, wheel to zoom, WASD or arrows; Q and E rotate 90°. V switches between the full house and the dollhouse (no roof and no front walls, to see inside).',
          )}
        </p>
      </div>
    </div>
  );
}
