import React, { useState, useEffect, useRef } from 'react';

interface NavLinkItem {
  label: string;
  slug?: string;
  hash?: string;
  action?: 'cookie' | 'merch' | 'hash' | 'about' | 'contact' | 'redes' | 'universes';
}

interface SubmenuData {
  col1Title: string;
  col2Title: string;
  col3Title: string;
  explore: NavLinkItem[];
  shopOrGuides?: NavLinkItem[];
  more?: NavLinkItem[];
}

const MENU_DATA: Record<string, SubmenuData> = {
  'Bakery & Treats': {
    col1Title: 'Galletas Artesanales (Origen)',
    col2Title: 'Pet Bakery · Submarca Curada',
    col3Title: 'Explorar & Pedidos',
    explore: [
      { label: '🍪 Chocolate Chip Cookie', slug: 'chocolate-chip', action: 'cookie' },
      { label: '❤️ Cookie Red Velvet', slug: 'red-velvet', action: 'cookie' },
      { label: '🍦 Cookies & Cream', slug: 'cookies-and-cream', action: 'cookie' },
      { label: '🌾 Oatmeal Raisin', slug: 'oatmeal-raisin', action: 'cookie' },
    ],
    shopOrGuides: [
      { label: '🔥 Blaze 3D · Ramen Picante', hash: '#/blaze', action: 'hash' },
      { label: '🥥 KALAPA · Coconut Kaya 3D', hash: '#/kalapa', action: 'hash' },
      { label: '🥣 Poke Pal · Arma tu Bowl', hash: '#/pokepal', action: 'hash' },
      { label: '🍦 Melto 3D · Conos Helado', hash: '#/melto', action: 'hash' },
      { label: '⚡ Stride 3D · Barras Proteína', hash: '#/stride', action: 'hash' },
      { label: '🍊 SUNFIZZ 3D · Sodas de Fruta', hash: '#/sunfizz', action: 'hash' },
      { label: '🐾 Woofle 3D · Snacks Perros', hash: '#/woofle', action: 'hash' },
      { label: 'Ficha Chocolate Chip', slug: 'chocolate-chip', action: 'cookie' },
      { label: 'Ficha Red Velvet', slug: 'red-velvet', action: 'cookie' },
      { label: 'Ficha Cookies & Cream', slug: 'cookies-and-cream', action: 'cookie' },
    ],
    more: [
      { label: '🍪 Carrusel de Galletas', action: 'universes' },
      { label: '✉️ Pedidos & Cajas Surtidas', action: 'contact' },
      { label: '🪐 Historia del Proyecto', action: 'about' },
    ],
  },
  'Moda & Merch': {
    col1Title: 'Cápsulas & Lookbooks',
    col2Title: 'Acceso a Colecciones',
    col3Title: 'Conexión Concept Store',
    explore: [
      { label: '🪞 Maison Edit — Virtual Try-On', hash: '#/maison-edit', action: 'hash' },
      { label: '🧥 Maison Vell — Depth Lookbook', hash: '#/maison-vell', action: 'hash' },
      { label: '👟 Try the Look — Runway', hash: '#/runway', action: 'hash' },
      { label: '✨ Merch Archive (Colección 3D)', hash: '#/merch', action: 'hash' },
      { label: '🪩 VELL Studio (Estilismo Virtual)', hash: '#/vell', action: 'hash' },
      { label: '👗 MAREN 2027 (Fashion Hero)', hash: '#/merch-maren', action: 'hash' },
      { label: '🏔️ KAIRN Alpine 26 (Ski-Goggles)', hash: '#/merch-kairn', action: 'hash' },
    ],
    shopOrGuides: [
      { label: 'Armar Look en Maison Edit (81 Combos)', hash: '#/maison-edit', action: 'hash' },
      { label: 'Explorar Pasarela Maison Vell SS27', hash: '#/maison-vell', action: 'hash' },
      { label: 'Explorar Carrusel Runway 3D', hash: '#/runway', action: 'hash' },
      { label: 'Crear Personaje en VELL Studio', hash: '#/vell', action: 'hash' },
      { label: 'Explorar Prendas Archive 3D', hash: '#/merch', action: 'hash' },
      { label: 'Ver Lookbook Editorial MAREN', hash: '#/merch-maren', action: 'hash' },
      { label: 'Ver Goggles KAIRN Ice-Blue', hash: '#/merch-kairn', action: 'hash' },
    ],
    more: [
      { label: '🍪 Bakery & Galletas', action: 'cookie' },
      { label: '🐾 Woofle Snacks Perros', hash: '#/woofle', action: 'hash' },
      { label: '🌐 Redes Sociales & Drops', action: 'redes' },
    ],
  },
  'Labs 3D': {
    col1Title: 'Experiencias Interactivas WebGL',
    col2Title: 'Mundos & Cápsulas',
    col3Title: 'Estudio Angelica Proyect',
    explore: [
      { label: '🔥 Blaze 3D · Noodles Picantes', hash: '#/blaze', action: 'hash' },
      { label: '🥥 KALAPA · Coconut Kaya 3D', hash: '#/kalapa', action: 'hash' },
      { label: '💿 Record Wall · Estante de Vinilos', hash: '#/recordwall', action: 'hash' },
      { label: '🥣 Poke Pal (Arma tu Bowl)', hash: '#/pokepal', action: 'hash' },
      { label: '🍦 Melto 3D (Conos Helado)', hash: '#/melto', action: 'hash' },
      { label: '⚡ Stride 3D (Barras de Proteína)', hash: '#/stride', action: 'hash' },
      { label: '🍊 SUNFIZZ 3D (Sodas en Vidrio)', hash: '#/sunfizz', action: 'hash' },
      { label: '🪞 Maison Edit — Virtual Try-On', hash: '#/maison-edit', action: 'hash' },
      { label: '🧥 Maison Vell — Depth Lookbook', hash: '#/maison-vell', action: 'hash' },
      { label: '👟 Try the Look — Runway', hash: '#/runway', action: 'hash' },
      { label: '🪩 VELL Studio (Character Creator)', hash: '#/vell', action: 'hash' },
      { label: '🐾 Woofle 3D (Bolsas Interactivas)', hash: '#/woofle', action: 'hash' },
      { label: '✨ Merch Archive (Scrubber 3D)', hash: '#/merch', action: 'hash' },
    ],
    shopOrGuides: [
      { label: '🏔️ KAIRN Alpine 26', hash: '#/merch-kairn', action: 'hash' },
      { label: '👗 MAREN Fashion Hero', hash: '#/merch-maren', action: 'hash' },
      { label: '🍪 Carrusel Galletas', action: 'universes' },
    ],
    more: [
      { label: '🪐 About / Concept Store', action: 'about' },
      { label: '🌐 Redes Sociales', action: 'redes' },
      { label: '✉️ Contáctanos', action: 'contact' },
    ],
  },
};

