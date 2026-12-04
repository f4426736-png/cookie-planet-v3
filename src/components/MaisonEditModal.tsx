import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface MaisonEditModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const MaisonEditModal: React.FC<MaisonEditModalProps> = ({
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
      if (e.data === 'maison-edit:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#efede9] overflow-hidden">
      <iframe
        src="/maison-edit.html"
        title="Maison Edit × Angelica Proyect — Arma tu Look"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-2.5 left-3 z-[100000] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#151515]/80 hover:bg-[#151515] text-white text-[10px] font-medium tracking-wide backdrop-blur-md border border-white/25 shadow-md transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3 h-3" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default MaisonEditModal;
