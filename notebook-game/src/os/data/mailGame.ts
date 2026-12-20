// Email game (work minigame): 3 procedural emails with 2 replies each, one correct. Pure data and rules, no React.

export interface MailQuestion {
  id: string;
  from: string;
  subject: string;
  time: string;
  body: string;
  // Two possible replies: one correct and one wrong, in random order.
  options: [string, string];
  // Index of the correct reply in `options`.
  answer: 0 | 1;
}

export const MAIL_GAME_ROUND = 3;

const REMETENTES = ['Finance team', 'Purchasing', 'Human Resources', 'Board', 'Logistics', 'Customer service'];
const DIAS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SALAS = ['room 2', 'room 3', 'room 4', 'room 5'];
const HORAS = ['9am', '10am', '11am', '2pm', '3pm', '4pm', '5pm'];
const ARQUIVOS = ['Sales spreadsheet', 'Cost report', 'Supplier list', 'Stock control', 'Meeting minutes'];
const PRODUTOS = ['coffee', 'sugar', 'A4 paper', 'mineral water', 'disposable cups', 'detergent'];
const CAIXAS = [4, 6, 8, 10, 12];
const EVENTOS = ['Friday meeting', 'supplier fair', 'get-together', 'training week'];
const DATAS = ['day 5', 'day 10', 'day 12', 'day 15', 'day 20', 'day 28'];
const PRAZOS = [2, 3, 4, 5];
const NOMES = ['Carla', 'Roger', 'Patricia', 'Bruno', 'Fernanda', 'Tiago'];
const RAMAIS = ['204', '215', '230', '318', '402'];
const ASSUNTOS = ['the contract renewal', 'the delayed order', 'the invoice change', 'the supplier registration'];
const VALORES = [120, 250, 380, 450, 600, 740];
const DIAS_UTEIS = [2, 3, 5, 7];
const LOCAIS = ['reception', 'front desk', 'training room', 'building entrance'];
const DOCUMENTOS = ['photo ID', 'badge', 'invoice', 'proof of address'];
const HORARIOS = ['08:14', '09:02', '09:47', '10:21', '11:05', '13:32', '14:18', '15:40'];

const pick = <T,>(list: readonly T[], rand: () => number): T => list[Math.floor(rand() * list.length)];

// One drawn item and another different from the same deck (correct, wrong).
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
  // Meeting postponed
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [dia, diaAntigo] = pair(DIAS, rand);
    const [hora] = pair(HORAS, rand);
    const [sala] = pair(SALAS, rand);
    return {
      from,
      subject: `${diaAntigo} meeting postponed`,
      body: `Hello,\n\nThe ${diaAntigo} meeting was postponed to ${dia}. Can you confirm attendance in ${sala}, at ${hora}?\n\n${from}.`,
      right: `I confirm attendance on ${dia}, at ${hora}, in ${sala}.`,
      wrong: `I confirm attendance on ${diaAntigo}, at ${hora}, in ${sala}.`,
    };
  },
  // Attachment
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [arquivo, outro] = pair(ARQUIVOS, rand);
    return {
      from,
      subject: 'Files of the week',
      body: `Good morning,\n\nAttached: ${arquivo}. I will send ${outro} tomorrow.\n\n${from}.`,
      right: `Received. I will review ${arquivo} and wait for ${outro}.`,
      wrong: `Received. I will review ${outro} and wait for ${arquivo}.`,
    };
  },
  // Purchase order
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [produto, outro] = pair(PRODUTOS, rand);
    const [qtd] = pair(CAIXAS, rand);
    const [evento] = pair(EVENTOS, rand);
    return {
      from,
      subject: 'Purchase order',
      body: `Hi,\n\nWe need ${qtd} boxes of ${produto} for the ${evento}. We still have stock of ${outro}.\n\n${from}.`,
      right: `Sure, I will arrange ${qtd} boxes of ${produto}.`,
      wrong: `Sure, I will arrange ${qtd} boxes of ${outro}.`,
    };
  },
  // Payment and invoice
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [vence, prazo] = pair(DATAS, rand);
    return {
      from,
      subject: 'Payment and invoice',
      body: `Dear,\n\nPayment is due on ${vence}. The invoice must arrive by ${prazo}.\n\n${from}.`,
      right: `Understood. The invoice arrives by ${prazo} and payment is due on ${vence}.`,
      wrong: `Understood. The invoice arrives by ${vence} and payment is due on ${prazo}.`,
    };
  },
  // Responsible contact
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [pessoa] = pair(NOMES, rand);
    const [ramal, outroRamal] = pair(RAMAIS, rand);
    const [assunto] = pair(ASSUNTOS, rand);
    return {
      from,
      subject: 'Responsible contact',
      body: `Hello,\n\nRegarding ${assunto}, talk to ${pessoa}, extension ${ramal}. I will be out until Monday.\n\n${from}.`,
      right: `I will talk to ${pessoa} on extension ${ramal}.`,
      wrong: `I will talk to ${pessoa} on extension ${outroRamal}.`,
    };
  },
  // Reimbursement
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [valor, outroValor] = pair(VALORES, rand);
    const [dias, outrosDias] = pair(DIAS_UTEIS, rand);
    return {
      from,
      subject: 'Reimbursement approved',
      body: `Hello,\n\nYour reimbursement of R$ ${valor} was approved. The amount will be in your account within ${dias} business days.\n\n${from}.`,
      right: `Sure. I will wait for R$ ${valor} within ${dias} business days.`,
      wrong: `Sure. I will wait for R$ ${outroValor} within ${outrosDias} business days.`,
    };
  },
  // Pickup
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [local, outroLocal] = pair(LOCAIS, rand);
    const [hora, outraHora] = pair(HORAS, rand);
    const [doc, outroDoc] = pair(DOCUMENTOS, rand);
    return {
      from,
      subject: 'Pickup scheduled',
      body: `Good morning,\n\nPickup will be at ${local}, at ${hora}. Do not forget to bring ${doc}.\n\n${from}.`,
      right: `Confirmed. I will go to ${local} at ${hora} with ${doc}.`,
      wrong: `Confirmed. I will go to ${outroLocal} at ${outraHora} with ${outroDoc}.`,
    };
  },
  // Delivery deadline
  (rand) => {
    const from = pick(REMETENTES, rand);
    const [dia, outroDia] = pair(DIAS, rand);
    const [prazo, outroPrazo] = pair(PRAZOS, rand);
    return {
      from,
      subject: 'Delivery deadline',
      body: `Hi,\n\nThe order will be shipped on ${dia} and arrives within ${prazo} business days. Can you notify the client?\n\n${from}.`,
      right: `Sure. I will notify the client: shipped on ${dia}, delivery within ${prazo} business days.`,
      wrong: `Sure. I will notify the client: shipped on ${outroDia}, delivery within ${outroPrazo} business days.`,
    };
  },
];

/**
 * Draws a new round: 3 emails of different templates, with drawn data,
 * and the 2 replies of each in random order.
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
