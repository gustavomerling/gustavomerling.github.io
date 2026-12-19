// Idioma do jogo (português ou inglês). Cada texto é escrito no lugar onde aparece: tr('português', 'English').
// A escolha fica salva no navegador; a primeira vez segue o idioma do navegador.
export type Lang = 'pt' | 'en';

/** Nome do jogo (título da aba, menu, fim). */
export const GAME_NAME = 'Hundred';

const KEY = 'clareira-lang';
const hasDom = typeof window !== 'undefined' && typeof localStorage !== 'undefined';
let lang: Lang = (hasDom && (localStorage.getItem(KEY) as Lang | null)) || (hasDom && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');

export const getLang = () => lang;

export function setLang(l: Lang) {
  lang = l;
  if (hasDom) {
    localStorage.setItem(KEY, l);
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  }
}

/** Texto no idioma atual. */
export const tr = (pt: string, en: string) => (lang === 'en' ? en : pt);
