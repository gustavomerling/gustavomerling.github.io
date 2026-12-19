/** E-mail game (minigame de trabalho): 3 e-mails procedurais com 2 respostas cada, uma certa. Dados e regras puras, sem React. */

export interface MailQuestion {
  id: string;
  from: string;
  subject: string;
  time: string;
  body: string;
  /** Duas respostas possíveis: uma certa e uma errada, em ordem sorteada. */
  options: [string, string];
  /** Índice da resposta certa em `options`. */
  answer: 0 | 1;
}

export const MAIL_GAME_ROUND = 3;

const REMETENTES = ['Equipe Financeiro', 'Setor de Compras', 'Recursos Humanos', 'Diretoria', 'Logística', 'Atendimento'];
const DIAS = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira'];
const SALAS = ['sala 2', 'sala 3', 'sala 4', 'sala 5'];
const HORAS = ['9h', '10h', '11h', '14h', '15h', '16h', '17h'];
const ARQUIVOS = ['Planilha de vendas', 'Relatório de custos', 'Lista de fornecedores', 'Controle de estoque', 'Ata da reunião'];
const PRODUTOS = ['café', 'açúcar', 'papel A4', 'água mineral', 'copos descartáveis', 'detergente'];
const CAIXAS = [4, 6, 8, 10, 12];
const EVENTOS = ['reunião de sexta', 'feira de fornecedores', 'confraternização', 'semana de treinamento'];
const DATAS = ['dia 5', 'dia 10', 'dia 12', 'dia 15', 'dia 20', 'dia 28'];
const PRAZOS = [2, 3, 4, 5];
const NOMES = ['Carla', 'Rogério', 'Patrícia', 'Bruno', 'Fernanda', 'Tiago'];
const RAMAIS = ['204', '215', '230', '318', '402'];
const ASSUNTOS = ['a renovação do contrato', 'o pedido atrasado', 'a troca da nota fiscal', 'o cadastro do fornecedor'];
const VALORES = [120, 250, 380, 450, 600, 740];
const DIAS_UTEIS = [2, 3, 5, 7];
const LOCAIS = ['recepção', 'portaria', 'sala de treinamento', 'entrada do prédio'];
const DOCUMENTOS = ['documento com foto', 'crachá', 'nota fiscal', 'comprovante de endereço'];
const HORARIOS = ['08:14', '09:02', '09:47', '10:21', '11:05', '13:32', '14:18', '15:40'];

const pick = <T,>(list: readonly T[], rand: () => number): T => list[Math.floor(rand() * list.length)];

/** Um item sorteado e outro diferente do mesmo baralho (certo, errado). */
function pair<T>(list: readonly T[], rand: () => number): [T, T] {
  const right = pick(list, rand);
  const rest = list.filter((item) => item !== right);
  return [right, pick(rest, rand)];
}

interface Draft {
  from: string;
  subject: string;
  body: string;
  right: string;
  wrong: string;
}

type Template = (rand: () => number) => Draft;

