// Cadeia de descobertas: onde cada informação é revelada.

export type SourceType =
  | 'letter'      // Carta da caixa (física)
  | 'email'       // E-mail no notebook
  | 'message'     // Mensagem de texto / WhatsApp
  | 'forum'       // Post em fórum online
  | 'site'        // Site / notícia
  | 'file'        // Arquivo no notebook (txt, pdf, planilha)
  | 'note'        // Nota salva (bloco de notas)
  | 'terminal'    // Log / histórico do terminal
  | 'photo'       // Foto (galeria / arquivo)
  | 'maps'        // Google Maps (histórico de localização)
  | 'calendar'    // Google Calendar (eventos/reuniões)
  | 'browser'     // Histórico do navegador
  | 'cloud'       // Drive / Dropbox (arquivo na nuvem)
  | 'social'      // Rede social (post, comentário)
  | 'bank'        // Extrato bancário / app do banco
  | 'uber'        // Histórico de corridas (Uber/99)
  | 'boApp';      // App de Boletim de Ocorrência (resolução)

export type AccessLevel =
  | 'public'      // Visível imediatamente (carta)
  | 'unlocked'    // Precisa desbloquear o notebook (senha)
  | 'search'      // Precisa procurar / investigar
  | 'hidden'      // Precisa descobrir senha / encontrar arquivo oculto
  | 'final';      // Resolução final (B.O. App)

/** Tipo de chave que libera uma descoberta */
export type LockKind = 'password' | 'date' | 'coords' | 'clue';

export interface DiscoveryNode {
  /** Identificador único desta descoberta */
  id: string;
  
  /** Título curto (ex: "Carta da caixa", "E-mail de Rafael") */
  title: string;
  
  /** Tipo de fonte (e-mail, mensagem, arquivo, etc) */
  source: SourceType;
  
  /** Nível de acesso necessário */
  access: AccessLevel;
  
  /** Nome do app/site/local onde é encontrado (ex: "Gmail", "WhatsApp", "Arquivos", "ForumBR") */
  location: string;
  
  /** Informações reveladas neste ponto */
  reveals: string[];
  
  /** ID da descoberta que entrega a chave para liberar esta */
  lockedBy?: string;
  
  /** Tipo da chave (senha, data, coordenada, pista) */
  lockKind?: LockKind;
  
  /** Rótulo da chave na conexão (ex: "Senha do arquivo: 4821", "Data da foto: 14 de março") */
  lockLabel?: string;
  
  /** IDs das descobertas que dependem desta (opcional) */
  unlocks?: string[];
  
  /** IDs das descobertas necessárias para preencher esta (usado no B.O.) */
  dependsOn?: string[];
  
  /** Texto completo / conteúdo da descoberta */
  content: string;
}

export interface DiscoveryChain {
  /** Todas as descobertas, em ordem aproximada */
  nodes: DiscoveryNode[];
  
