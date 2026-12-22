import { useEffect } from 'react';
import { useGame } from '../../game/store';
import { isTyping } from '../../interaction/typing';

// C opens and closes the phone (not with a card open, seated or during day change).
export function usePhoneKey() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'KeyC' || e.repeat || isTyping()) return;
      const s = useGame.getState();
      if (!s.locked || s.seat || s.fade || s.modal === 'note' || s.modal === 'case' || s.consoleOpen) return;
      s.setModal(s.modal === 'phone' ? null : 'phone');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