const TEMPLATES: Template[] = [
  // Reunião adiada
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [dia, diaAntigo] = pair(DIAS, rand);
    const [hora] = pair(HORAS, rand);
    const [sala] = pair(SALAS, rand);
    return {
      from,
      subject: `Reunião de ${diaAntigo} adiada`,
      body: `Olá,\n\nA reunião de ${diaAntigo} foi adiada para ${dia}. Pode confirmar presença na ${sala}, às ${hora}?\n\n${from}.`,
      right: `Confirmo presença na ${dia}, às ${hora}, na ${sala}.`,
      wrong: `Confirmo presença na ${diaAntigo}, às ${hora}, na ${sala}.`,
    };
  },
  // Anexo
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [arquivo, outro] = pair(ARQUIVOS, rand);
    return {
      from,
      subject: 'Arquivos da semana',
      body: `Bom dia,\n\nSegue em anexo: ${arquivo}. O arquivo ${outro} eu envio amanhã.\n\n${from}.`,
      right: `Recebido. Vou revisar ${arquivo} e aguardo ${outro}.`,
      wrong: `Recebido. Vou revisar ${outro} e aguardo ${arquivo}.`,
    };
  },
  // Pedido de compras
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [produto, outro] = pair(PRODUTOS, rand);
    const [qtd] = pair(CAIXAS, rand);
    const [evento] = pair(EVENTOS, rand);
    return {
      from,
      subject: 'Pedido de compras',
      body: `Oi,\n\nPrecisamos de ${qtd} caixas de ${produto} para a ${evento}. De ${outro} ainda temos estoque.\n\n${from}.`,
      right: `Certo, vou providenciar ${qtd} caixas de ${produto}.`,
      wrong: `Certo, vou providenciar ${qtd} caixas de ${outro}.`,
    };
  },
  // Pagamento e nota fiscal
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [vence, prazo] = pair(DATAS, rand);
    return {
      from,
      subject: 'Pagamento e nota fiscal',
      body: `Prezado,\n\nO pagamento vence em ${vence}. A nota fiscal precisa chegar até ${prazo}.\n\n${from}.`,
      right: `Entendido. A nota chega até ${prazo} e o pagamento vence em ${vence}.`,
      wrong: `Entendido. A nota chega até ${vence} e o pagamento vence em ${prazo}.`,
    };
  },
  // Contato responsável
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [pessoa] = pair(NOMES, rand);
    const [ramal, outroRamal] = pair(RAMAIS, rand);
    const [assunto] = pair(ASSUNTOS, rand);
    return {
      from,
      subject: 'Contato responsável',
      body: `Olá,\n\nSobre ${assunto}, fale com ${pessoa}, ramal ${ramal}. Vou ficar fora até segunda.\n\n${from}.`,
      right: `Vou falar com ${pessoa} no ramal ${ramal}.`,
      wrong: `Vou falar com ${pessoa} no ramal ${outroRamal}.`,
    };
  },
  // Reembolso
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [valor, outroValor] = pair(VALORES, rand);
    const [dias, outrosDias] = pair(DIAS_UTEIS, rand);
    return {
      from,
      subject: 'Reembolso aprovado',
      body: `Olá,\n\nSeu reembolso de R$ ${valor} foi aprovado. O valor cai na conta em até ${dias} dias úteis.\n\n${from}.`,
      right: `Certo. Vou aguardar os R$ ${valor} em até ${dias} dias úteis.`,
      wrong: `Certo. Vou aguardar os R$ ${outroValor} em até ${outrosDias} dias úteis.`,
    };
  },
  // Retirada
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [local, outroLocal] = pair(LOCAIS, rand);
    const [hora, outraHora] = pair(HORAS, rand);
    const [doc, outroDoc] = pair(DOCUMENTOS, rand);
    return {
      from,
      subject: 'Retirada agendada',
      body: `Bom dia,\n\nA retirada será na ${local}, às ${hora}. Não esqueça de trazer ${doc}.\n\n${from}.`,
      right: `Confirmado. Vou à ${local} às ${hora} com ${doc}.`,
      wrong: `Confirmado. Vou à ${outroLocal} às ${outraHora} com ${outroDoc}.`,
    };
  },
  // Prazo de entrega
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [dia, outroDia] = pair(DIAS, rand);
    const [prazo, outroPrazo] = pair(PRAZOS, rand);
    return {
      from,
      subject: 'Prazo de entrega',
      body: `Oi,\n\nO pedido será despachado na ${dia} e chega em até ${prazo} dias úteis. Pode avisar o cliente?\n\n${from}.`,
      right: `Certo. Vou avisar o cliente: despacho na ${dia}, entrega em até ${prazo} dias úteis.`,
      wrong: `Certo. Vou avisar o cliente: despacho na ${outroDia}, entrega em até ${outroPrazo} dias úteis.`,
    };
  },
];

/**
 * Sorteia uma rodada nova: 3 e-mails de modelos diferentes, com dados sorteados,
 * e as 2 respostas de cada um em ordem aleatória.
 */
export function makeMailGame(rand: () => number = Math.random): MailQuestion[] {
  const pool = [...TEMPLATES];
  const chosen: Template[] = [];
  while (chosen.length < MAIL_GAME_ROUND && pool.length) {
    const i = Math.floor(rand() * pool.length);
    chosen.push(pool.splice(i, 1)[0]);
  }
  const times = [...HORARIOS];
  return chosen.map((make, i) => {
    const draft = make(rand);
    const swap = rand() < 0.5;
    const time = times.splice(Math.floor(rand() * times.length), 1)[0];
    return {
      id: `mail-${i}`,
      from: draft.from,
      subject: draft.subject,
      time,
      body: draft.body,
      options: swap ? [draft.wrong, draft.right] : [draft.right, draft.wrong],
      answer: swap ? 1 : 0,
    };
  });
}
