import { useEffect, useState } from 'react';

/** Rota /notes: visualizador de notas/fotos/cartas físicas (mock). */
export function NotesPage() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    // Mock data: items from caixa contents
    const mock = [
      'Bilhete manuscrito — encontrado na caixa',
      'Foto impressa — data: 14/03, GPS: 40.7128, -74.0060',
      'Carta da caixa — descrição do vilão',
      'Nota fiscal — comprovante de compra',
    ];
    setItems(mock);
  }, []);

  return (
    <div className="notes-page">
      <h2>Notas e documentos</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}