import { useCallback, useEffect, useRef, useState } from 'react';
import { Calculator as CalculatorIcon } from 'lucide-react';

type CalcOp = 'add' | 'subtract' | 'multiply' | 'divide' | null;

const OP_LABEL: Record<Exclude<CalcOp, null>, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

/** Calculadora simples de quatro operações, usada dentro do CaixaOS. */
export function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [stored, setStored] = useState(0);
  const [op, setOp] = useState<CalcOp>(null);
  const [waiting, setWaiting] = useState(false);

  const clean = (n: number) => Math.round(n * 1e10) / 1e10;

  const format = (n: number) => {
    if (!Number.isFinite(n)) return 'Erro';
    return clean(n).toString();
  };

  const digit = useCallback(
    (d: string) => {
      setDisplay((cur) => (waiting ? d : cur === '0' ? d : cur + d));
      setWaiting(false);
    },
    [waiting]
  );

  const decimal = useCallback(() => {
    setDisplay((cur) => {
      if (waiting) {
        setWaiting(false);
        return '0.';
      }
      return cur.includes('.') ? cur : cur + '.';
    });
  }, [waiting]);

  const clear = useCallback(() => {
    setDisplay('0');
    setExpression('');
    setStored(0);
    setOp(null);
    setWaiting(false);
  }, []);

  const negate = useCallback(() => {
    setDisplay((cur) => {
      const n = parseFloat(cur);
      if (!Number.isFinite(n)) return cur;
      return cur.startsWith('-') ? cur.slice(1) : `-${cur}`;
    });
  }, []);

  const percent = useCallback(() => {
    setDisplay((cur) => format(parseFloat(cur) / 100));
  }, []);

  const pressOp = useCallback(
    (nextOp: Exclude<CalcOp, null>) => {
      const value = parseFloat(display);
      if (!Number.isFinite(value)) return;
      setStored((s) => {
        if (op === null) {
          setExpression(`${format(value)} ${OP_LABEL[nextOp]}`);
          return value;
        }
        if (waiting) {
          setExpression(`${format(s)} ${OP_LABEL[nextOp]}`);
          return s;
        }
        const result = compute(s, value, op);
        setDisplay(format(result));
        setExpression(`${format(result)} ${OP_LABEL[nextOp]}`);
        return result;
      });
      setOp(nextOp);
      setWaiting(true);
    },
    [display, op, waiting]
  );

  const equals = useCallback(() => {
    if (op === null) return;
    const value = parseFloat(display);
    if (!Number.isFinite(value)) return;
    const result = compute(stored, value, op);
    setDisplay(format(result));
    setExpression(`${format(stored)} ${OP_LABEL[op]} ${format(value)} =`);
    setOp(null);
    setWaiting(true);
  }, [stored, op, display]);

  const compute = (a: number, b: number, operation: CalcOp) => {
    switch (operation) {
      case 'add':
        return a + b;
      case 'subtract':
        return a - b;
      case 'multiply':
        return a * b;
      case 'divide':
        return b === 0 ? Number.NaN : a / b;
      default:
        return b;
    }
  };

  const rows = [
    ['C', '+/-', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  const handleKey = (label: string) => {
    if (label === 'C') return clear();
    if (label === '+/-') return negate();
    if (label === '%') return percent();
    if (label === '=') return equals();
    if (label === '.') return decimal();
    if (label === '/') return pressOp('divide');
    if (label === '*') return pressOp('multiply');
    if (label === '-') return pressOp('subtract');
    if (label === '+') return pressOp('add');
    return digit(label);
  };

  const isOp = (l: string) => ['/', '*', '-', '+'].includes(l);
  const isEquals = (l: string) => l === '=';

  /** Atalhos do teclado físico: números, operações e Enter. */
  const keyboard = useCallback(
    (e: KeyboardEvent) => {
      const { key } = e;

      // Números (linha superior e teclado numérico)
      if (key >= '0' && key <= '9') {
        e.preventDefault();
        digit(key);
        return;
      }
      if (/^Numpad[0-9]$/.test(key)) {
        e.preventDefault();
        digit(key.slice(-1));
        return;
      }

      // Vírgula / ponto
      if (key === '.' || key === ',' || key === 'Decimal') {
        e.preventDefault();
        decimal();
        return;
      }

      // Operações
      if (key === '+') {
        e.preventDefault();
        pressOp('add');
        return;
      }
      if (key === '-') {
        e.preventDefault();
        pressOp('subtract');
        return;
      }
      if (key === '*') {
        e.preventDefault();
        pressOp('multiply');
        return;
      }
      if (key === '/') {
        e.preventDefault();
        pressOp('divide');
        return;
      }

      // Enter / Igual
      if (key === 'Enter' || key === '=') {
        e.preventDefault();
        equals();
        return;
      }

      // Limpar
      if (key === 'Escape' || key === 'Backspace' || key.toLowerCase() === 'c') {
        e.preventDefault();
        clear();
        return;
      }
    },
    [digit, decimal, pressOp, equals, clear]
  );

  const keyboardRef = useRef(keyboard);
  keyboardRef.current = keyboard;

  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    const onKey = (e: KeyboardEvent) => {
      if (!mountedRef.current) return;
      keyboardRef.current(e);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      mountedRef.current = false;
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="app-calculator">
      <div className="app-toolbar">
        <CalculatorIcon size={13} />
        <span className="sheet-title">Calculadora</span>
      </div>
      <div className="calc-tape">{expression}</div>
      <div className="calc-display" aria-live="polite">
        {display}
      </div>
      <div className="calc-grid">
        {rows.map((row) =>
          row.map((label) => {
            const span = label === '0' ? 2 : 1;
            const active = isOp(label) || isEquals(label);
            return (
              <button
                key={label}
                type="button"
                className={`calc-btn ${active ? 'calc-btn-op' : ''}`}
                style={{ gridColumnEnd: `span ${span}` }}
                onClick={() => handleKey(label)}
              >
                {label}
              </button>
            );
          })
        )}
      </div>
      <div className="app-statusbar">
        <span>CaixaOS · Calculadora</span>
      </div>
    </div>
  );
}
