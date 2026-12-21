// Picked option per icon on /icons, kept in localStorage so a reload keeps the choices.
import { ICON_GROUPS, OPTION_LABELS, ROUND1_DECIDED, type IconOption } from './iconCatalog';

export type IconSelection = Record<string, IconOption>;

const STORAGE_KEY = 'notebook-game.icons-selection.round2';

export function loadSelection(): IconSelection {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as IconSelection) : {};
  } catch {
    return {};
  }
}

export function saveSelection(selection: IconSelection) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch {
    // storage unavailable: the choice only lives in memory
  }
}

/** Plain text to paste back in the chat: one line per icon, grouped by monopoly. */
export function selectionText(selection: IconSelection): string {
  const lines: string[] = [];
  for (const group of ICON_GROUPS) {
    lines.push(`# ${group.title}`);
    for (const entry of group.entries) {
      const decided = ROUND1_DECIDED[entry.key];
      if (decided) {
        lines.push(`${entry.key} (${entry.name}): chosen (${decided} ${OPTION_LABELS[decided]})`);
        continue;
      }
      const pick = selection[entry.key];
      lines.push(`${entry.key} (${entry.name}): ${pick ? `${pick} ${OPTION_LABELS[pick]}` : '-'}`);
    }
  }
  return lines.join('\n');
}
