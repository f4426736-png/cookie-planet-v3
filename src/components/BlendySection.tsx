import React from 'react';

export const BlendySection: React.FC = () => {
  return (
    <section
      id="blendy-section"
      aria-label="Blendy — Real fruit smoothies"
      className="relative w-full h-screen min-h-[560px] overflow-hidden bg-[#C2B0DC]"
    >
      <iframe
        src="/blendy.html"
        title="Blendy — Real fruit smoothies"
        className="w-full h-full border-0 block"
        loading="lazy"
      />
    </section>
  );
};
