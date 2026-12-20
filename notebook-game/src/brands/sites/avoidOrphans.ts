/**
 * Widow/orphan fixer for rendered site text. CSS `text-wrap: pretty` only
 * avoids the very worst cases, so this measures the actual line boxes in
 * the DOM: when the last line is narrower than half the penultimate line,
 * it inserts a line break inside the penultimate line, moving a few words
 * down so the last line grows to a balanced share. Runs after mount (and
 * on resize); already-balanced paragraphs are left untouched.
 */

interface WordRef {
  node: Text;
  start: number;
  end: number;
  top: number;
  left: number;
  right: number;
}

interface LineInfo {
  words: WordRef[];
  width: number;
}

const TARGET_RATIO = 0.62;
const MIN_RATIO = 0.5;

function collectWords(el: Element): WordRef[] {
  const words: WordRef[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const textNode = node as Text;
    for (const m of textNode.nodeValue?.matchAll(/\S+/g) ?? []) {
      const range = document.createRange();
      range.setStart(textNode, m.index);
      range.setEnd(textNode, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (r.width === 0) continue;
      words.push({ node: textNode, start: m.index, end: m.index + m[0].length, top: r.top, left: r.left, right: r.right });
    }
  }
  return words;
}

function groupLines(words: WordRef[]): LineInfo[] {
  const lines: LineInfo[] = [];
  for (const word of words) {
    const current = lines[lines.length - 1];
    if (current && Math.abs(word.top - current.words[0].top) <= 2) {
      current.words.push(word);
    } else {
      lines.push({ words: [word], width: 0 });
    }
  }
  for (const line of lines) {
    const min = Math.min(...line.words.map((w) => w.left));
    const max = Math.max(...line.words.map((w) => w.right));
    line.width = max - min;
  }
  return lines;
}

/** Width of the text span from the start of one word to the end of another. */
function spanWidth(from: WordRef, to: WordRef): number {
  const range = document.createRange();
  range.setStart(from.node, from.start);
  range.setEnd(to.node, to.end);
  const rects = range.getClientRects();
  const lastRect = rects[rects.length - 1];
  return lastRect ? lastRect.right - lastRect.left : 0;
}

function fixElement(el: Element): void {
  for (let attempt = 0; attempt < 3; attempt++) {
    const lines = groupLines(collectWords(el));
    if (lines.length < 2) return;
    const prev = lines[lines.length - 2];
    const last = lines[lines.length - 1];
    if (last.width >= MIN_RATIO * prev.width) return;

    // Words to move down: enough that (last + taken) / (prev - taken)
    // reaches the target ratio, while the moved block still fits on one
    // line together with the current last line.
    const needed = (TARGET_RATIO * prev.width - last.width) / (1 + TARGET_RATIO);
    let takenFrom = -1;
    for (let i = prev.words.length - 1; i >= 0; i--) {
      const taken = spanWidth(prev.words[i], prev.words[prev.words.length - 1]);
      if (taken + last.width > prev.width * 0.98) {
        if (i === prev.words.length - 1) return; // single long word: cannot fix
        break;
      }
      takenFrom = i;
      if (taken >= needed) break;
    }
    if (takenFrom <= 0) return; // moving everything would empty the line

    const word = prev.words[takenFrom];
    const br = document.createElement('br');
    if (word.start === 0) {
      word.node.parentNode?.insertBefore(br, word.node);
    } else {
      const second = word.node.splitText(word.start);
      word.node.after(br);
      void second;
    }
  }
}

/** Rebalances every paragraph/list item under `root`. Safe to re-run. */
export function fixOrphanLines(root: HTMLElement): void {
  root.querySelectorAll('p, .bs-checklist li').forEach(fixElement);
}