const NAV_ITEMS = [
  'Bakery & Treats',
  'Moda & Merch',
  'Labs 3D',
  'Redes Sociales',
  'Contáctanos',
  'About',
];

const SEARCH_SHORTCUTS: { label: string; hash?: string; slug?: string }[] = [
  { label: 'Chocolate Chip Cookie', slug: 'chocolate-chip' },
  { label: 'Red Velvet Cookie', slug: 'red-velvet' },
  { label: 'Blaze 3D (Noodles Picantes)', hash: '#/blaze' },
  { label: 'KALAPA Coconut Kaya 3D', hash: '#/kalapa' },
  { label: 'Record Wall (Estante de Vinilos)', hash: '#/recordwall' },
  { label: 'Poke Pal (Arma tu Bowl)', hash: '#/pokepal' },
  { label: 'Melto 3D (Conos Helado)', hash: '#/melto' },
  { label: 'Stride 3D (Barras Proteína)', hash: '#/stride' },
  { label: 'SUNFIZZ 3D (Sodas de Fruta)', hash: '#/sunfizz' },
  { label: 'Maison Edit — Virtual Try-On', hash: '#/maison-edit' },
  { label: 'Maison Vell — Depth Lookbook', hash: '#/maison-vell' },
  { label: 'Try the Look — Runway', hash: '#/runway' },
  { label: 'VELL Studio (Estilismo Virtual)', hash: '#/vell' },
  { label: 'Woofle 3D (Snacks Perros)', hash: '#/woofle' },
  { label: 'Merch Archive 3D', hash: '#/merch' },
  { label: 'MAREN 2027 Lookbook', hash: '#/merch-maren' },
  { label: 'KAIRN Alpine 26', hash: '#/merch-kairn' },
  { label: 'Sobre Angelica Proyect', hash: '#/about' },
];

