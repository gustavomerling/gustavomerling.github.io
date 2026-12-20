// Sites fictícios usados pelo navegador do notebook e do celular.
// Tudo é conteúdo de exemplo (texto puro) só para testar layout e quantidade.

export type SiteCategory =
  | 'busca'
  | 'email'
  | 'mensagem'
  | 'social'
  | 'mapas'
  | 'agenda'
  | 'nuvem'
  | 'forum'
  | 'noticia'
  | 'transporte'
  | 'banco'
  | 'governo'
  | 'utilidade';

export interface SiteLink {
  label: string;
  to: string;
}

export interface SiteSection {
  title?: string;
  lines: string[];
  links?: SiteLink[];
}

export interface Site {
  id: string;
  name: string;
  domain: string;
  category: SiteCategory;
  /** Cor do ícone/letra do site. */
  accent: string;
  letter: string;
  summary: string;
  sections: SiteSection[];
  /** Palavras extras para a busca. */
  keywords?: string[];
}

export const SITES: Site[] = [
  {
    id: 'search',
    name: 'Caixa Busca',
    domain: 'busca.caixa',
    category: 'busca',
    accent: '#2f6fd0',
    letter: 'Q',
    summary: 'Buscador da web fictícia.',
    sections: [
      {
        title: 'Mais buscados',
        lines: [
          'notícias de hoje',
          'endereço Rua das Palmeiras',
          'consulta de PIX',
          'contratos de consultoria',
        ],
      },
    ],
  },
  {
    id: 'gmail',
    name: 'Gmail',
    domain: 'mail.google.com',
    category: 'email',
    accent: '#d93025',
    letter: 'G',
    summary: 'E-mail do perfil herdado.',
    keywords: ['email', 'correio', 'caixa de entrada'],
    sections: [
      {
        title: 'Caixa de entrada (3 não lidos)',
        lines: [
          'Marina — Se algo acontecer comigo — 23:41 — "Se você está lendo isso, não confie em ninguém."',
          'Henrique Salles — Assunto pendente — 18:07 — "Precisamos conversar sobre o que ficou combinado."',
          'Banco — Alerta de movimentação — ontem — "PIX de R$ 15.400,00 realizado."',
          'Odete — Chave na gaveta — 12/03 — "Passa aqui quando puder."',
        ],
      },
      {
        title: 'Pastas',
        lines: ['Recebidos (128)', 'Enviados (46)', 'Rascunhos (2)', 'Spam (1)'],
      },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Web',
    domain: 'web.whatsapp.com',
    category: 'mensagem',
    accent: '#1faa59',
    letter: 'W',
    summary: 'Conversas e contatos do celular.',
    keywords: ['mensagem', 'mensagens', 'chat', 'conversa', 'zap'],
    sections: [
      {
        title: 'Conversas recentes',
        lines: [
          'Marina — "Não aguento mais. Descobri quem é." — 23:14',
          'Henrique Salles — "Me responde hoje, por favor." — 18:07',
          'Odete — "A chave está na gaveta." — 12/03',
          'Grupo Família — "Alguém sabe da Marina?" — 2 dias',
        ],
      },
      {
        title: 'Contatos',
        lines: ['Marina (irmã)', 'Odete (vizinha)', 'Henrique Salles (trabalho)', '+55 11 9••••-4471 (sem nome)'],
      },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    domain: 'instagram.com',
    category: 'social',
    accent: '#d6249f',
    letter: 'I',
    summary: 'Perfis e mensagens privadas.',
    keywords: ['rede social', 'foto', 'stories', 'dm'],
    sections: [
      {
        title: 'Perfis',
        lines: [
          '@marina.s — perfil privado — 312 publicações — 208 seguidores',
          '@h.salles — perfil público — 1.204 seguidores',
          '@odete.casa — perfil público — 96 publicações',
        ],
      },
      {
        title: 'Publicações recentes',
        lines: [
          '@h.salles — "Reunião produtiva hoje. Grandes mudanças vindo por aí." — 23 curtidas',
          '@odete.casa — "Bolo de cenoura de domingo." — 41 curtidas',
        ],
      },
      {
        title: 'Mensagens privadas',
        lines: ['3 conversas — área restrita, pede código de acesso'],
      },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    domain: 'facebook.com',
    category: 'social',
    accent: '#1877f2',
    letter: 'F',
    summary: 'Perfis públicos e privados.',
    keywords: ['rede social', 'perfil'],
    sections: [
      {
        title: 'Perfis',
        lines: [
          'Marina Alves — 148 amigos — última atividade há 3 semanas',
          'Perfil privado trancado: 2 publicações visíveis só para amigos',
          'Henrique Salles — público — "Novos projetos em breve."',
        ],
      },
    ],
  },
  {
    id: 'x',
    name: 'X / Twitter',
    domain: 'x.com',
    category: 'social',
    accent: '#0f1419',
    letter: 'X',
    summary: 'Posts públicos e anônimos.',
    keywords: ['twitter', 'post', 'rede social'],
    sections: [
      {
        title: 'Posts recentes',
        lines: [
          '@investigador_777 — "Caso sem solução? Alguém tem informações?" — 4 dias',
          '@usuario_anonimo — "Todo mundo suspeitava do sócio, mas a verdade está nos bastidores." — 3 dias',
          '@h_salles — "Reunião produtiva hoje com a diretoria." — 2 dias',
        ],
      },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    domain: 'linkedin.com',
    category: 'social',
    accent: '#0a66c2',
    letter: 'in',
    summary: 'Perfis profissionais e contatos.',
    keywords: ['profissional', 'emprego', 'contato'],
    sections: [
      {
        title: 'Perfis',
        lines: [
          'Henrique Salles — Diretor de Operações — 2 conexões em comum',
          'Marina Alves — Analista — "Em busca de novas oportunidades."',
        ],
      },
      {
        title: 'Pesquisas recentes',
        lines: ['"consultor confiável"', '"empresa de auditoria"'],
      },
    ],
  },
  {
    id: 'maps',
    name: 'Google Maps',
    domain: 'maps.google.com',
    category: 'mapas',
    accent: '#34a853',
    letter: 'M',
    summary: 'Linha do tempo e locais salvos.',
    keywords: ['mapa', 'localização', 'local', 'timeline', 'endereço'],
    sections: [
      {
        title: 'Sua linha do tempo',
        lines: [
          '14/03 — 23:14 às 23:47 — Rua das Palmeiras, 120 — permaneceu 33 minutos',
          '13/03 — 21:00 — Escritório Central — permaneceu 1h',
          '12/03 — 22:10 — Rua das Palmeiras, 120 — permaneceu 20 minutos',
        ],
      },
      {
        title: 'Locais salvos',
        lines: ['Sítio do Vale', 'Aeroporto Internacional', 'Hotel Baixa', 'Escritório Central'],
      },
      {
        title: 'Buscas recentes',
        lines: ['"estacionamento perto do centro"', '"como chegar ao aeroporto"', '"Rua das Palmeiras"'],
      },
    ],
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    domain: 'calendar.google.com',
    category: 'agenda',
    accent: '#4285f4',
    letter: 'C',
    summary: 'Compromissos e eventos.',
    keywords: ['calendário', 'agenda', 'evento', 'compromisso'],
    sections: [
      {
        title: 'Próximos eventos',
        lines: [
          '14/03, 21:00–22:00 — Encontro importante — "Assunto confidencial. Não comentar."',
          '15/03, 06:40 — Voo para Lisboa — passagem confirmada',
          '12/03, 09:00 — Reunião com Henrique Salles',
        ],
      },
      {
        title: 'Hoje',
        lines: ['Nenhum evento.'],
      },
    ],
  },
  {
    id: 'drive',
    name: 'Google Drive',
    domain: 'drive.google.com',
    category: 'nuvem',
    accent: '#e0a800',
    letter: 'D',
    summary: 'Arquivos na nuvem.',
    keywords: ['nuvem', 'arquivo', 'arquivos', 'backup', 'cloud'],
    sections: [
      {
        title: 'Meu Drive',
        lines: [
          'Particular/.backup/novo_endereco.txt — modificado 14/03',
          'Particular/contratos/contrato_assinado.pdf — 12/03',
          'backup_completo.zip — compartilhado por Marina — somente leitura',
        ],
      },
      {
        title: 'Acesso restrito',
        lines: ['4 arquivos pedem senha para abrir.'],
      },
    ],
  },
  {
    id: 'forumbr',
    name: 'Fórum BR',
    domain: 'forumbr.net',
    category: 'forum',
    accent: '#7c3aed',
    letter: 'F',
    summary: 'Fórum com tópicos e discussões.',
    keywords: ['fórum', 'tópico', 'discussão'],
    sections: [
      {
        title: 'Tópicos',
        lines: [
          'Caso sem solução — por investigador_777 — 23 respostas — 1,2 mil visualizações',
          'Alguém conhece a Rua das Palmeiras? — 8 respostas',
          'Dúvida sobre contratos de consultoria — 4 respostas',
        ],
      },
      {
        title: 'Último post',
        lines: ['"Inicialmente todos achavam que era o sócio. Mas os documentos dizem outra coisa."'],
      },
    ],
  },
  {
    id: 'g1',
    name: 'Portal G1',
    domain: 'g1.globo.com',
    category: 'noticia',
    accent: '#c4170c',
    letter: 'G1',
    summary: 'Notícias e manchetes.',
    keywords: ['notícia', 'noticias', 'jornal', 'portal'],
    sections: [
      {
        title: 'Manchetes',
        lines: [
          'Investigação apura fraude em contratos de consultoria — 14/03',
          'Diretor de operações é afastado após denúncia anônima — 13/03',
          'Aeroporto registra movimento acima do normal no fim de semana — 15/03',
        ],
      },
      {
        title: 'Economia',
        lines: ['Dólar sobe 0,4% na semana.'],
      },
    ],
  },
  {
    id: 'uber',
    name: 'Uber',
    domain: 'uber.com',
    category: 'transporte',
    accent: '#111111',
    letter: 'U',
    summary: 'Histórico de viagens.',
    keywords: ['corrida', 'viagem', 'transporte', 'táxi'],
    sections: [
      {
        title: 'Suas viagens',
        lines: [
          '14/03, 23:52 — Aeroporto Internacional → Terminal de Embarque — R$ 47,20 — 22 min',
          '12/03, 22:10 — Escritório Central → Rua das Palmeiras, 120 — R$ 18,90',
          'Destino final registrado: Terminal de Embarque',
        ],
      },
      {
        title: 'Pagamento',
        lines: ['Cartão final 4821'],
      },
    ],
  },
  {
    id: 'bank',
    name: 'Banco do Brasil',
    domain: 'bb.com.br',
    category: 'banco',
    accent: '#003399',
    letter: 'B',
    summary: 'Extrato e transferências.',
    keywords: ['banco', 'extrato', 'pix', 'transferência', 'dinheiro'],
    sections: [
      {
        title: 'Conta corrente',
        lines: ['Saldo: R$ 3.214,80'],
      },
      {
        title: 'Extrato (últimos 30 dias)',
        lines: [
          '14/03 — PIX enviado — R$ 15.400,00 — Henrique Salles',
          '12/03 — Compra no débito — Hotel Baixa — R$ 420,00',
          '10/03 — TED enviada — R$ 8.750,00 — Henrique Salles',
          '09/03 — Salário — R$ 4.100,00',
        ],
      },
    ],
  },
  {
    id: 'bo',
    name: 'B.O. App',
    domain: 'servicos.gov.br/bo',
    category: 'governo',
    accent: '#1f6feb',
    letter: 'BO',
    summary: 'Boletim de ocorrência.',
    keywords: ['boletim', 'ocorrência', 'polícia', 'registro'],
    sections: [
      {
        title: 'Boletim de Ocorrência — rascunho',
        lines: ['Registro provisório'],
      },
      {
        title: 'Campos',
        lines: ['Envolvidos', 'Local', 'Data', 'Motivo', 'Provas', 'Descrição'],
      },
      {
        title: 'Status',
        lines: ['A resolução fecha o caso quando o relato bate com as provas.'],
      },
    ],
  },
  {
    id: 'dating',
    name: 'Encontros',
    domain: 'encontros.social',
    category: 'utilidade',
    accent: '#e11d74',
    letter: 'E',
    summary: 'Site de encontros com área restrita.',
    keywords: ['relacionamento', 'perfil', 'encontro'],
    sections: [
      {
        title: 'Área restrita',
        lines: ['Entre com o código de acesso.'],
      },
      {
        title: 'Perfis',
        lines: ["Marina, 34 — 'Gosto de viagens e café.'", "Henrique, 41 — 'Diretor, viajo muito.'"],
      },
      {
        title: 'Mensagens privadas',
        lines: ['3 mensagens não lidas — trancadas.'],
      },
    ],
  },
];

export const SITE_BY_ID: Record<string, Site> = Object.fromEntries(SITES.map((s) => [s.id, s]));

/** Sites que aparecem na barra de favoritos do navegador. */
export const BROWSER_FAVORITES = [
  'gmail',
  'whatsapp',
  'maps',
  'instagram',
  'x',
  'g1',
  'forumbr',
  'drive',
  'calendar',
  'uber',
  'bank',
  'bo',
];

/** Histórico de navegação de exemplo (além do que o jogador visitar). */
export const BROWSER_HISTORY_SEED: { time: string; title: string; siteId: string }[] = [
  { time: '22:45', title: 'LinkedIn — Henrique Salles', siteId: 'linkedin' },
  { time: '22:47', title: 'Caixa Busca — "consultor confiável"', siteId: 'search' },
  { time: '22:51', title: 'Fórum BR — Caso sem solução', siteId: 'forumbr' },
  { time: '23:02', title: 'Google Maps — Rua das Palmeiras, 120', siteId: 'maps' },
  { time: '23:10', title: 'Gmail — Se algo acontecer comigo', siteId: 'gmail' },
];

function norm(text: string) {
  return text
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '')
    .trim();
}

/** Acha o site digitado na barra de endereço (nome, id ou domínio). */
export function siteByAddress(input: string): Site | null {
  const q = norm(input);
  if (!q) return null;
  const exact = SITES.find((s) => s.id === q || norm(s.domain) === q || norm(s.name) === q);
  if (exact) return exact;
  return (
    SITES.find((s) => q.length >= 3 && (norm(s.name).startsWith(q) || norm(s.domain).startsWith(q) || s.id.startsWith(q))) ??
    null
  );
}

/** Busca simples por nome, resumo, palavras-chave e conteúdo. */
export function searchSites(query: string): Site[] {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return SITES.filter((s) => {
    if (s.id === 'search') return false;
    const hay = norm(
      [s.name, s.domain, s.summary, ...(s.keywords ?? []), ...s.sections.flatMap((sec) => [sec.title ?? '', ...sec.lines])].join(' '),
    );
    return terms.some((t) => hay.includes(t));
  });
}
