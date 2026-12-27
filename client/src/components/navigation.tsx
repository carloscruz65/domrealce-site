import { useState, useEffect, useMemo } from "react";
import { Menu, X, ShoppingCart, Calculator } from "lucide-react";
import { buildCalculatorUrl } from "@/utils/calculatorAttribution";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import logoDomrealce from "@/assets/domrealce-logo.png";
import GlobalBreadcrumbs from "@/components/GlobalBreadcrumbs";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesMobileOpen, setIsServicesMobileOpen] = useState(false);
  const [location, setLocation] = useLocation();

  // 🔢 Número de produtos no carrinho (lido do localStorage "cart")
  const [cartCount, setCartCount] = useState(0);

  // ✅ Ordem (manual) dos serviços para Anterior/Seguinte
  const servicesOrder = useMemo(
    () => [
      { href: "/servico-design-grafico", label: "Design Gráfico" },
      { href: "/servico-impressao-digital", label: "Impressão Digital" },
      { href: "/servico-papel-parede", label: "Papel de Parede" },
      { href: "/servico-telas-artisticas", label: "Telas Artísticas" },
      { href: "/servico-autocolantes", label: "Autocolantes e Etiquetas" },
      { href: "/servico-decoracao-viaturas", label: "Decoração de Viaturas" },
      { href: "/servico-espacos-comerciais", label: "Espaços Comerciais" },
      { href: "/servico-peliculas-protecao-solar", label: "Películas Proteção Solar" },
    ],
    []
  );

  // Mostrar barra apenas em páginas de serviço
  const isServicePage = location.startsWith("/servico-");

  const prevNext = useMemo(() => {
    if (!isServicePage) return { prev: null as null | (typeof servicesOrder)[number], next: null as null | (typeof servicesOrder)[number] };

    const idx = servicesOrder.findIndex((s) => s.href === location);
    if (idx === -1) return { prev: null, next: null };

    const prev = idx > 0 ? servicesOrder[idx - 1] : null;
    const next = idx < servicesOrder.length - 1 ? servicesOrder[idx + 1] : null;

    return { prev, next };
  }, [isServicePage, location, servicesOrder]);

  // Header height = logo h-14 + padding py-3 (~72px). Mantém como estava.
  const HEADER_HEIGHT_PX = 72;
  const PREV_NEXT_HEIGHT_PX = 40; // barra fina (h-10)

  // Migalhas têm de descer: somar header + barra (quando existir)
  const breadcrumbsTopPadding = HEADER_HEIGHT_PX;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fechar menu ao clicar fora (mobile)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      const nav = document.querySelector("nav");
      if (isMenuOpen && nav && !nav.contains(target)) {
        setIsMenuOpen(false);
        setIsServicesMobileOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isMenuOpen]);

  // Ler e acompanhar o carrinho no localStorage
  useEffect(() => {
    const updateCartCount = () => {
      try {
        const savedCart = localStorage.getItem("cart");
        if (!savedCart) {
          setCartCount(0);
          return;
        }

        const items = JSON.parse(savedCart) as Array<{
          quantidade?: number;
          quantity?: number;
        }>;

        const total = items.reduce(
          (sum, item) => sum + (item.quantidade ?? item.quantity ?? 1),
          0
        );

        setCartCount(total);
      } catch (error) {
        console.error("Erro ao ler carrinho do localStorage:", error);
      }
    };

    // Atualiza ao carregar
    updateCartCount();

    // Atualiza se o carrinho mudar noutra aba/janela
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "cart") {
        updateCartCount();
      }
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener("cartUpdated", updateCartCount);

    // Atualização periódica para apanhar alterações feitas na mesma página
    const intervalId = window.setInterval(updateCartCount, 5000); // A cada 5 segundos (otimizado)

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("cartUpdated", updateCartCount);
      window.clearInterval(intervalId);
    };
  }, []);

  const isServicesActive =
    location === "/servicos" || location.startsWith("/servico-");

  const baseLinkClasses =
    "relative transition-all duration-300 font-medium px-3 py-2 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/5";

  const activeLinkClasses = "text-brand-yellow bg-white/5";

  return (
    <>
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 border-b border-white/10 ${
          isScrolled
            ? "bg-black/95 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
            : "bg-black/70 backdrop-blur-xl"
        }`}
      >
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* LOGO */}
            <Link href="/" className="flex items-center space-x-3">
              <img
                src={logoDomrealce}
                alt="DOMREALCE Logo"
                className="h-12 w-auto sm:h-14"
                width={180}
                height={56}
              />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-full bg-black/40 border border-white/5 backdrop-blur">
              <Link
                href="/"
                className={`${baseLinkClasses} ${
                  location === "/" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>

              <Link
                href="/sobre"
                className={`${baseLinkClasses} ${
                  location === "/sobre" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>

              {/* Serviços com DROPDOWN (desktop) */}
              <div className="relative group">
                <button
                  type="button"
                  className={`${baseLinkClasses} flex items-center gap-1 ${
                    isServicesActive ? activeLinkClasses : ""
                  }`}
                  onClick={() => setLocation("/servicos")}
                >
                  Serviços
                  <span className="text-xs">▾</span>
                  {isServicesActive && (
                    <span className="absolute left-3 right-3 -bottom-1 h-[2px] rounded-full bg-brand-yellow/80" />
                  )}
                </button>

                <div
                  className="
                    absolute left-0 top-full
                    w-72
                    bg-black border border-[#333] rounded-xl shadow-2xl
                    opacity-0 pointer-events-none
                    group-hover:opacity-100 group-hover:pointer-events-auto
                    hover:opacity-100 hover:pointer-events-auto
                    transition-opacity duration-200
                    z-50
                  "
                >
                  <ul className="py-2">
                    <li>
                      <Link
                        href="/servicos"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brand-yellow hover:bg-[#181818] border-b border-[#222] mb-1"
                      >
                        ✦ Ver todos os serviços
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-design-grafico"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Design Gráfico
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-impressao-digital"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Impressão Digital
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-papel-parede"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Papel de Parede
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-telas-artisticas"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Telas Artísticas
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-autocolantes"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Autocolantes e Etiquetas
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-decoracao-viaturas"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Decoração de Viaturas
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-espacos-comerciais"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Espaços Comerciais
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/servico-peliculas-protecao-solar"
                        className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                      >
                        Películas de Proteção Solar
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <Link
                href="/portfolio"
                className={`${baseLinkClasses} ${
                  location === "/portfolio" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Portfólio
              </Link>

              <Link
                href="/loja"
                className={`${baseLinkClasses} ${
                  location === "/loja" || location.startsWith("/loja/") ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Loja
              </Link>

              <Link
                href="/noticias"
                className={`${baseLinkClasses} ${
                  location === "/noticias" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Notícias
              </Link>

              <Link
                href="/blog"
                className={`${baseLinkClasses} ${
                  location === "/blog" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>

              <Link
                href="/contactos"
                className={`${baseLinkClasses} ${
                  location === "/contactos" ? activeLinkClasses : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contactos
              </Link>

              <a href={buildCalculatorUrl()} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-yellow px-3 py-2 text-sm font-bold text-black hover:bg-brand-yellow/90">
                <Calculator className="h-4 w-4" /> Calcular preço
              </a>

              {/* Cart Button – com badge */}
              <Link
                href="/carrinho"
                className={`ml-1 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  location === "/carrinho"
                    ? "bg-brand-yellow text-brand-dark shadow-lg shadow-brand-yellow/30"
                    : "bg-brand-yellow text-black hover:bg-brand-yellow/90 hover:shadow-lg hover:shadow-brand-yellow/30"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="relative">
                  <ShoppingCart className="h-4 w-4" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-[18px] px-1 h-[18px] rounded-full bg-black text-brand-yellow text-[10px] font-bold flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span>Carrinho</span>
              </Link>
            </div>

            <a href={buildCalculatorUrl()} aria-label="Calcular preço online" className="xl:hidden ml-auto inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-xl bg-brand-yellow px-2.5 text-xs font-bold text-black hover:bg-brand-yellow/90 sm:px-4 sm:text-sm">
              <Calculator className="h-4 w-4" /> Calcular
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={[
                "xl:hidden",
                "flex items-center gap-2",
                "h-11 px-2.5 sm:px-3",
                "rounded-xl",
                "bg-zinc-800 ring-1 ring-zinc-700",
                "text-white",
                "hover:bg-zinc-600 hover:ring-zinc-500",
                "active:bg-zinc-500",
                "transition-colors duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70",
              ].join(" ")}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                if (!isMenuOpen) setIsServicesMobileOpen(false);
              }}
            >
              {isMenuOpen ? (
                <>
                  <X className="h-7 w-7" />
                  <span className="hidden sm:inline text-sm font-semibold">Fechar</span>
                </>
              ) : (
                <>
                  <Menu className="h-7 w-7" />
                  <span className="hidden sm:inline text-sm font-semibold">Menu</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="xl:hidden mt-4 pb-4 border-t border-white/10 pt-3">
              <div className="flex flex-col space-y-2">
                <Link
                  href="/"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/"
                      ? "bg-white/5 text-brand-yellow"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Início
                </Link>

                <Link
                  href="/sobre"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/sobre"
                      ? "bg-white/5 text-brand-turquoise"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sobre
                </Link>

                {/* Serviços com SUBMENU (mobile) */}
                <div className="rounded-lg bg-black/60 border border-gray-800">
                  <button
                    type="button"
                    className={`w-full text-left transition-all duration-300 font-medium py-3 px-4 rounded-lg flex items-center justify-between ${
                      location.startsWith("/servico-")
                        ? "bg:white/5 text-brand-yellow"
                        : "text-white/80"
                    }`}
                    onClick={() => setIsServicesMobileOpen((prev) => !prev)}
                  >
                    <span>Serviços</span>
                    <span className="text-xs">
                      {isServicesMobileOpen ? "▴" : "▾"}
                    </span>
                  </button>

                  {isServicesMobileOpen && (
                    <div className="border-t border-gray-800">
                      <div className="flex flex-col py-1">
                        <Link
                          href="/servicos"
                          className="px-6 py-3 text-sm font-semibold text-brand-yellow hover:bg-[#181818] border-b border-gray-800 mb-1"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          ✦ Ver todos os serviços
                        </Link>
                        <Link
                          href="/servico-design-grafico"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Design Gráfico
                        </Link>
                        <Link
                          href="/servico-impressao-digital"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Impressão Digital
                        </Link>
                        <Link
                          href="/servico-papel-parede"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Papel de Parede
                        </Link>
                        <Link
                          href="/servico-telas-artisticas"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Telas Artísticas
                        </Link>
                        <Link
                          href="/servico-autocolantes"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Autocolantes e Etiquetas
                        </Link>
                        <Link
                          href="/servico-decoracao-viaturas"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Decoração de Viaturas
                        </Link>
                        <Link
                          href="/servico-espacos-comerciais"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Espaços Comerciais
                        </Link>
                        <Link
                          href="/servico-peliculas-protecao-solar"
                          className="px-6 py-2 text-sm text-gray-200 hover:bg-[#181818] hover:text-brand-yellow"
                          onClick={() => {
                            setIsMenuOpen(false);
                            setIsServicesMobileOpen(false);
                          }}
                        >
                          Películas de Proteção Solar
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/portfolio"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/portfolio"
                      ? "bg-white/5 text-brand-yellow"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Portfólio
                </Link>

                <Link
                  href="/loja"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    (location === "/loja" || location.startsWith("/loja/"))
                      ? "bg-white/5 text-brand-turquoise"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Loja
                </Link>

                <Link
                  href="/noticias"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/noticias"
                      ? "bg-white/5 text-brand-green"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Notícias
                </Link>

                <Link
                  href="/blog"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/blog"
                      ? "bg-white/5 text-brand-yellow"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blog
                </Link>

                <Link
                  href="/contactos"
                  className={`transition-all duration-300 font-medium py-3 px-4 rounded-lg text-left ${
                    location === "/contactos"
                      ? "bg-white/5 text-brand-coral"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contactos
                </Link>

                {/* Cart Button Mobile – com badge */}
                <Link
                  href="/carrinho"
                  className={`transition-all duration-300 font-semibold py-3 px-4 rounded-lg text-left flex items-center gap-2 ${
                    location === "/carrinho"
                      ? "bg-brand-yellow text-black shadow-lg shadow-brand-yellow/30"
                      : "bg-brand-yellow text-black hover:bg-brand-yellow/90"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="relative">
                    <ShoppingCart className="h-4 w-4" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 min-w-[18px] px-1 h-[18px] rounded-full bg-black text-brand-yellow text-[10px] font-bold flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </div>
                  <span>Carrinho</span>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* ✅ Barra fina Anterior / Seguinte (só nas páginas de serviço) */}
      {isServicePage && (prevNext.prev || prevNext.next) ? (
        <div
          className="sticky z-40 border-b border-white/10 bg-black/70 backdrop-blur"
          style={{ top: `${HEADER_HEIGHT_PX}px` }}
        >
          <div className="container mx-auto px-4">
            <div className="h-10 flex items-center justify-between text-sm">
              {/* Anterior */}
              <div className="min-w-[120px]">
                {prevNext.prev ? (
                  <Link
                    href={prevNext.prev.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    ← <span className="text-white/80">{prevNext.prev.label}</span>
                  </Link>
                ) : (
                  <span className="text-white/30"> </span>
                )}
              </div>

              <div className="text-[11px] text-white/40 hidden sm:block">
                Serviços
              </div>

              {/* Seguinte */}
              <div className="min-w-[120px] text-right">
                {prevNext.next ? (
                  <Link
                    href={prevNext.next.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <span className="text-white/80">{prevNext.next.label}</span> →
                  </Link>
                ) : (
                  <span className="text-white/30"> </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Breadcrumbs global (aparece em todas as páginas; na Home devolve null) */}
      <div style={{ paddingTop: `${breadcrumbsTopPadding}px` }}>
        <GlobalBreadcrumbs />
      </div>
    </>
  );
}