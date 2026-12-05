import React from 'react';

interface EngineTechFooterProps {
  onCookieClick?: (slug: string) => void;
  onOrderClick?: () => void;
}

export const EngineTechFooter: React.FC<EngineTechFooterProps> = ({ onCookieClick, onOrderClick }) => {
  return (
    <footer className="site-footer">
      {/* ANIMATED DOTS STRIP */}
      <div className="footer-dots" aria-hidden="true">
        <div className="footer-dots__line" />
      </div>

      {/* FOOTER INNER */}
      <div className="site-footer__inner">
        {/* TOP GRID */}
        <div className="site-footer__top">
          {/* H2 first cell */}
          <h2 className="site-footer__h2">
            Concept Store: galletas artesanales, moda y universos 3D.
          </h2>

          {/* Nav 1: Sabores */}
          <nav className="site-footer__nav" aria-label="Sabores de Angelica Proyect">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2 block">Bakery &amp; Treats</span>
            <button
              type="button"
              onClick={() => onCookieClick?.('chocolate-chip')}
              className="text-left text-inherit hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Chocolate Chip
            </button>
            <button
              type="button"
              onClick={() => onCookieClick?.('red-velvet')}
              className="text-left text-inherit hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Red Velvet
            </button>
            <button
              type="button"
              onClick={() => onCookieClick?.('cookies-and-cream')}
              className="text-left text-inherit hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Cookies &amp; Cream
            </button>
            <button
              type="button"
              onClick={() => onCookieClick?.('oatmeal-raisin')}
              className="text-left text-inherit hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Oatmeal Raisin
            </button>
            <a href="#/woofle" className="text-[#a7b4e3] hover:text-white transition-colors">
              Woofle 3D (Pet Bakery)
            </a>
            <button
              type="button"
              onClick={onOrderClick}
              className="text-left text-amber-400 hover:text-amber-300 font-medium transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Cajas Surtidas →
            </button>
          </nav>

          {/* Nav 2: Universos & Cápsulas */}
          <nav className="site-footer__nav" aria-label="Universos y Cápsulas">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2 block">Moda &amp; Labs 3D</span>
            <a href="#/blaze" className="text-[#FF8F5C] hover:text-white transition-colors">Blaze 3D (Noodles)</a>
            <a href="#/kalapa" className="text-[#EBBE7C] hover:text-white transition-colors">KALAPA (Coconut Kaya 3D)</a>
            <a href="#/recordwall" className="text-white/90 hover:text-white transition-colors">Record Wall (Vinilos)</a>
            <a href="#/pokepal" className="text-[#f2766a] hover:text-white transition-colors">Poke Pal (Arma tu Bowl)</a>
            <a href="#/melto" className="text-[#f8cdd6] hover:text-white transition-colors">Melto 3D</a>
            <a href="#/stride" className="text-[#dfd6ee] hover:text-white transition-colors">Stride 3D</a>
            <a href="#/merch">Merch Archive 3D</a>
            <a href="#/merch-maren">MAREN 2027 Lookbook</a>
            <a href="#/merch-kairn">KAIRN Alpine 26</a>
            <a href="#/about">Sobre el Estudio</a>
          </nav>

          {/* Nav 3: Redes & Pedidos */}
          <nav className="site-footer__nav" aria-label="Redes y Contacto">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2 block">Contacto</span>
            <a href="#/contactanos" className="text-blue-400 hover:underline">
              Formulario de Pedidos
            </a>
            <a
              href="https://wa.me/?text=Hola%20Angelica%20Proyect,%20quisiera%20pedir%20galletas!"
              target="_blank"
              rel="noreferrer"
              className="text-[#6FFF00] hover:underline"
            >
              WhatsApp Pedidos
            </a>
            <a href="#/redes-sociales">Redes Sociales</a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </nav>
        </div>

        {/* BRAND ROW */}
        <div className="site-footer__brand-row">
          <a
            href="/"
            className="site-footer__brand"
            aria-label="Angelica Proyect inicio"
          >
            {/* Brand mark */}
            <span className="site-footer__mark" aria-hidden="true" />
            {/* Oversized Brand wordmark */}
            <span className="site-footer__wordmark">Angelica Proyect</span>
          </a>
        </div>

        {/* LEGAL LINE */}
        <div className="site-footer__legal">
          <p>© 2026 Angelica Proyect • Concept Store: Bakery, Moda &amp; Experiencias 3D. Todos los derechos reservados.</p>
          <a href="#privacy">Términos de Compra</a>
          <a href="#terms">Política de Entregas</a>
        </div>
      </div>
    </footer>
  );
};