  /** ID do nó final (B.O. App com a resolução) */
  finalNodeId: string;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function underline(text: string): string {
  return `__${text}__`;
}

function possessive(gender: 'male' | 'female'): string {
  return gender === 'male' ? 'meu' : 'minha';
}

/** 
 * Gera a cadeia de descobertas a partir da história gerada.
 * Cada história tem diferentes apps, sites e mensagens dependendo do contexto.
 */
export function generateDiscoveryChain(story: import('./story').StoryData): DiscoveryChain {
  const nodes: DiscoveryNode[] = [];
  const { sender, relationship, place, passwordHint, password, difficulty, villainGender } = story;
  const firstName = sender.split(' ')[0];
  const poss = possessive(villainGender);
  
  // Variações de texto da carta
  const letterVariations = [
    [
      'Se esta caixa chegou até você, é porque eu não pude voltar.',
      'Só você consegue abrir o que está aqui dentro. Não conte para ninguém.',
      passwordHint,
    ],
    [
      'Se você está lendo isso, algo deu errado.',
      'O notebook tem tudo. Só você consegue acessar.',
      passwordHint,
    ],
    [
      'Preciso que você guarde isso. Se eu desaparecer, procure as respostas aqui.',
      'Não deixe ninguém saber que você tem este notebook.',
      passwordHint,
    ],
    [
      'Se esta caixa chegou, é porque não consegui voltar a tempo.',
      'Dentro está tudo que você precisa saber. A senha é nossa.',
      passwordHint,
    ],
  ];
  
  const letterLines = pick(letterVariations);
  const lockedApp = difficulty !== 'easy' ? pick(LOCKED_APPS) : null;
  
  // 1. CARTA DA CAIXA (sempre presente, pública)
  nodes.push({
    id: 'letter',
    title: 'Carta da caixa',
    source: 'letter',
    access: 'public',
    location: 'Caixa de papelão (física)',
    reveals: [
      `Remetente: ${sender}`,
      `Senha do notebook: ${password}`,
      `Local da memória: ${place}`,
    ],
    content: [
      ...letterLines.map(line => line.replace(passwordHint, underline(passwordHint))),
      '',
      `— ${sender}`,
    ].join('\n'),
  });
  
  // 2. FOTO ANTIGA (revela o parentesco/relação) — sempre presente
  const relationshipSource = pick(['photo', 'note', 'file']);
  
  if (relationshipSource === 'photo') {
    nodes.push({
      id: 'relationship',
      title: 'Foto antiga',
      source: 'photo',
      access: 'public',
      location: 'Dentro da caixa (foto impressa)',
      reveals: [
        `Relação: ${relationship}`,
      ],
      content: [
        `Foto impressa encontrada junto com a carta`,
        '',
        `${place}, ${story.date}`,
        '',
        `No verso, escrito à mão:`,
        `"${underline(firstName)}, ${underline(relationship)}, sempre presente."`,
        '',
        `[Última memória em comum]`,
      ].join('\n'),
    });
  } else if (relationshipSource === 'note') {
    nodes.push({
      id: 'relationship',
      title: 'Bilhete adicional',
      source: 'note',
      access: 'public',
      location: 'Dentro da caixa (junto com a carta)',
      reveals: [
        `Relação: ${relationship}`,
      ],
      content: [
        `Bilhete manuscrito (encontrado junto com a carta):`,
        '',
        `"Lembra de ${place}? Você era ${underline(`meu/minha ${relationship}`)}.`,
        `Sempre pude contar com você."`,
        '',
        `— ${firstName}`,
      ].join('\n'),
    });
  } else {
    nodes.push({
      id: 'relationship',
      title: 'Contato do celular',
      source: 'message',
      access: 'unlocked',
      location: 'WhatsApp (lista de contatos)',
      reveals: [
        `Relação: ${relationship}`,
      ],
      content: [
        `Contato salvo no WhatsApp:`,
        '',
        `${underline(firstName)} (${underline(relationship)})`,
        `Última mensagem: há 3 semanas`,
        '',
        `"Te procuro se precisar."`,
      ].join('\n'),
    });
  }
  
  // ===== MODO FÁCIL: 2 descobertas com variação =====
  if (difficulty === 'easy') {
    const easyVariant = Math.random() < 0.5 ? 'email' : 'note';
    
    if (easyVariant === 'email') {
      const emailVariations = [
        {
          subject: 'Se algo acontecer comigo',
          body: [
            'Guardei tudo aqui. Se você está lendo, é porque não voltei.',
            `${underline(story.villain)} está por trás disso. Eu ${story.whatHappened}.`,
            '',
            'Não confie em ninguém.',
          ],
        },
        {
          subject: 'Leia isso se eu sumir',
          body: [
            'Se você recebeu a caixa, já sabe que algo aconteceu.',
            `Foi ${underline(story.villain)}. Por causa disso, eu ${story.whatHappened}.`,
            '',
            'Não deixe isso passar.',
          ],
        },
        {
          subject: 'A verdade',
          body: [
            'Não sei quanto tempo tenho. Preciso que você saiba:',
            `${underline(story.villain)} é o responsável. Eu ${story.whatHappened} por causa disso.`,
            '',
            'Você é a única pessoa em quem confio.',
          ],
        },
      ];
      
      const emailContent = pick(emailVariations);
      
      nodes.push({
        id: 'email-initial',
        title: `E-mail de ${firstName}`,
        source: 'email',
        access: 'unlocked',
        location: 'Gmail (perfil herdado)',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Culpado: ${story.villain}`,
        ],
        content: [
          `De: ${sender}`,
          `Para: Você`,
          `Assunto: ${emailContent.subject}`,
          '',
          ...emailContent.body,
        ].join('\n'),
      });
    } else {
      // Variação: Nota no Bloco de Notas
      const noteVariations = [
        [
          `${place}, ${story.date}`,
          '',
          `Não sei se vou conseguir sair disso.`,
          `${underline(story.villain)} descobriu. Agora eu ${story.whatHappened}.`,
          '',
          `Se alguém encontrar isso, saiba: foi ele.`,
        ],
        [
          'URGENTE',
          '',
          `${underline(story.villain)} está me ameaçando. Não tenho escolha.`,
          `Vou ter que fazer algo drástico.`,
          '',
          `Deixei tudo registrado aqui.`,
        ],
        [
          `Anotação — ${place}`,
          '',
          `Decisão tomada. Vou fazer o que for preciso.`,
          `Tudo por culpa de ${underline(story.villain)}.`,
          '',
          `Que alguém encontre isso algum dia.`,
        ],
      ];
      
      const noteContent = pick(noteVariations);
      
      nodes.push({
        id: 'note-initial',
        title: 'Nota pessoal',
        source: 'note',
        access: 'unlocked',
        location: 'Bloco de Notas',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Culpado: ${story.villain}`,
        ],
        content: noteContent.join('\n'),
      });
    }
  }
  
