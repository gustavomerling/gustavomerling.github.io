import type { OsProfile } from '../../game/slices/os';

export interface FsFile {
  id: string;
  name: string;
  kind: 'file';
  content: string;
}

export interface FsFolder {
  id: string;
  name: string;
  kind: 'folder';
  children: FsNode[];
}

export type FsNode = FsFile | FsFolder;

const file = (id: string, name: string, content: string): FsFile => ({ id, name, kind: 'file', content });
const folder = (id: string, name: string, children: FsNode[]): FsFolder => ({ id, name, kind: 'folder', children });

/** Conteúdo de exemplo por perfil. Depois será gerado junto com o mistério. */
export const FILE_SYSTEMS: Record<OsProfile, FsFolder> = {
  work: folder('root', 'Início', [
    folder('trabalho', 'Trabalho', [
      file(
        'relatorio',
        'Relatório semanal.txt',
        'Relatório semanal\n\n- Fechamento de custos concluído.\n- Revisar contrato do fornecedor até sexta.\n- Reunião com a equipe na quinta, 14h.\n',
      ),
      file(
        'custos',
        'Planilha de custos.csv',
        'categoria,previsto,realizado\nServidores,4200,4310\nLicenças,1800,1800\nViagens,900,640\n',
      ),
      file('ata', 'Ata da reunião.txt', 'Ata da reunião de segunda\n\n1. Cronograma aprovado.\n2. Novo fornecedor entra em testes.\n3. Nada pendente para a equipe.\n'),
    ]),
    folder('contratos', 'Contratos', [
      file('contrato', 'Contrato fornecedor.txt', 'Contrato de prestação de serviços\n\nCláusula 4ª — O prazo de entrega é de 30 dias corridos.\nCláusula 9ª — Rescisão mediante aviso prévio de 15 dias.\n'),
    ]),
    folder('modelos', 'Modelos', [
      file('proposta', 'Modelo de proposta.txt', 'Proposta comercial\n\nApresentação\nEscopo\nPrazos\nValores\n'),
    ]),
  ]),

  case: folder('root', 'Início', [
    folder('marina', 'Marina', [
      file(
        'diario',
        'Diário.txt',
        'Não confio mais no que falam de mim.\nSe algo acontecer, as respostas estão nas pastas. Sempre estiveram.\n',
      ),
      file('viagem', 'Viagem - Lisboa.txt', 'Passagem de ida: 14/03\nHotel: Baixa\nGuardar o comprovante na pasta Downloads.\n'),
      file(
        'lembrancas',
        'Lembranças.txt',
        'Sítio antigo, verão de 2009.\nFomos felizes naquele lugar.\nNinguém sabia onde a chave estava.\n',
      ),
    ]),
    folder('bagunca', 'Coisas soltas', [
      file('lista', 'Lista de compras.txt', 'Café\nPão\nPilhas\nCaderno novo\n'),
      file('rascunho', 'Rascunho sem título.txt', 'Preciso ligar para o Henrique.\nPerguntar sobre o contrato e sobre a caixa.\n'),
      file('contatos', 'Contatos antigos.txt', 'Odete - 3321\nRogério - trabalho\nHelena - não ligar\n'),
    ]),
    folder('downloads', 'Downloads', [
      file('comprovante', 'Comprovante.txt', 'Pagamento confirmado.\nValor: R$ 2.400,00\nBeneficiário: ---\n'),
      file('backup', 'backup antigo.txt', 'Se você está lendo isto, abra também as pastas ocultas do terminal.\n'),
    ]),
  ]),
};

export function findNode(root: FsFolder, id: string): FsNode | null {
  if (root.id === id) return root;
  for (const child of root.children) {
    if (child.id === id) return child;
    if (child.kind === 'folder') {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
}

/** Caminho de pastas da raiz até a pasta pedida (para o "pwd" e a trilha). */
export function folderPath(root: FsFolder, id: string): FsFolder[] | null {
  if (root.id === id) return [root];
  for (const child of root.children) {
    if (child.kind !== 'folder') continue;
    const sub = folderPath(child, id);
    if (sub) return [root, ...sub];
  }
  return null;
}

/** Resolve um nome ou id dentro de uma pasta (para o terminal). */
export function childByName(folderNode: FsFolder, name: string): FsNode | null {
  const q = name.toLowerCase();
  return folderNode.children.find((c) => c.name.toLowerCase() === q || c.id.toLowerCase() === q) ?? null;
}
