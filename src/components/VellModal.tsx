import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface VellModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const VellModal: React.FC<VellModalProps> = ({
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
      if (e.data === 'vell:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#cfd2d4] overflow-hidden">
      <iframe
        src="/vell.html"
        title="VELL — Create a Character"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-4 left-4 z-[100000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#262428]/70 hover:bg-[#262428] text-white text-[11px] font-medium tracking-wide backdrop-blur-md border border-white/30 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default VellModal;
