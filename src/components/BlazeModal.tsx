import React, { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';

interface BlazeModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const BlazeModal: React.FC<BlazeModalProps> = ({
  isOpen = true,
  onClose,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data === 'blaze:close') {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('message', handleMessage);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#E2461E] overflow-hidden">
      <iframe
        ref={iframeRef}
        src="/blaze.html?v=7"
        title="Blaze — Spicy Instant Noodles"
        className="w-full h-full border-none block"
        onLoad={() => iframeRef.current?.focus()}
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect"
        className="fixed bottom-4 left-4 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3A0B03]/90 hover:bg-[#3A0B03] text-[#FFF3E6] text-[11px] font-medium tracking-wide backdrop-blur-md border border-[#FFF3E6]/25 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default BlazeModal;