  // ===== MODO NORMAL: adiciona motivos e profissão com variação =====
  if (difficulty === 'normal' || difficulty === 'hard' || difficulty === 'master') {
    const normalVariant = Math.random() < 0.5 ? 'email+note' : 'message+file';
    
    // Texto orgânico dos motivos
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    if (normalVariant === 'email+note') {
      // E-mail inicial
      const emailVariations = [
        {
          subject: 'Se algo acontecer comigo',
          body: [
            'Guardei tudo aqui. Se você está lendo, é porque não voltei.',
            `${underline(story.villain)}, ${poss} ${underline(story.villainProfession)}, está envolvido nisso.`,
            `Precisei tomar uma decisão drástica.`,
            '',
            'Procure nas notas antigas.',
          ],
        },
        {
          subject: 'Preciso contar a verdade',
          body: [
            'Se esta mensagem chegou até você, já sabe que não deu certo.',
            `${underline(story.villain)} (${poss} ${underline(story.villainProfession)}) planejou tudo.`,
            `Precisei fazer algo que nunca imaginei.`,
            '',
            'As notas explicam melhor.',
          ],
        },
        {
          subject: 'A pessoa por trás disso',
          body: [
            'Você precisa saber quem fez isso.',
            `Foi ${underline(story.villain)}, que era ${poss} ${underline(story.villainProfession)}.`,
            `Acabei tendo que tomar uma decisão difícil.`,
            '',
            'Os detalhes estão nas minhas anotações.',
          ],
        },
      ];
      
      const emailContent = pick(emailVariations);
      
      nodes.push({
        id: 'email-initial',
        title: `E-mail de ${firstName}`,
        source: 'email',
        access: 'unlocked',
        location: 'Gmail (perfil herdado)',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Suspeito: ${story.villain} (${story.villainProfession})`,
        ],
        content: [
          `De: ${sender}`,
          `Para: Você`,
          `Assunto: ${emailContent.subject}`,
          '',
          ...emailContent.body,
        ].join('\n'),
      });
      
      // Notas revelando os motivos
      const noteVariations = [
        [
          `Notas — ${place}`,
          '',
          `Por que isso aconteceu:`,
          `Tudo girava em torno de ${underline(reasonsText)}.`,
          '',
          'Não posso contar para ninguém.',
        ],
        [
          `${place} — Lembranças`,
          '',
          `Nunca pensei que chegaria a este ponto.`,
          `Foi por causa de ${underline(reasonsText)}.`,
          '',
          'Espero que alguém entenda algum dia.',
        ],
        [
          `Anotações pessoais`,
          '',
          `Motivos pelos quais tudo desmoronou:`,
          `${underline(reasonsText.charAt(0).toUpperCase() + reasonsText.slice(1))}.`,
          '',
          'Está tudo aqui, mas não posso falar.',
        ],
      ];
      
      const noteContent = pick(noteVariations);
      
      nodes.push({
        id: 'notes-reasons',
        title: 'Notas pessoais',
        source: 'note',
        access: 'search',
        location: 'Bloco de Notas',
        reveals: story.reasons!.map(r => `Motivo: ${r}`),
        content: noteContent.join('\n'),
      });
    } else {
      // Variação: Mensagem + Arquivo
      
      // Mensagem revelando suspeito
      const messageVariations = [
        [
          `${firstName}`,
          `${story.when || pick(['2 dias atrás', '5 dias atrás', 'semana passada'])}, 23:14`,
          '',
          `Não aguento mais. ${underline(story.villain)} (${poss} ${underline(story.villainProfession)}) está por trás disso.`,
          `Vou ter que fazer algo drástico.`,
          '',
          'Veja o arquivo que deixei.',
        ],
        [
          `${firstName}`,
          `${story.when || pick(['2 dias atrás', '5 dias atrás', 'semana passada'])}, 22:47`,
          '',
          `Descobri quem é: ${underline(story.villain)}.`,
          `Era ${poss} ${underline(story.villainProfession)}. Tomei uma decisão difícil.`,
          '',
          'Tem um documento com tudo.',
        ],
      ];
      
      const messageContent = pick(messageVariations);
      
      nodes.push({
        id: 'message-suspect',
        title: `Mensagem de ${firstName}`,
        source: 'message',
        access: 'unlocked',
        location: 'WhatsApp',
        reveals: [
          `${firstName} ${story.whatHappened}`,
          `Suspeito: ${story.villain} (${story.villainProfession})`,
        ],
        content: messageContent.join('\n'),
      });
      
      // Arquivo revelando motivos
      const fileVariations = [
        [
          `Documento: razoes.txt`,
          '',
          `Por que cheguei até aqui:`,
          '',
          `Tudo começou com ${underline(reasonsText)}. Não havia outro caminho.`,
          '',
          `${place} era o único lugar seguro. Mas já não é mais.`,
        ],
        [
          `Arquivo: verdade.txt`,
          '',
          `A verdade que ninguém pode saber:`,
          '',
          `Foram ${underline(reasonsText)}. Essas foram as razões.`,
          '',
          'Espero que alguém encontre isso.',
        ],
      ];
      
      const fileContent = pick(fileVariations);
      
      nodes.push({
        id: 'file-reasons',
        title: 'Arquivo de texto',
        source: 'file',
        access: 'search',
        location: 'Arquivos / Documentos',
        reveals: story.reasons!.map(r => `Motivo: ${r}`),
        content: fileContent.join('\n'),
      });
    }
  }
  
  // ===== MODO DIFÍCIL: data, lugar, método e cúmplice com variação =====
  if (difficulty === 'hard' || difficulty === 'master') {
    const hardVariant = Math.floor(Math.random() * 3); // 3 variações
    
    // Variação 1: Maps + Planilha + Navegador
    if (hardVariant === 0) {
      // Google Maps Timeline
      nodes.push({
        id: 'maps-when-where',
        title: 'Histórico de localização',
        source: 'maps',
        access: 'search',
        location: 'Google Maps (Timeline)',
        reveals: [
          `Data: ${story.when}`,
          `Local: ${story.where}`,
        ],
        content: [
          `Google Maps — Sua Linha do Tempo`,
          '',
          `${underline(story.when!)}`,
          `23:14 — 23:47`,
          '',
          `${underline(story.where!)}`,
          `Permaneceu 33 minutos`,
          '',
          `[Última localização registrada neste dispositivo]`,
        ].join('\n'),
      });
      
      // Planilha oculta
      nodes.push({
        id: 'sheet-method',
        title: 'Planilha oculta',
        source: 'file',
        access: 'hidden',
        location: 'Arquivos / Documentos / .backup',
        reveals: [
          `Método: ${story.method}`,
        ],
        content: [
          `Planilha: Backup_2019.xlsx`,
          '',
          `TRANSFERÊNCIAS SUSPEITAS`,
          '',
          `${story.villain} conseguiu acesso ${underline(story.method!)}.`,
          '',
          `As datas batem com os registros bancários.`,
        ].join('\n'),
      });
      
      // Histórico do navegador
      nodes.push({
        id: 'browser-accomplice',
        title: 'Histórico do navegador',
        source: 'browser',
        access: 'search',
        location: 'Chrome (histórico)',
        reveals: [
          `Cúmplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `Histórico de Navegação — ${story.when}`,
          '',
          `22:45  ${underline(`linkedin.com/in/${story.accomplice!.name.toLowerCase().replace(' ', '-')}`)}`,
          `22:47  google.com/search?q=${story.accomplice!.profession.replace(' ', '+')}+confiavel`,
          `22:51  ${underline(story.accomplice!.name)} — contato profissional`,
          '',
          `[14 páginas visitadas]`,
        ].join('\n'),
      });
    }
    // Variação 2: Calendário + Arquivo + Mensagem
    else if (hardVariant === 1) {
      // Google Calendar
      nodes.push({
        id: 'calendar-when-where',
        title: 'Evento no calendário',
        source: 'calendar',
        access: 'search',
        location: 'Google Calendar',
        reveals: [
          `Data: ${story.when}`,
          `Local: ${story.where}`,
        ],
        content: [
          `Google Calendar`,
          '',
          `${underline(story.when!)}`,
          `21:00 — 22:00`,
          '',
          `Encontro importante`,
          `${underline(story.where!)}`,
          '',
          `Descrição: "Assunto confidencial. Não comentar."`,
        ].join('\n'),
      });
      
      // Arquivo com método
      nodes.push({
        id: 'file-method',
        title: 'Documento escondido',
        source: 'file',
        access: 'hidden',
        location: 'Arquivos / Desktop / .config',
        reveals: [
          `Método: ${story.method}`,
        ],
        content: [
          `Arquivo: metodo.txt`,
          '',
          `Como ${story.villain} conseguiu:`,
          `${underline(story.method!.charAt(0).toUpperCase() + story.method!.slice(1))}.`,
          '',
          `Descobri tarde demais.`,
        ].join('\n'),
      });
      
      // Mensagem revelando cúmplice
      nodes.push({
        id: 'message-accomplice',
        title: `Mensagem de ${firstName}`,
        source: 'message',
        access: 'search',
        location: 'WhatsApp',
        reveals: [
          `Cúmplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `${firstName}`,
          `${story.when}, 23:52`,
          '',
          `Descobri quem ajudou: ${underline(story.accomplice!.name)}.`,
          `${underline(story.accomplice!.profession)} de confiança do ${story.villain}.`,
          '',
          'Não posso mais ficar aqui.',
        ].join('\n'),
      });
    }
    // Variação 3: Foto + Terminal + Rede Social
    else {
      // Foto com metadados (coordenadas ao invés de local legível)
      nodes.push({
        id: 'photo-when-where',
        title: 'Foto com metadados',
        source: 'photo',
        access: 'search',
        location: 'Galeria de Fotos',
        reveals: [
          `Data: ${story.when}`,
          `Coordenadas: ${story.whereCoords?.lat}, ${story.whereCoords?.lng}`,
        ],
        content: [
          `IMG_${Math.floor(Math.random() * 9000) + 1000}.jpg`,
          '',
          `Metadados:`,
          `Data: ${underline(story.when!)}`,
          `Hora: 23:14`,
          `Coordenadas GPS: ${underline(`${story.whereCoords!.lat}, ${story.whereCoords!.lng}`)}`,
          '',
          `[Use o Maps com a data da foto para ver o local exato]`,
          `[Última foto tirada com este dispositivo]`,
        ].join('\n'),
      });
      
      // Maps trancado pela data da foto
      nodes.push({
        id: 'maps-location',
        title: 'Busca no Maps',
        source: 'maps',
        access: 'hidden',
        location: 'Google Maps (busca por data)',
        reveals: [
          `Local: ${story.where}`,
        ],
        content: [
          `Google Maps — Busca`,
          '',
          `Você pesquisou: ${underline(story.when!)}`,
          '',
          `Resultado: ${underline(story.where!)}`,
          `Registro de localização encontrado nesta data.`,
          '',
          `[Local confirmado pela data da foto]`,
        ].join('\n'),
      });
      
      // Terminal com método
      nodes.push({
        id: 'terminal-method',
        title: 'Log do terminal',
        source: 'terminal',
        access: 'hidden',
        location: 'Terminal (histórico)',
        reveals: [
          `Método: ${story.method}`,
        ],
        content: [
          `$ cat registros.log`,
          '',
          `[2024-03-${Math.floor(Math.random() * 28) + 1}] ALERTA`,
          `${underline(story.method!.charAt(0).toUpperCase() + story.method!.slice(1))}.`,
          `Detectado acesso por: ${story.villain}`,
          '',
          `[Logs subsequentes foram deletados]`,
        ].join('\n'),
      });
      
      // Post revelando cúmplice
      nodes.push({
        id: 'social-accomplice',
        title: 'Post público',
        source: 'social',
        access: 'search',
        location: 'Twitter / X',
        reveals: [
          `Cúmplice: ${story.accomplice!.name} (${story.accomplice!.profession})`,
        ],
        content: [
          `@${story.accomplice!.name.toLowerCase().replace(' ', '_')} • ${story.when}`,
          '',
          `Reunião produtiva hoje com ${story.villain}.`,
          `Grandes mudanças vindo por aí! 💼`,
          '',
          `Bio: ${underline(story.accomplice!.profession)}`,
          '',
          `💬 23  🔁 7  ❤️ 45`,
        ].join('\n'),
      });
    }
  }
  
  // ===== MODO MESTRE: pista falsa, localização atual e prova decisiva com variação =====
  if (difficulty === 'master') {
    const masterVariant = Math.floor(Math.random() * 2); // 2 variações
    
    if (masterVariant === 0) {
      // Variação 1: Social + Uber + Calendar + Bank + Terminal
      
      // Rede social com pista falsa
      nodes.push({
        id: 'social-false-clue',
        title: 'Post suspeito',
        source: 'social',
        access: 'search',
        location: 'Twitter / X',
        reveals: [
          `Suspeito falso: ${story.falseClue!.suspect}`,
          `Verdade: ${story.falseClue!.truth}`,
        ],
        content: [
          `@usuario_anonimo • 3 dias atrás`,
          '',
          `Todo mundo suspeitava de ${underline(story.falseClue!.suspect)}.`,
          ``,
          `Mas acabei de descobrir que ${underline(story.falseClue!.truth)}.`,
          '',
          `Será que alguém mais sabe disso?`,
          '',
          `💬 47  🔁 12  ❤️ 89`,
        ].join('\n'),
      });
      
      // Uber revelando localização atual
      nodes.push({
        id: 'uber-location',
        title: 'Histórico de viagens',
        source: 'uber',
        access: 'search',
        location: 'Uber',
        reveals: [
          `Localização atual: ${story.currentLocation}`,
        ],
        content: [
          `Suas viagens`,
          '',
          `${story.when} • 23:52`,
          '',
          `Aeroporto Internacional → Terminal de Embarque`,
          `R$ 47,20 • 22 min`,
          '',
          `Destino final: ${underline(story.currentLocation!)}`,
          `[Passagem aérea confirmada]`,
        ].join('\n'),
      });
      
      // Calendário (extra, confirma encontro)
      nodes.push({
        id: 'calendar-meeting',
        title: 'Evento no calendário',
        source: 'calendar',
        access: 'search',
        location: 'Google Calendar',
        reveals: [
          `Encontro com ${story.accomplice!.name}`,
        ],
        content: [
          `Google Calendar`,
          '',
          `${story.when}`,
          `21:00 — 22:00`,
          '',
          `Reunião: ${underline(story.accomplice!.name)}`,
          `${story.where}`,
          '',
          `Descrição: "Assunto confidencial. Não comentar."`,
        ].join('\n'),
      });
      
      // Extrato bancário
      nodes.push({
        id: 'bank-transfers',
        title: 'Extrato bancário',
        source: 'bank',
        access: 'hidden',
        location: 'Banco do Brasil (app)',
        reveals: [
          `Transferências para ${story.villain}`,
        ],
        content: [
          `Extrato - Últimos 30 dias`,
          '',
          `${story.when}`,
          `PIX enviado: ${underline(story.villain)}`,
          `${underline('R$ 15.400,00')}`,
          '',
          `${Math.floor(Math.random() * 28) + 1}/03/2024`,
          `TED enviada: ${underline(story.villain)}`,
          `${underline('R$ 8.750,00')}`,
          '',
          `[Movimentações suspeitas identificadas]`,
        ].join('\n'),
      });
      
      // Terminal com prova decisiva
      nodes.push({
        id: 'terminal-proof',
        title: 'Prova decisiva',
        source: 'terminal',
        access: 'hidden',
        location: 'Terminal (histórico)',
        reveals: [
          `Prova: ${story.decisiveProof}`,
        ],
        content: [
          `$ history | tail -20`,
          '',
          `...`,
          `142  cd Documentos/Privado`,
          `143  ls -la`,
          `144  cat ${underline(story.decisiveProof!.replace(/^(a|o) /, ''))}`,
          `145  cp backup.zip ~/Desktop/.hidden/`,
          `146  rm -rf .cache`,
          '',
          `[Essa é a prova que faltava]`,
        ].join('\n'),
      });
    } else {
      // Variação 2: Fórum + Cloud + Site + Mensagem + Arquivo
      
      // Fórum com pista falsa
      nodes.push({
        id: 'forum-false-clue',
        title: 'Discussão no fórum',
        source: 'forum',
        access: 'search',
        location: 'ForumBR',
        reveals: [
          `Suspeito falso: ${story.falseClue!.suspect}`,
          `Verdade: ${story.falseClue!.truth}`,
        ],
        content: [
          `Tópico: Caso sem solução`,
          `Por: investigador_777`,
          `Postado há 4 dias`,
          '',
          `Inicialmente, todos achavam que era ${underline(story.falseClue!.suspect)}.`,
          '',
          `Porém, ${underline(story.falseClue!.truth)}.`,
          '',
          `Respostas: 23 • Visualizações: 1.2k`,
        ].join('\n'),
      });
      
      // Drive/Cloud com localização
      nodes.push({
        id: 'cloud-location',
        title: 'Arquivo na nuvem',
        source: 'cloud',
        access: 'hidden',
        location: 'Google Drive',
        reveals: [
          `Localização atual: ${story.currentLocation}`,
        ],
        content: [
          `Google Drive / Particular / .backup`,
          '',
          `novo_endereco.txt`,
          `Modificado: ${story.when}`,
          '',
          `Conteúdo:`,
          `Se precisar me encontrar, estarei em ${underline(story.currentLocation!)}.`,
          `Não compartilhe com ninguém.`,
        ].join('\n'),
      });
      
      // Site/notícia com contexto
      nodes.push({
        id: 'site-context',
        title: 'Notícia relacionada',
        source: 'site',
        access: 'search',
        location: 'Portal de Notícias',
        reveals: [
          `Contexto: ${story.accomplice!.profession} sob investigação`,
        ],
        content: [
          `Portal G1 — Economia`,
          `Publicado: ${story.when}`,
          '',
          `${underline(story.accomplice!.profession)} ${story.accomplice!.name} investigado`,
          '',
          `Autoridades apuram suposto envolvimento em fraude.`,
          `Conexão com ${story.villain} ainda não confirmada.`,
          '',
          `Leia mais →`,
        ].join('\n'),
      });
      
      // Mensagem com prova
      nodes.push({
        id: 'message-proof',
        title: `Mensagem de ${firstName}`,
        source: 'message',
        access: 'hidden',
        location: 'WhatsApp (arquivadas)',
        reveals: [
          `Prova: ${story.decisiveProof}`,
        ],
        content: [
          `${firstName}`,
          `${story.when}, 23:14`,
          '',
          `Encontrei. Está em ${underline(story.decisiveProof!)}.`,
          'Essa é a prova que faltava.',
          '',
          'Não posso mais ficar aqui.',
        ].join('\n'),
      });
      
      // Arquivo final de backup
      nodes.push({
        id: 'file-backup',
        title: 'Backup completo',
        source: 'file',
        access: 'hidden',
        location: 'Arquivos / .backup_final',
        reveals: [
          `Resumo completo do caso`,
        ],
        content: [
          `backup_completo.txt`,
          '',
          `RESUMO:`,
          `Responsável: ${underline(story.villain)}`,
          `Cúmplice: ${underline(story.accomplice!.name)}`,
          `Localização: ${underline(story.currentLocation!)}`,
          `Prova: ${underline(story.decisiveProof!)}`,
          '',
          `[Arquivo criptografado - acesso restrito]`,
        ].join('\n'),
      });
    }
  }
  
  // ===== APP TRANCADO POR SENHA (normal+) =====
  // A senha fica escondida em uma nota/arquivo (ver linkNodes).
  if (lockedApp) {
    nodes.push({
      id: 'locked-app',
      title: lockedApp.title,
      source: lockedApp.source,
      access: 'hidden',
      location: lockedApp.location,
      reveals: [
        `Ameaça de ${story.villain}`,
      ],
      content: [
        `${lockedApp.name} — conversa privada`,
        '',
        `De: ${story.villain}`,
        `Para: ${firstName}`,
        '',
        `"Já avisei. Se você abrir a boca, vai se arrepender.`,
        `Você não tem ideia de quem está lidando."`,
        '',
        `[Mensagem enviada ${story.when ?? 'há 2 dias'}]`,
      ].join('\n'),
    });
  }
  
