// Dados de exemplo para apps de fonte no notebook (Mapas, Fotos, Banco, Corridas).

export interface SourceItem {
  title: string;
  meta?: string;
  lines?: string[];
}

export interface SourceAppData {
  title: string;
  accent: string;
  intro: string;
  sections: { title: string; items: SourceItem[] }[];
}

export const SOURCE_APPS: Record<string, SourceAppData> = {
  maps: {
    title: 'Mapas',
    accent: '#34a853',
    intro: 'Locais e linha do tempo.',
    sections: [
      {
        title: 'Linha do tempo',
        items: [
          { title: 'Rua das Palmeiras, 120', meta: '14/03 — 23:14 às 23:47', lines: ['Permaneceu 33 minutos', 'Última localização registrada'] },
          { title: 'Escritório Central', meta: '13/03 — 21:00', lines: ['Permaneceu 1h'] },
          { title: 'Hotel Baixa', meta: '12/03 — 22:10', lines: ['Permaneceu 20 min'] },
        ],
      },
      {
        title: 'Locais salvos',
        items: [
          { title: 'Sítio do Vale', meta: 'Favorito' },
          { title: 'Aeroporto Internacional', meta: 'Favorito' },
          { title: 'Hotel Baixa', meta: 'Favorito' },
          { title: 'Escritório Central', meta: 'Favorito' },
        ],
      },
      {
        title: 'Buscas recentes',
        items: [
          { title: '"estacionamento perto do centro"' },
          { title: '"como chegar ao aeroporto"' },
          { title: '"Rua das Palmeiras"' },
        ],
      },
    ],
  },
  photos: {
    title: 'Fotos',
    accent: '#d6249f',
    intro: 'Galeria do dispositivo.',
    sections: [
      {
        title: 'Álbum: Recentes',
        items: [
          { title: 'IMG_4821.jpg', meta: '14/03 — 23:14', lines: ['Metadados: 23:14 · GPS 40.7128, -74.0060', 'Última foto tirada neste dispositivo'] },
          { title: 'IMG_4820.jpg', meta: '14/03 — 21:00', lines: ['Metadados: 21:00 · sem GPS'] },
          { title: 'IMG_4819.jpg', meta: '12/03 — 18:30', lines: ['Metadados: 18:30 · GPS 38.7223, -9.1393'] },
        ],
      },
      {
        title: 'Álbum: Capturas de tela',
        items: [
          { title: 'Screenshot_0314.png', meta: '14/03', lines: ['Conversa do WhatsApp aberta'] },
          { title: 'Screenshot_0313.png', meta: '13/03', lines: ['E-mail do banco aberto'] },
        ],
      },
    ],
  },
  bank: {
    title: 'Banco',
    accent: '#003399',
    intro: 'Conta e extrato.',
    sections: [
      {
        title: 'Conta corrente',
        items: [
          { title: 'Saldo', meta: 'R$ 3.214,80', lines: ['Agência 1234 · Conta 56789-0'] },
        ],
      },
      {
        title: 'Extrato (últimos 30 dias)',
        items: [
          { title: '14/03 — PIX enviado', meta: 'R$ 15.400,00', lines: ['Para: Henrique Salles'] },
          { title: '12/03 — Compra no débito', meta: 'R$ 420,00', lines: ['Hotel Baixa'] },
          { title: '10/03 — TED enviada', meta: 'R$ 8.750,00', lines: ['Para: Henrique Salles'] },
          { title: '09/03 — Salário', meta: 'R$ 4.100,00', lines: ['Depósito'] },
        ],
      },
    ],
  },
  rides: {
    title: 'Corridas',
    accent: '#111111',
    intro: 'Histórico de viagens.',
    sections: [
      {
        title: 'Suas viagens',
        items: [
          { title: '14/03, 23:52 — Aeroporto Internacional → Terminal de Embarque', meta: 'R$ 47,20 · 22 min' },
          { title: '12/03, 22:10 — Escritório Central → Rua das Palmeiras, 120', meta: 'R$ 18,90 · 11 min' },
        ],
      },
      {
        title: 'Pagamento',
        items: [{ title: 'Cartão final 4821', meta: 'Visa' }],
      },
      {
        title: 'Destino final',
        items: [{ title: 'Terminal de Embarque', meta: 'Confirmado' }],
      },
    ],
  },
};
