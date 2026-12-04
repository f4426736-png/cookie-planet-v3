import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface RunwayModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const RunwayModal: React.FC<RunwayModalProps> = ({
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
      if (e.data === 'runway:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-white overflow-hidden">
      <iframe
        src="/runway.html"
        title="Try the Look — Runway"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-4 left-4 z-[100000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#151413]/80 hover:bg-[#151413] text-white text-[11px] font-medium tracking-wide backdrop-blur-md border border-white/25 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default RunwayModal;
