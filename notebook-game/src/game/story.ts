// Geração procedural da história do jogo.

import { generateDiscoveryChain } from './discovery';

export type Difficulty = 'easy' | 'normal' | 'hard' | 'master';

export interface StoryData {
  difficulty: Difficulty;
  sender: string;
  senderGender: 'male' | 'female';
  relationship: string;
  place: string;
  date: string;
  password: string;
  passwordHint: string;
  
  // O que aconteceu
  whatHappened: string;
  
  // Vilão
  villain: string;
  villainGender: 'male' | 'female';
  villainProfession: string;
  
  // Motivos (médio+)
  reasons?: string[];
  
  // Contexto adicional (difícil+)
  when?: string;
  where?: string;
  whereCoords?: { lat: number; lng: number }; // coordenadas para o Maps
  method?: string;
  accomplice?: { name: string; profession: string; gender: 'male' | 'female' };
  
  // Pista falsa (mestre+)
  falseClue?: { suspect: string; truth: string };
  
  // Localização atual e prova (mestre+)
  currentLocation?: string;
  decisiveProof?: string;
  
  // Cadeia de descobertas (onde cada info é revelada)
  discoveryChain?: import('./discovery').DiscoveryChain;
}

const NAMES = {
  male: ['Carlos', 'Rafael', 'Miguel', 'Bruno', 'André', 'Pedro', 'Lucas', 'Gabriel', 'Daniel', 'Rodrigo'],
  female: ['Marina', 'Julia', 'Ana', 'Beatriz', 'Clara', 'Laura', 'Sofia', 'Fernanda', 'Carla', 'Renata'],
};

const RELATIONSHIPS = {
  male: [
    { text: 'irmão', reveals: 'parentesco' },
    { text: 'primo', reveals: 'parentesco' },
    { text: 'melhor amigo', reveals: 'amizade' },
    { text: 'ex-namorado', reveals: 'relacionamento passado' },
    { text: 'colega de trabalho', reveals: 'trabalho' },
    { text: 'vizinho', reveals: 'vizinhança' },
  ],
  female: [
    { text: 'irmã', reveals: 'parentesco' },
    { text: 'prima', reveals: 'parentesco' },
    { text: 'melhor amiga', reveals: 'amizade' },
    { text: 'ex-namorada', reveals: 'relacionamento passado' },
    { text: 'colega de trabalho', reveals: 'trabalho' },
    { text: 'vizinha', reveals: 'vizinhança' },
  ],
};

const PLACES = [
  'Sítio Antigo', 'Casa da Serra', 'Praia das Conchas', 'Chalé do Lago',
  'Fazenda Santa Rita', 'Casa de Campo', 'Refugio das Montanhas', 'Vila dos Pinheiros',
];

const WHAT_HAPPENED = [
  'mudou de nome e foi viver em outro país',
  'fingiu a própria morte e vive sob outro nome',
  'descobriu uma fraude e precisou desaparecer',
  'fugiu de uma dívida com agiotas',
  'deixou tudo para trás por vontade própria',
  'foi forçado a desaparecer por ameaças',
  'descobriu um segredo perigoso',
];

const REASONS = [
  'dinheiro', 'chantagem', 'ciúme', 'uma herança', 
  'medo de ser exposto', 'vingança', 'proteger outra pessoa', 
  'dívida de jogo', 'fraude descoberta', 'segredo familiar',
];

const VILLAINS = {
  male: ['Henrique Salles', 'Otávio Braga', 'Murilo Campos', 'Ricardo Fonseca', 'Alberto Neves'],
  female: ['Vanda Moreira', 'Letícia Nunes', 'Sandra Costa', 'Patrícia Lima', 'Mônica Vieira'],
};

const PROFESSIONS = [
  { male: 'contador', female: 'contadora' },
  { male: 'síndico do prédio', female: 'síndica do prédio' },
  { male: 'advogado', female: 'advogada' },
  { male: 'chefe', female: 'chefe' },
  { male: 'ex-sócio', female: 'ex-sócia' },
  { male: 'médico', female: 'médica' },
  { male: 'psicólogo', female: 'psicóloga' },
  { male: 'gerente de banco', female: 'gerente de banco' },
  { male: 'enfermeiro', female: 'enfermeira' },
  { male: 'professor', female: 'professora' },
  { male: 'terapeuta', female: 'terapeuta' },
];