  // FINAL: B.O. App (resolução)
  const finalNode: DiscoveryNode = {
    id: 'bo-app',
    title: 'Boletim de Ocorrência',
    source: 'boApp',
    access: 'final',
    location: 'B.O. App',
    reveals: ['Resolução completa do caso'],
    content: generateBOContent(story),
  };
  
  nodes.push(finalNode);
  
  linkNodes(nodes, story);
  
  return {
    nodes,
    finalNodeId: 'bo-app',
  };
}

const LOCKED_APPS: { title: string; source: SourceType; location: string; name: string }[] = [
  { title: 'Mensagens privadas', source: 'social', location: 'Instagram — mensagens', name: 'Instagram' },
  { title: 'Perfil privado', source: 'social', location: 'Facebook — perfil privado', name: 'Facebook' },
  { title: 'Área restrita', source: 'site', location: 'Site de encontros — área restrita', name: 'site de encontros' },
];

function appendContent(node: DiscoveryNode, extra: string): void {
  node.content = `${node.content}${extra}`;
}

function connect(nodes: DiscoveryNode[], fromId: string, toId: string, kind: LockKind, lockLabel: string): void {
  const from = nodes.find((n) => n.id === fromId);
  const to = nodes.find((n) => n.id === toId);
  if (!from || !to) return;
  to.lockedBy = fromId;
  to.lockKind = kind;
  to.lockLabel = lockLabel;
  from.unlocks = [...(from.unlocks ?? []), toId];
}

function makeCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

/** Esconde uma senha no conteúdo do nó de origem e tranca o nó de destino com ela. */
function hidePassword(
  nodes: DiscoveryNode[],
  source: DiscoveryNode | undefined,
  target: DiscoveryNode | undefined,
  labelPrefix: string,
  note: string,
): void {
  if (!source || !target || target.lockedBy || source.id === target.id) return;
  const code = makeCode();
  appendContent(source, `\n\n${note}: ${underline(code)}`);
  connect(nodes, source.id, target.id, 'password', `${labelPrefix}: ${code}`);
}

/**
 * Liga as descobertas: uma entrega a chave que libera a outra.
 * Carta → senha do notebook; e-mail → senha do arquivo;
 * nota → senha do app trancado; foto → data para o Maps;
 * no Mestre, cada pista esconde mais senhas e datas;
 * todas → B.O.
 */
function linkNodes(nodes: DiscoveryNode[], story: import('./story').StoryData): void {
  // 1. Senha do notebook: a carta libera tudo que está "unlocked"
  for (const node of nodes) {
    if (node.access === 'unlocked' && node.id !== 'letter') {
      connect(nodes, 'letter', node.id, 'password', 'Senha do notebook');
    }
  }
  
  // 2. Senha escondida no e-mail/mensagem libera o arquivo escondido
  const suspectNode = nodes.find((n) => n.id === 'email-initial' || n.id === 'message-suspect');
  const methodNode = nodes.find((n) => n.id === 'sheet-method' || n.id === 'file-method' || n.id === 'terminal-method');
  hidePassword(nodes, suspectNode, methodNode, 'Senha do arquivo', 'P.S.: senha do arquivo escondido');
  
  // 3. Senha escondida na nota/arquivo libera o app trancado
  const lockedAppNode = nodes.find((n) => n.id === 'locked-app');
  const noteNode = nodes.find((n) => n.id === 'notes-reasons' || n.id === 'file-reasons' || n.id === 'message-proof');
  hidePassword(nodes, noteNode, lockedAppNode, 'Senha do app', 'Anotação: senha do app trancado');
  
  // 4. Data da foto libera a busca no Maps
  const photo = nodes.find((n) => n.id === 'photo-when-where');
  const maps = nodes.find((n) => n.id === 'maps-location');
  if (photo && maps && !maps.lockedBy) {
    const dataReveal = photo.reveals.find((r) => r.startsWith('Data: ')) ?? '';
    connect(nodes, photo.id, maps.id, 'date', `Data da foto: ${dataReveal.replace('Data: ', '')}`);
  }
  
  // 5. Mestre: mais senhas e datas escondidas entre as pistas
  if (story.difficulty === 'master') {
    linkMasterLocks(nodes, story);
  }
  
  // 6. O B.O. depende de todas as descobertas anteriores
  const finalNode = nodes.find((n) => n.id === 'bo-app');
  if (finalNode) {
    finalNode.dependsOn = nodes.filter((n) => n.id !== finalNode.id).map((n) => n.id);
  }
}

