import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface MeltoModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const MeltoModal: React.FC<MeltoModalProps> = ({
  isOpen = true,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const handleMessage = (e: MessageEvent) => {
      if (e.data === 'melto:close') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('message', handleMessage);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#eea5b5] overflow-hidden">
      <iframe
        src="/melto.html"
        title="Melto × Angelica Proyect — Conos de Helado"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-[68px] left-3 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1f1a1e]/75 hover:bg-[#1f1a1e] text-[#fbf3ec] text-[11px] font-medium tracking-wide backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default MeltoModal;