const DATES = ['14 de março', '2 de agosto', '23 de outubro', '9 de janeiro', '30 de junho', '17 de dezembro'];

const LOCATIONS = [
  { text: 'no estacionamento do prédio', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'na rodoviária', coords: { lat: -23.5255, lng: -46.6392 } },
  { text: 'no próprio apartamento', coords: { lat: -23.5629, lng: -46.6544 } },
  { text: 'na saída do metrô', coords: { lat: -23.5475, lng: -46.6361 } },
  { text: 'num café do centro', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'no escritório', coords: { lat: -23.5614, lng: -46.6558 } },
];

const METHODS = [
  'apagando registros bancários',
  'forjando uma assinatura',
  'usando uma conta falsa',
  'alterando contratos',
  'clonando documentos',
  'interceptando e-mails',
  'manipulando arquivos digitais',
];

const FALSE_SUSPECTS = [
  { suspect: 'um ex com histórico de ameaças', truth: 'estava fora do país e tem álibi' },
  { suspect: 'um colega que mentiu sobre onde estava', truth: 'mentia por outro motivo pessoal' },
  { suspect: 'uma conta anônima ameaçadora', truth: 'era apenas um golpe comum da internet' },
  { suspect: 'um vizinho com comportamento estranho', truth: 'ele sofreu o mesmo golpe' },
];

const CURRENT_LOCATIONS = [
  'Portugal', 'Argentina', 'interior de Minas', 'Canadá', 
  'Chile', 'Espanha', 'sul do Brasil', 'Uruguai',
];