/** No Mestre, mais apps e arquivos ficam trancados por senhas e datas espalhadas nas pistas. */
function linkMasterLocks(nodes: DiscoveryNode[], story: import('./story').StoryData): void {
  const suspect = nodes.find((n) => n.id === 'email-initial' || n.id === 'message-suspect');
  const clue = nodes.find((n) => n.id === 'social-false-clue' || n.id === 'forum-false-clue');
  const calendar = nodes.find((n) => n.id === 'calendar-meeting' || n.id === 'calendar-when-where');
  const uber = nodes.find((n) => n.id === 'uber-location');
  const bank = nodes.find((n) => n.id === 'bank-transfers');
  const terminalProof = nodes.find((n) => n.id === 'terminal-proof');
  const messageProof = nodes.find((n) => n.id === 'message-proof');
  const backup = nodes.find((n) => n.id === 'file-backup');
  const site = nodes.find((n) => n.id === 'site-context');
  const cloud = nodes.find((n) => n.id === 'cloud-location');
  
  // Pista falsa → senha do terminal e senha das mensagens arquivadas
  hidePassword(nodes, clue, terminalProof, 'Senha do terminal', 'Anotação: senha do terminal');
  hidePassword(nodes, clue, messageProof, 'Senha das mensagens', 'Anotação: senha das mensagens');
  
  // E-mail/mensagem → senha da agenda
  hidePassword(nodes, suspect, calendar, 'Senha da agenda', 'P.S.: senha da agenda');
  
  // Agenda (data do evento) → histórico de viagens
  if (calendar && uber && !uber.lockedBy) {
    connect(nodes, calendar.id, uber.id, 'date', `Data do evento: ${story.when ?? ''}`);
  }
  
  // Recibo do Uber → senha do banco
  hidePassword(nodes, uber, bank, 'Senha do banco', 'Recibo: senha do banco');
  
  // Mensagens arquivadas → senha do backup final
  hidePassword(nodes, messageProof, backup, 'Senha do backup', 'P.S.: senha do backup');
  
  // Notícia → senha do Drive
  hidePassword(nodes, site, cloud, 'Senha do Drive', 'Nota do editor: senha do Drive');
}