interface AppleNavProps {
  onOpenVideoSettings?: () => void;
  onOpenGetStarted?: () => void;
  onOpenOrbisNft?: () => void;
  onOpenForma?: () => void;
  onOpenRedesSociales?: () => void;
  onOpenCookie?: (cookieSlug?: string) => void;
  onLogoClick?: () => void;
}

export const AppleNav: React.FC<AppleNavProps> = ({
  onOpenVideoSettings,
  onOpenGetStarted,
  onOpenOrbisNft,
  onOpenForma,
  onOpenRedesSociales,
  onOpenCookie,
  onLogoClick,
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click or escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSearchOpen(false);
        setBagOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isFlyoutActive = Boolean(activeMenu || searchOpen || bagOpen);

  return (
    <>
      {/* Background backdrop blur overlay when any dropdown is open */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-md transition-opacity duration-300 pointer-events-auto ${
          isFlyoutActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => {
          setActiveMenu(null);
          setSearchOpen(false);
          setBagOpen(false);
        }}
      />

      <header
        ref={navRef}
        onMouseLeave={() => setActiveMenu(null)}
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
        style={{
          backgroundColor: isFlyoutActive
            ? 'rgba(22, 22, 23, 0.98)'
            : 'rgba(22, 22, 23, 0.8)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        }}
      >
        <div className="max-w-[1024px] mx-auto px-4 sm:px-6 h-[44px] flex items-center justify-between text-neutral-300 text-[12px] font-normal tracking-[-0.01em]">
          {/* 1. Apple Logo */}
          <button
            type="button"
            onClick={(e) => {
              if (onLogoClick) {
                e.preventDefault();
                onLogoClick();
              } else {
                window.location.hash = '';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="Volver al inicio"
            className="text-neutral-300 hover:text-white transition-opacity duration-200 opacity-90 hover:opacity-100 shrink-0 py-1.5 flex items-center cursor-pointer bg-transparent border-0"
          >
            <img
              src="https://res.cloudinary.com/yxbhso8s/image/upload/v1790557694/LOGO_CONEJITO_DE_NJZ.png"
              alt="Logo Conejito NJZ - Angelica Proyect"
              className="h-5 w-auto object-contain filter drop-shadow-[0_1px_4px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform duration-200"
            />
          </button>

          {/* 2. Desktop Navigation Items */}
          <nav className="hidden md:flex items-center justify-between flex-1 mx-6 lg:mx-8">
            {NAV_ITEMS.map((item) => {
              if (item === 'Bakery & Treats' || item === 'Moda & Merch' || item === 'Labs 3D') {
                const isMerch = item === 'Moda & Merch';
                const isLabs = item === 'Labs 3D';
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setActiveMenu(activeMenu === item ? null : item);
                    }}
                    onMouseEnter={() => {
                      setActiveMenu(item);
                      setSearchOpen(false);
                      setBagOpen(false);
                    }}
                    className={`py-3 px-2 text-[12px] transition-colors duration-200 cursor-pointer flex items-center gap-1.5 font-medium whitespace-nowrap ${
                      activeMenu === item
                        ? 'text-white'
                        : isMerch
                        ? 'text-amber-300 hover:text-white'
                        : isLabs
                        ? 'text-[#a7b4e3] hover:text-white'
                        : 'text-neutral-200 hover:text-white'
                    }`}
                  >
                    <span>{item}</span>
                    <svg
                      viewBox="0 0 10 6"
                      className={`w-2 h-2 transition-transform duration-200 opacity-75 ${
                        activeMenu === item ? 'rotate-180 text-white' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M1 1L5 5L9 1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                );
              }
              if (item === 'Redes Sociales') {
                return (
                  <a
                    key={item}
                    href="#/redes-sociales"
                    onClick={() => {
                      setActiveMenu(null);
                      setSearchOpen(false);
                      setBagOpen(false);
                    }}
                    onMouseEnter={() => {
                      setActiveMenu(null);
                      setSearchOpen(false);
                      setBagOpen(false);
                    }}
                    className="py-3 px-2 text-[12px] transition-colors duration-200 cursor-pointer flex items-center gap-1.5 text-purple-300 hover:text-purple-200 font-medium whitespace-nowrap"
                  >
                    <span>Redes Sociales</span>
                  </a>
                );
              }
              if (item === 'Contáctanos') {
                return (
                  <a
                    key={item}
                    href="#/contactanos"
                    onClick={() => {
                      setActiveMenu(null);
                      setSearchOpen(false);
                      setBagOpen(false);
                    }}
                    onMouseEnter={() => {
                      setActiveMenu(null);
                      setSearchOpen(false);
                      setBagOpen(false);
                    }}
                    className="py-3 px-2 text-[12px] transition-colors duration-200 cursor-pointer flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium whitespace-nowrap"
                  >
                    <span>Contáctanos</span>
                  </a>
                );
              }
              return (
                <a
                  key={item}
                  href="#/about"
                  onClick={() => {
                    setActiveMenu(null);
                    setSearchOpen(false);
                    setBagOpen(false);
                  }}
                  onMouseEnter={() => {
                    setActiveMenu(null);
                    setSearchOpen(false);
                    setBagOpen(false);
                  }}
                  className="py-3 px-2 text-[12px] transition-colors duration-200 cursor-pointer flex items-center gap-1.5 text-[#6FFF00] hover:text-[#8aff8a] font-medium whitespace-nowrap"
                >
                  <span>About</span>
                </a>
              );
            })}
          </nav>

          {/* 3. Right Icons (Search + Bag / Actions + Mobile Hamburger) */}
          <div className="flex items-center gap-4 text-neutral-300">
            {/* Search Icon */}
            <button
              type="button"
              aria-label="Buscar en apple.com"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setActiveMenu(null);
                setBagOpen(false);
              }}
              className="hover:text-white transition-opacity duration-200 opacity-80 hover:opacity-100 cursor-pointer p-1"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 17 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              >
                <circle cx="7" cy="7" r="5.5" />
                <line x1="11" y1="11" x2="15.5" y2="15.5" />
              </svg>
            </button>

            {/* Bag Icon */}
            <button
              type="button"
              aria-label="Bolsa de compras"
              onClick={() => {
                setBagOpen((prev) => !prev);
                setActiveMenu(null);
                setSearchOpen(false);
              }}
              className="hover:text-white transition-opacity duration-200 opacity-80 hover:opacity-100 cursor-pointer p-1"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 17 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              >
                <path d="M4.5 5.5V4a4 4 0 0 1 8 0v1.5M3 5.5h11l1 9.5H2L3 5.5z" />
              </svg>
            </button>

            {/* Quick action buttons for demo video controls */}
            <a
              href="#/merch"
              title="Abrir experiencia interactiva Merch [/#/merch]"
              className="inline-flex items-center gap-1.5 text-[11px] text-amber-300 hover:text-white bg-amber-400/10 hover:bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30 transition-all font-sans tracking-tight"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>Merch</span>
            </a>

            <a
              href="#/contactanos"
              title="Abrir ventana interna Contáctanos [/#/contactanos]"
              className="inline-flex items-center gap-1.5 text-[11px] text-white hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full border border-white/20 transition-all font-sans tracking-tight"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Contáctanos</span>
            </a>

            <a
              href="#/about"
              title="Abrir ventana interna About [/#/about]"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#6FFF00] hover:text-white bg-[#6FFF00]/10 hover:bg-[#6FFF00]/20 px-3 py-1 rounded-full border border-[#6FFF00]/30 transition-all font-mono tracking-tight"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#6FFF00] animate-pulse" />
              <span>About</span>
            </a>

            {onOpenVideoSettings && (
              <button
                type="button"
                onClick={onOpenVideoSettings}
                title="Cambiar video de fondo"
                className="hidden lg:inline-flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-full border border-white/10 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Video</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              aria-label="Abrir menú de navegación"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-1 text-neutral-300 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* 4. Desktop Mega Menu Dropdown */}
        {activeMenu && MENU_DATA[activeMenu] && (
          <div
            className="w-full bg-[#161617] border-b border-[#333336] pt-10 pb-16 px-6 sm:px-12 text-white animate-in fade-in slide-in-from-top-2 duration-200"
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="max-w-[980px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Column 1: Explorar */}
              <div>
                <p className="text-[12px] text-neutral-400 mb-3 tracking-tight font-medium uppercase">
                  {MENU_DATA[activeMenu].col1Title}
                </p>
                <ul className="space-y-2.5">
                  {MENU_DATA[activeMenu].explore.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenu(null);
                          if (link.hash) {
                            window.location.hash = link.hash;
                          } else if (link.action === 'universes') {
                            window.location.hash = '';
                            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                          } else if (link.slug) {
                            onOpenCookie?.(link.slug);
                          }
                        }}
                        className={`text-left text-[20px] font-semibold tracking-tight leading-snug block transition-colors cursor-pointer ${
                          link.label.includes('Poke Pal')
                            ? 'text-[#f2766a] hover:text-white font-bold'
                            : link.label.includes('Melto')
                            ? 'text-[#f8cdd6] hover:text-white font-bold'
                            : link.label.includes('Stride')
                            ? 'text-[#dfd6ee] hover:text-white font-bold'
                            : link.label.includes('SUNFIZZ')
                            ? 'text-[#FFD8C4] hover:text-white font-bold'
                            : link.label.includes('Woofle')
                            ? 'text-[#a7b4e3] hover:text-white font-bold'
                            : link.label.includes('KAIRN')
                            ? 'text-[#44DAFD] hover:text-white font-bold'
                            : link.label.includes('MAREN')
                            ? 'text-[#F4B8A2] hover:text-white font-bold'
                            : link.label.includes('Archive')
                            ? 'text-amber-300 hover:text-white font-bold'
                            : link.slug === 'chocolate-chip'
                            ? 'text-amber-400 hover:text-amber-300 font-bold'
                            : link.slug === 'red-velvet'
                            ? 'text-rose-400 hover:text-rose-300 font-bold'
                            : link.slug === 'cookies-and-cream'
                            ? 'text-sky-300 hover:text-sky-200 font-bold'
                            : link.slug === 'oatmeal-raisin'
                            ? 'text-amber-200 hover:text-amber-100 font-bold'
                            : 'text-neutral-100 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2 */}
              {MENU_DATA[activeMenu].shopOrGuides && (
                <div>
                  <p className="text-[12px] text-neutral-400 mb-3 tracking-tight font-medium uppercase">
                    {MENU_DATA[activeMenu].col2Title}
                  </p>
                  <ul className="space-y-2">
                    {MENU_DATA[activeMenu].shopOrGuides?.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMenu(null);
                            if (link.hash) {
                              window.location.hash = link.hash;
                            } else if (link.action === 'universes') {
                              window.location.hash = '';
                              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                            } else if (link.slug) {
                              onOpenCookie?.(link.slug);
                            }
                          }}
                          className={`text-left text-[14px] font-medium block transition-colors cursor-pointer ${
                            link.label.includes('Poke Pal')
                              ? 'text-[#f2766a] hover:text-white font-medium'
                              : link.label.includes('Melto')
                              ? 'text-[#f8cdd6] hover:text-white font-medium'
                              : link.label.includes('Stride')
                              ? 'text-[#dfd6ee] hover:text-white font-medium'
                              : link.label.includes('SUNFIZZ')
                              ? 'text-[#FFD8C4] hover:text-white font-medium'
                              : link.label.includes('Woofle')
                              ? 'text-[#a7b4e3] hover:text-white font-medium'
                              : link.label.includes('KAIRN')
                              ? 'text-[#44DAFD] hover:text-white font-medium'
                              : link.label.includes('MAREN')
                              ? 'text-[#F4B8A2] hover:text-white font-medium'
                              : link.slug === 'chocolate-chip'
                              ? 'text-amber-400 hover:text-amber-300'
                              : link.slug === 'red-velvet'
                              ? 'text-rose-400 hover:text-rose-300'
                              : link.slug === 'cookies-and-cream'
                              ? 'text-sky-300 hover:text-sky-200'
                              : 'text-neutral-200 hover:text-white'
                          }`}
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Column 3 */}
              {MENU_DATA[activeMenu].more && (
                <div>
                  <p className="text-[12px] text-neutral-400 mb-3 tracking-tight font-medium uppercase">
                    {MENU_DATA[activeMenu].col3Title}
                  </p>
                  <ul className="space-y-2">
                    {MENU_DATA[activeMenu].more?.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveMenu(null);
                            if (link.hash) {
                              window.location.hash = link.hash;
                            } else if (link.action === 'universes') {
                              window.location.hash = '';
                              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                            } else if (link.action === 'cookie') {
                              window.location.hash = '';
                              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                            } else if (link.action === 'about') {
                              onOpenOrbisNft?.();
                            } else if (link.action === 'contact') {
                              onOpenForma?.();
                            } else if (link.action === 'redes') {
                              if (onOpenRedesSociales) {
                                onOpenRedesSociales();
                              } else {
                                window.location.hash = '#/redes-sociales';
                              }
                            }
                          }}
                          className={`text-left text-[14px] font-medium block transition-colors cursor-pointer ${
                            link.label.includes('Woofle')
                              ? 'text-[#a7b4e3] hover:text-white font-semibold'
                              : link.action === 'about'
                              ? 'text-[#6FFF00] hover:text-[#8aff8a]'
                              : link.action === 'contact'
                              ? 'text-blue-400 hover:text-blue-300'
                              : link.action === 'redes'
                              ? 'text-purple-300 hover:text-purple-200'
                              : 'text-neutral-200 hover:text-white'
                          }`}
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. Concept Store Search Flyout Bar */}
        {searchOpen && (
          <div className="w-full bg-[#161617] border-b border-[#333336] py-10 px-6 animate-in fade-in duration-200">
            <div className="max-w-[680px] mx-auto">
              <div className="flex items-center gap-3 border-b border-neutral-600 pb-3">
                <svg
                  className="w-5 h-5 text-neutral-400"
                  viewBox="0 0 17 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="7" cy="7" r="5.5" />
                  <line x1="11" y1="11" x2="15.5" y2="15.5" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  placeholder="Buscar galletas, Melto 3D, Stride 3D, SUNFIZZ 3D, Woofle 3D..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xl text-white outline-none placeholder:text-neutral-500 font-light"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-xs text-neutral-400 hover:text-white px-2 py-1 cursor-pointer"
                >
                  Cancelar
                </button>
              </div>

              {/* Filtered / Quick links under search */}
              <div className="mt-6">
                <p className="text-xs text-neutral-500 uppercase tracking-wider mb-3">
                  {searchQuery.trim() ? 'Resultados en Concept Store' : 'Acceso directo a drops'}
                </p>
                <div className="flex flex-wrap gap-2 text-sm text-neutral-300">
                  {SEARCH_SHORTCUTS.filter((item) =>
                    !searchQuery.trim()
                      ? true
                      : item.label.toLowerCase().includes(searchQuery.toLowerCase())
                  ).map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        if (item.hash) {
                          window.location.hash = item.hash;
                        } else if (item.slug) {
                          onOpenCookie?.(item.slug);
                        }
                      }}
                      className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-xs transition-colors cursor-pointer"
                    >
                      {item.label} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Shopping Bag Flyout */}
        {bagOpen && (
          <div className="w-full bg-[#161617] border-b border-[#333336] py-12 px-6 animate-in fade-in duration-200 text-center">
            <div className="max-w-[400px] mx-auto">
              <h3 className="text-xl font-medium text-white mb-2">
                Tu Bolsa está vacía.
              </h3>
              <p className="text-sm text-neutral-400 mb-6">
                Inicia sesión para ver si tienes productos guardados o haz tus compras.
              </p>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={onOpenGetStarted}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors cursor-pointer"
                >
                  Iniciar sesión
                </button>
                <a
                  href="#catalog"
                  onClick={() => setBagOpen(false)}
                  className="block text-sm text-blue-400 hover:underline"
                >
                  Continuar explorando
                </a>
              </div>
            </div>
          </div>
        )}

        {/* 7. Mobile Fullscreen Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-[44px] bottom-0 bg-[#161617] px-6 py-7 overflow-y-auto">
            <nav className="flex flex-col space-y-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 mb-3">
                  Bakery &amp; Treats
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="#/galleta/chocolate-chip"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCookie?.('chocolate-chip');
                    }}
                    className="w-full py-3 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-400/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>🍪 Cookie Chocolate Chip</span>
                  </a>
                  <a
                    href="#/galleta/red-velvet"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCookie?.('red-velvet');
                    }}
                    className="w-full py-3 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-400/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>❤️ Cookie Red Velvet</span>
                  </a>
                  <a
                    href="#/galleta/cookies-and-cream"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCookie?.('cookies-and-cream');
                    }}
                    className="w-full py-3 rounded-xl bg-sky-500/15 text-sky-200 border border-sky-400/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>🍦 Cookies &amp; Cream</span>
                  </a>
                  <a
                    href="#/galleta/oatmeal-raisin"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCookie?.('oatmeal-raisin');
                    }}
                    className="w-full py-3 rounded-xl bg-amber-600/15 text-amber-200 border border-amber-500/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>🌾 Oatmeal Raisin</span>
                  </a>
                  <a
                    href="#/blaze"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#E2461E]/25 text-[#FFD2BE] border border-[#FF8F5C]/50 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🔥 Blaze 3D · Ramen Picante</span>
                  </a>
                  <a
                    href="#/kalapa"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#51372B]/35 text-[#EBBE7C] border border-[#E0A85C]/45 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🥥 KALAPA · Coconut Kaya 3D</span>
                  </a>
                  <a
                    href="#/recordwall"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/10 text-white border border-white/25 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>💿 Record Wall · Vinilos</span>
                  </a>
                  <a
                    href="#/pokepal"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#0d6a6e]/30 text-[#d5efec] border border-[#f2766a]/50 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🥣 Poke Pal · Arma tu Bowl</span>
                  </a>
                  <a
                    href="#/melto"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#eea5b5]/20 text-[#f8cdd6] border border-[#eea5b5]/45 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🍦 Melto 3D · Conos Helado</span>
                  </a>
                  <a
                    href="#/stride"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#ab9ac4]/20 text-[#dfd6ee] border border-[#ab9ac4]/45 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>⚡ Stride 3D · Barras Proteína</span>
                  </a>
                  <a
                    href="#/sunfizz"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#E25B45]/20 text-[#FFD8C4] border border-[#F5B39A]/40 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🍊 SUNFIZZ 3D · Sodas de Fruta</span>
                  </a>
                  <a
                    href="#/woofle"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#a7b4e3]/20 text-[#a7b4e3] border border-[#a7b4e3]/40 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🐾 Woofle 3D · Snacks Perros</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 mb-3">
                  Moda &amp; Merch
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="#/maison-edit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/15 text-white border border-white/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🪞 Maison Edit — Virtual Try-On</span>
                  </a>
                  <a
                    href="#/maison-vell"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/15 text-white border border-white/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🧥 Maison Vell — Depth Lookbook</span>
                  </a>
                  <a
                    href="#/runway"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/15 text-white border border-white/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>👟 Try the Look — Runway</span>
                  </a>
                  <a
                    href="#/vell"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/15 text-white border border-white/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🪩 VELL Studio (Character Creator)</span>
                  </a>
                  <a
                    href="#/merch"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-400/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>✨ Merch Archive 3D</span>
                  </a>
                  <a
                    href="#/merch-maren"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#F4B8A2]/15 text-[#F4B8A2] border border-[#F4B8A2]/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>👗 MAREN 2027 Lookbook</span>
                  </a>
                  <a
                    href="#/merch-kairn"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#44DAFD]/15 text-[#44DAFD] border border-[#44DAFD]/35 text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <span>🏔️ KAIRN Alpine 26</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 mb-3">
                  Labs 3D &amp; Estudio
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="#/redes-sociales"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-400/35 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>🌐 Redes Sociales</span>
                  </a>
                  <a
                    href="#/contactanos"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-white/10 text-white border border-white/20 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>✉️ Contáctanos</span>
                  </a>
                  <a
                    href="#/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#6FFF00]/15 text-[#6FFF00] border border-[#6FFF00]/30 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <span>🪐 About Concept Store</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenVideoSettings?.();
                    }}
                    className="w-full py-3 rounded-xl bg-white/5 text-white/80 text-sm font-medium"
                  >
                    Cambiar video de fondo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenGetStarted?.();
                    }}
                    className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-medium"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
