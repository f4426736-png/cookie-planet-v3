import React, { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';

interface KalapaModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const KalapaModal: React.FC<KalapaModalProps> = ({
  isOpen = true,
  onClose,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data === 'kalapa:close') {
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
    <div className="fixed inset-0 z-[99999] w-screen h-screen bg-[#DED5C4] overflow-hidden">
      <iframe
        ref={iframeRef}
        src="/kalapa.html"
        title="KALAPA Coconut Kaya"
        className="w-full h-full border-none block"
        allow="autoplay"
        onLoad={() => iframeRef.current?.focus()}
      />
      <button
        type="button"
        onClick={onClose}
        title="Volver a Angelica Proyect"
        className="fixed bottom-4 left-4 md:bottom-5 md:left-5 z-[100000] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#51372B]/90 hover:bg-[#51372B] text-[#F3EEE6] text-[11px] font-medium tracking-wide backdrop-blur-md border border-[#F3EEE6]/25 shadow-lg transition-all cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Angelica Proyect</span>
      </button>
    </div>
  );
};

export default KalapaModal;
