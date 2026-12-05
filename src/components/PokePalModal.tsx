import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PokePalModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const PokePalModal: React.FC<PokePalModalProps> = ({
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
      if (e.data === 'pokepal:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#8f969c] overflow-hidden">
      <iframe
        src="/pokepal.html"
        title="Poke Pal — Arma tu Bowl"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-4 left-4 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0d6a6e]/90 hover:bg-[#0a5155] text-[#fff8f0] text-[11px] font-medium tracking-wide backdrop-blur-md border border-[#fff8f0]/30 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default PokePalModal;