function generateBOContent(story: import('./story').StoryData): string {
  const { sender, relationship, whatHappened, villain, villainProfession, difficulty } = story;
  const firstName = sender.split(' ')[0];
  
  const u = underline;
  
  const lines = [
    `BOLETIM DE OCORRÊNCIA ELETRÔNICO`,
    ``,
    `Declarante: ${u('Você')}`,
    `Assunto: Desaparecimento de ${u(sender)} (${u(relationship)})`,
    ``,
    `RESUMO DO CASO:`,
    ``,
  ];
  
  if (difficulty === 'easy') {
    lines.push(
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Responsável: ${u(villain)}.`,
    );
  } else if (difficulty === 'normal') {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Motivos: ${u(reasonsText)}.`,
      ``,
      `Responsável: ${u(villain)} (${u(villainProfession)} de ${firstName}).`,
    );
  } else if (difficulty === 'hard') {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `Data: ${u(story.when!)}`,
      `Local: ${u(story.where!)}`,
      ``,
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Motivos: ${u(reasonsText)}.`,
      ``,
      `Responsável: ${u(villain)} (${u(villainProfession)} de ${firstName}).`,
      `Método: ${u(story.method!)}.`,
      `Cúmplice: ${u(story.accomplice!.name)} (${u(story.accomplice!.profession)}).`,
    );
  } else {
    const reasonsText = story.reasons!.length === 2
      ? `${story.reasons![0]} e ${story.reasons![1]}`
      : story.reasons!.length === 3
      ? `${story.reasons![0]}, ${story.reasons![1]} e ${story.reasons![2]}`
      : story.reasons!.map((r, i) => i === 0 ? r : i === story.reasons!.length - 1 ? `e ${r}` : r).join(', ');
    
    lines.push(
      `Data: ${u(story.when!)}`,
      `Local: ${u(story.where!)}`,
      ``,
      `${u(firstName)} ${u(whatHappened)}.`,
      ``,
      `Motivos: ${u(reasonsText)}.`,
      ``,
      `Responsável: ${u(villain)} (${u(villainProfession)} de ${firstName}).`,
      `Método: ${u(story.method!)}.`,
      `Cúmplice: ${u(story.accomplice!.name)} (${u(story.accomplice!.profession)}).`,
      ``,
      `Pista falsa: ${u(story.falseClue!.suspect)} (${u(story.falseClue!.truth)}).`,
      ``,
      `Localização atual: ${u(story.currentLocation!)}.`,
      `Prova decisiva: ${u(story.decisiveProof!)}.`,
    );
  }
  
  lines.push('', `${u('B.O. registrado com sucesso.')}`);
  
  return lines.join('\n');
}