const DECISIVE_PROOFS = [
  'a planilha oculta "Backup_2019"',
  'uma mensagem de voz de dois minutos',
  'a pasta oculta "Fotos_antigas"',
  'o histórico do navegador de 14 de março',
  'os e-mails deletados da conta secundária',
  'o registro de transferências internacionais',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function generatePassword(difficulty: Difficulty, place: string): { password: string; hint: string } {
  const words = place.split(' ');
  
  if (difficulty === 'easy') {
    const pwd = words.map(w => w[0]).join('').toUpperCase();
    const hintWords = words.map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    return {
      password: pwd,
      hint: `Lembre das iniciais: ${hintWords}.`,
    };
  } else if (difficulty === 'normal') {
    const pwd = words.map(w => w[0] + w[w.length - 1]).join('').toUpperCase();
    return {
      password: pwd,
      hint: `Primeira e última de cada palavra que marcou nossas vidas: ${place}.`,
    };
  } else {
    const initials = words.map(w => w[0]).join('').toUpperCase();
    const year = 2010 + Math.floor(Math.random() * 15);
    const pwd = initials + year;
    return {
      password: pwd,
      hint: `As iniciais de "${place}" seguidas pelo ano que tudo mudou (${year}).`,
    };
  }
}

export function generateStory(difficulty: Difficulty): StoryData {
  const senderGender = Math.random() < 0.5 ? 'female' : 'male';
  const sender = pick(senderGender === 'female' ? NAMES.female : NAMES.male);
  const relationshipData = pick(senderGender === 'male' ? RELATIONSHIPS.male : RELATIONSHIPS.female);
  const place = pick(PLACES);
  const date = `${Math.floor(Math.random() * 28) + 1}/${Math.floor(Math.random() * 12) + 1}/2024`;
  const { password, hint } = generatePassword(difficulty, place);
  
  const whatHappened = pick(WHAT_HAPPENED);
  const villainGender = Math.random() < 0.5 ? 'female' : 'male';
  const villain = pick(villainGender === 'female' ? VILLAINS.female : VILLAINS.male);
  const professionData = pick(PROFESSIONS);
  const villainProfession = villainGender === 'male' ? professionData.male : professionData.female;
  
  const base: StoryData = {
    difficulty,
    sender,
    senderGender,
    relationship: relationshipData.text,
    place,
    date,
    password,
    passwordHint: hint,
    whatHappened,
    villain,
    villainGender,
    villainProfession,
  };
  
  // Médio: adiciona motivos e profissão do vilão (5 lacunas)
  if (difficulty === 'normal' || difficulty === 'hard' || difficulty === 'master') {
    const numReasons = 2 + Math.floor(Math.random() * 2);
    base.reasons = pickN(REASONS, numReasons);
  }
  
  // Difícil: adiciona data, lugar, método e cúmplice (9 lacunas)
  if (difficulty === 'hard' || difficulty === 'master') {
    base.when = pick(DATES);
    const locationData = pick(LOCATIONS);
    base.where = locationData.text;
    base.whereCoords = locationData.coords;
    base.method = pick(METHODS);
    
    const accGender = Math.random() < 0.5 ? 'female' : 'male';
    const accProfData = pick(PROFESSIONS);
    base.accomplice = {
      name: pick(accGender === 'female' ? VILLAINS.female : VILLAINS.male),
      profession: accGender === 'male' ? accProfData.male : accProfData.female,
      gender: accGender,
    };
  }
  
  // Mestre: adiciona pista falsa, localização atual e prova decisiva (14 lacunas)
  if (difficulty === 'master') {
    base.falseClue = pick(FALSE_SUSPECTS);
    base.currentLocation = pick(CURRENT_LOCATIONS);
    base.decisiveProof = pick(DECISIVE_PROOFS);
  }
  
  // Gera a cadeia de descobertas
  const discoveryChain = generateDiscoveryChain(base);
  base.discoveryChain = discoveryChain;
  
  return base;
}

export function formatStory(story: StoryData): string[] {
  const { sender, relationship, place, date, passwordHint, whatHappened, villain, villainProfession } = story;
  const firstName = sender.split(' ')[0];
  
  const lines = [
    `Você recebe uma caixa sem remetente. Dentro, um notebook trancado e um bilhete manuscrito.`,
    ``,
    `"Se esta caixa chegou até você, é porque eu não pude voltar."`,
    ``,
    `A assinatura é de **${sender}**, seu/sua **${relationship}**. Vocês não se falam há anos.`,
    ``,
    `A última vez que se viram foi em **${place}**, no dia **${date}**.`,
    ``,
    `O bilhete termina com uma frase enigmática: "${passwordHint}"`,
    ``,
    `Senha do notebook: **${story.password}**`,
    ``,
    `---`,
    ``,
    `**Resumo do caso:**`,
    ``,
  ];
  
  // Fácil: 2 lacunas (culpado e o que aconteceu)
  if (story.difficulty === 'easy') {
    lines.push(
      `O culpado é **${villain}**.`,
      ``,
      `**${sender}** sumiu porque **${whatHappened}**.`
    );
  }
  // Médio: 5 lacunas (+ motivos e profissão)
  else if (story.difficulty === 'normal') {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** sumiu porque **${whatHappened}**, por ${story.reasons!.length} motivos: ${reasonsList}.`,
      ``,
      `O culpado é **${villain}**, **${villainProfession}** de **${firstName}**.`
    );
  }
  // Difícil: 9 lacunas (+ data, lugar, método e cúmplice)
  else if (story.difficulty === 'hard') {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** sumiu em **${story.when}**, **${story.where}**, porque **${whatHappened}**, por ${story.reasons!.length} motivos: ${reasonsList}.`,
      ``,
      `O culpado é **${villain}**, **${villainProfession}** de **${firstName}**, que agiu **${story.method}**, com ajuda de **${story.accomplice!.name}**, **${story.accomplice!.profession}**.`
    );
  }
  // Mestre: 14 lacunas (+ pista falsa, localização atual e prova)
  else {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** sumiu em **${story.when}**, **${story.where}**, porque **${whatHappened}**, por ${story.reasons!.length} motivos: ${reasonsList}.`,
      ``,
      `O culpado é **${villain}**, **${villainProfession}** de **${firstName}**, que agiu **${story.method}**, com ajuda de **${story.accomplice!.name}**, **${story.accomplice!.profession}**.`,
      ``,
      `Todos suspeitaram de **${story.falseClue!.suspect}**, mas ele é inocente porque **${story.falseClue!.truth}**.`,
      ``,
      `Hoje **${firstName}** está em **${story.currentLocation}**, e a prova decisiva está em **${story.decisiveProof}**.`
    );
  }
  
  return lines;
}
