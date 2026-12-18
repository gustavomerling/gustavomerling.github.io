import { X } from 'lucide-react';

export function HelpModal({ onClose }: { onClose(): void }) {
  return (
    <div className="overlay dim" onClick={onClose}>
      <div className="menu-card help" onClick={(e) => e.stopPropagation()}>
        <button className="btn ghost icon close" onClick={onClose} aria-label="Fechar">
          <X size={18} />
        </button>
        <h2>Como jogar</h2>
        <p>
          Os humanos vivem sozinhos: pegam galhos e pedras, acendem fogueira, fazem vara e pescam, assam o peixe, fazem machado,
          cortam árvores, constroem a casa (piso, paredes, janelas, porta e telhado), mobiliam (cama, mesa, cadeira, baú) e fazem
          picareta. De noite vão dormir: na cama, se tiverem, ou perto do fogo. Com fome e sem peixe, podem morrer.
        </p>
        <p>Você dá as ordens com a barra de baixo. Elas passam na frente da casa.</p>
        <ul>
          <li><b>1 Selecionar</b>: clique num humano para ver o inventário, as necessidades e o que está fazendo.</li>
          <li><b>2 Humano</b>: solte um humano. Cabem 2, e mais 2 a cada casa pronta.</li>
          <li><b>3 Cortar</b>: marque árvores (precisa de machado).</li>
          <li><b>4 Minerar</b>: marque blocos de pedra cinza (faz picareta se precisar). Cada golpe tira um bloco e dá 3 pedras.</li>
          <li><b>5 Caminho</b>: arraste para pintar; cada ladrilho gasta 1 pedra e andar nele é mais rápido. Sobre a água vira ponte (2 madeiras): o rio corta o mapa, e a ponte leva ao outro lado.</li>
          <li><b>6 Tocha</b>: marque onde quer luz à noite (1 galho + 1 madeira).</li>
          <li><b>7 Apagar</b>: arraste para tirar marcações.</li>
        </ul>
        <p className="muted">
          Câmera: arraste (ou botão direito nas ferramentas de pintar), roda para zoom, WASD ou setas. Espaço pausa, Esc abre o menu.
          Árvores, paredes e telhados ficam transparentes quando um humano está atrás ou dentro de casa.
        </p>
      </div>
    </div>
  );
}
