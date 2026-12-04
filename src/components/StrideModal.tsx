import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface StrideModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const StrideModal: React.FC<StrideModalProps> = ({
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
      if (e.data === 'stride:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#ab9ac4] overflow-hidden">
      <iframe
        src="/stride.html"
        title="Stride × Angelica Proyect — Barras de Proteína Vegetal"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-[68px] left-3 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1c1a1f]/75 hover:bg-[#1c1a1f] text-[#f0e8e0] text-[11px] font-medium tracking-wide backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default StrideModal;
