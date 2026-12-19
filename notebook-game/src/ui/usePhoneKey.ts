import { useEffect } from 'react';
import { useGame } from '../game/store';

/** C abre e fecha o celular (não com o bilhete aberto, sentado ou na troca de dia). */
export function usePhoneKey() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'KeyC' || e.repeat) return;
      const s = useGame.getState();
      if (!s.locked || s.seat || s.fade || s.modal === 'note' || s.consoleOpen) return;
      s.setModal(s.modal === 'phone' ? null : 'phone');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
