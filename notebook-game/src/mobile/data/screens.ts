// Tela-mock de apps do celular (texto puro, só para layout e quantidade).

export type MobileAppId =
  | 'home'
  | 'phone'
  | 'messages'
  | 'mail'
  | 'browser'
  | 'maps'
  | 'photos'
  | 'calendar'
  | 'bank'
  | 'rides'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'bo'
  | 'settings';

export interface MobileAppMeta {
  title: string;
  /** Descrição curta da tela. */
  description: string;
}

/** Mapa de apps disponíveis no celular (rótulo + descrição). */
export const MOBILE_APPS: Record<MobileAppId, MobileAppMeta> = {
  home: {
    title: 'Início',
    description: 'Tela inicial com apps recentes',
  },
  phone: {
    title: 'Telefone',
    description: 'Ligações e contatos rápidos',
  },
  messages: {
    title: 'Mensagens',
    description: 'WhatsApp e conversas',
  },
  mail: {
    title: 'E-mail',
    description: 'Caixa de entrada',
  },
  browser: {
    title: 'Buscador',
    description: 'Sites e pesquisa',
  },
  maps: {
    title: 'Mapas',
    description: 'Localizações e rotas',
  },
  photos: {
    title: 'Fotos',
    description: 'Galeria',
  },
  calendar: {
    title: 'Agenda',
    description: 'Eventos e compromissos',
  },
  bank: {
    title: 'Banco',
    description: 'Conta e transferências',
  },
  rides: {
    title: 'Corridas',
    description: 'Histórico de viagens',
  },
  instagram: {
    title: 'Instagram',
    description: 'Perfil e postagens',
  },
  facebook: {
    title: 'Facebook',
    description: 'Perfil e atualizações',
  },
  x: {
    title: 'X / Twitter',
    description: 'Posts e manchetes',
  },
  bo: {
    title: 'Boletim de Ocorrência',
    description: 'Registro de ocorrência',
  },
  settings: {
    title: 'Ajustes',
    description: 'Preferências do dispositivo',
  },
};
