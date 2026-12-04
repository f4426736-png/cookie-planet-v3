import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface SunfizzModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const SunfizzModal: React.FC<SunfizzModalProps> = ({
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
      if (e.data === 'sunfizz:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#F5B39A] overflow-hidden">
      <iframe
        src="/sunfizz.html"
        title="SUNFIZZ × Angelica Proyect — Soda de Fruta Real 3D"
        className="w-full h-full border-none block"
        allow="accelerometer; autoplay; encrypted-media; gyroscope"
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect (Esc)"
        className="fixed bottom-4 left-4 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4A1E17]/80 hover:bg-[#4A1E17] text-[#FFF3EC] text-[11px] font-medium tracking-wide backdrop-blur-md border border-[#FFF3EC]/25 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default SunfizzModal;
