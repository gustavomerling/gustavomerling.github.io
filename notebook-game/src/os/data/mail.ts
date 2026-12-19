import type { OsProfile } from '../../game/slices/os';

export interface MailMessage {
  id: string;
  from: string;
  subject: string;
  time: string;
  body: string;
}

/** Caixa de entrada de exemplo por perfil. */
const BASE_MAILBOXES: Record<OsProfile, MailMessage[]> = {
  work: [
    {
      id: 'w1',
      from: 'Equipe Financeiro',
      subject: 'Fechamento do mês',
      time: '08:12',
      body: 'Bom dia, {name}.\n\nA planilha de custos já está atualizada na pasta Trabalho. Falta só a sua conferência antes da reunião de quinta.\n\nAbraços.',
    },
    {
      id: 'w2',
      from: 'Fornecedor Aurora',
      subject: 'Renovação do contrato',
      time: 'Ontem',
      body: 'Prezado(a) {name},\n\nSegue em anexo a minuta de renovação. Pedimos atenção à cláusula 9ª, que trata do aviso prévio.\n\nAtenciosamente,\nEquipe Aurora.',
    },
    {
      id: 'w3',
      from: 'Recursos Humanos',
      subject: 'Lembrete de férias',
      time: 'Seg',
      body: 'Olá, {name}.\n\nSeu saldo de férias está disponível para agendamento até o fim do trimestre. Responda este e-mail com as datas de preferência.',
    },
  ],
  case: [
    {
      id: 'c1',
      from: 'Odete',
      subject: 'Você esqueceu a chave aqui',
      time: '23:41',
      body: 'Menina,\n\nA chave que você deixou comigo está na gaveta. Se precisar, é só passar. Não some assim de novo.\n\nOdete.',
    },
    {
      id: 'c2',
      from: 'Henrique Salles',
      subject: 'Assunto pendente',
      time: '18:07',
      body: 'Marina,\n\nPrecisamos conversar sobre o que ficou combinado. Me responda hoje, por favor. Não vou insistir para sempre.\n\nHenrique.',
    },
    {
      id: 'c3',
      from: 'Notificações',
      subject: 'Reserva confirmada',
      time: '14/03',
      body: 'Sua reserva no hotel na Baixa está confirmada para o dia 14. Apresente este e-mail na recepção.',
    },
  ],
};

/**
 * Retorna a caixa de entrada personalizada com o nome do jogador.
 * Se o nome não for fornecido, usa uma saudação genérica.
 */
export function getMailbox(profile: OsProfile, playerName: string | null): MailMessage[] {
  const name = playerName || 'você';
  return BASE_MAILBOXES[profile].map((msg) => ({
    ...msg,
    body: msg.body.replace(/\{name\}/g, name),
  }));
}

/** Legacy export para manter compatibilidade. */
export const MAILBOXES = BASE_MAILBOXES;

