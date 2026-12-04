import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface WoofleModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const WoofleModal: React.FC<WoofleModalProps> = ({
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
      if (e.data === 'woofle:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#a7b4e3] overflow-hidden">
      <iframe
        src="/woofle.html"
        title="Woofle por Angelica Proyect: Snacks Naturales para Perros"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-[68px] left-3 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d1a22]/75 hover:bg-[#1d1a22] text-[#f8f2ea] text-[11px] font-medium tracking-wide backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default WoofleModal;
