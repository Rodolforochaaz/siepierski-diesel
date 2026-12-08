/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Componentes Compartilhados (/js/layout.js)
   Fonte única para Header, Menu em Tela Cheia, Transição entre Páginas,
   Preloader de Sessão e Rodapé Monumental em todas as páginas do site.
   PROIBIDO link de âncora (#) no menu: toda navegação aponta para URL própria.
   ========================================================================== */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const root = document.documentElement;
  const isFile = window.location.protocol === "file:";
  const relRoot = root.getAttribute("data-root") || "/";

  const url = (cleanPath) => {
    if (!cleanPath || !cleanPath.startsWith("/")) return cleanPath;
    if (!isFile) return cleanPath;
    const base = relRoot.endsWith("/") ? relRoot : `${relRoot}/`;
    if (cleanPath === "/") return `${base}index.html`;
    if (cleanPath.endsWith("/")) return `${base}${cleanPath.slice(1)}index.html`;
    return `${base}${cleanPath.slice(1)}`;
  };

  window.SP_URL = url;

  const buildWa = (msg) => {
    const digits = String(CFG.whatsapp || "557332925022").replace(/\D/g, "");
    const text = encodeURIComponent(msg || CFG.defaultWhatsappMessage || "");
    return `https://wa.me/${digits}${text ? `?text=${text}` : ""}`;
  };
  window.SP_WA = buildWa;

  // Identifica rota ativa para marcar item atual no menu
  const pathname = window.location.pathname.replace(/index\.html$/i, "");
  const isRouteActive = (target) => {
    if (target === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(target);
  };

  const NAV_ITEMS = [
    { num: "01", label: "Empresa", href: "/empresa/", preview: "/assets/img/base-polo-industrial.webp" },
    { num: "02", label: "Produtos", href: "/produtos/", preview: "/assets/img/tanques-s10-base.webp" },
    { num: "03", label: "Como funciona", href: "/como-funciona/", preview: "/assets/img/plataforma-carregamento.webp" },
    { num: "04", label: "Segmentos", href: "/segmentos/", preview: "/assets/img/frota-rodotrem-patio.webp" },
    { num: "05", label: "Contato", href: "/contato/", preview: "/assets/img/scania-highline-base.webp" }
  ];

  /* 1. Sprite SVG Global */
  const spriteWrap = document.createElement("div");
  spriteWrap.innerHTML = `
    <svg width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="siepierski-mark" viewBox="0 0 120 120">
          <path fill="#1E569C" d="M36.5 18.2C19.8 26.6 10 43.4 11.4 62.6C12.9 83.2 27.6 100.1 47.6 104.5C54.2 106 59.8 103.6 62.2 98.4C64.7 93 61.7 86.2 53.6 81.2L35.4 70.1C22.4 62.1 18.5 50.6 22.8 37.8C25.5 29.8 30.2 23.2 36.5 18.2Z"/>
          <path fill="#1E569C" d="M62.5 15.8C55.4 16.5 50.2 20.5 48.2 26.2C45.9 32.6 49.4 39.2 58.6 44.8L77.2 56.1C89.8 63.8 94.6 74.6 90.8 87.6C88.9 94.1 85.4 99.6 80.8 104.2C97.8 95.6 109 77.9 108.6 57.6C108.1 34.1 88.4 13.3 62.5 15.8Z"/>
          <path fill="#F8CA1B" d="M65.5 23.5C65.5 23.5 58.6 34.4 58.6 39.2C58.6 43.1 61.7 46.2 65.5 46.2C69.3 46.2 72.4 43.1 72.4 39.2C72.4 34.4 65.5 23.5 65.5 23.5Z"/>
          <path fill="#F8CA1B" d="M75.5 8.5C50.2 11.6 30.2 23.6 27.6 39.8C25.4 53.5 34.8 62.5 52.6 72.8C65.8 80.4 71.2 87.5 68.4 96.4C65.9 104.2 56.8 110.2 40.5 113.5C67.2 112.4 85.8 100.2 88.6 83.4C90.9 69.5 82.2 59.8 63.4 49.2C49.6 41.4 44.2 34.8 46.2 26.5C48.2 18.2 58.4 12.1 75.5 8.5Z"/>
        </symbol>
        <symbol id="ic-arrow-up-right" viewBox="0 0 24 24">
          <path d="M7 17 17 7"/><path d="M8 7h9v9"/>
        </symbol>
        <symbol id="ic-arrow-right" viewBox="0 0 24 24">
          <path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>
        </symbol>
        <symbol id="ic-arrow-up" viewBox="0 0 24 24">
          <path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>
        </symbol>
        <symbol id="ic-plus" viewBox="0 0 24 24">
          <path d="M12 5v14"/><path d="M5 12h14"/>
        </symbol>
      </defs>
    </svg>
    <a class="skip-link" href="#conteudo">Pular para o conteúdo principal</a>
    <div class="read-progress" id="readProgress" aria-hidden="true"></div>
    <div class="page-veil" id="pageVeil" aria-hidden="true"></div>
  `;

  /* 2. Preloader (somente na primeira visita da sessão) */
  let preloaderSeen = false;
  try {
    preloaderSeen = sessionStorage.getItem("sp_preloader_done") === "1";
  } catch (_) {}

  const preloaderHtml = preloaderSeen
    ? ""
    : `
    <div class="preloader" id="preloader" aria-hidden="true">
      <div class="preloader__top">
        <span>SIEPIERSKI DERIVADOS DE PETRÓLEO®</span>
        <span>TRR · ANP · DESDE 1996</span>
      </div>
      <div class="preloader__stage">
        <svg class="preloader__logo" viewBox="0 0 120 120">
          <path class="pl-stroke pl-stroke--blue" pathLength="1" d="M36.5 18.2C19.8 26.6 10 43.4 11.4 62.6C12.9 83.2 27.6 100.1 47.6 104.5C54.2 106 59.8 103.6 62.2 98.4C64.7 93 61.7 86.2 53.6 81.2L35.4 70.1C22.4 62.1 18.5 50.6 22.8 37.8C25.5 29.8 30.2 23.2 36.5 18.2Z"/>
          <path class="pl-stroke pl-stroke--blue" pathLength="1" d="M62.5 15.8C55.4 16.5 50.2 20.5 48.2 26.2C45.9 32.6 49.4 39.2 58.6 44.8L77.2 56.1C89.8 63.8 94.6 74.6 90.8 87.6C88.9 94.1 85.4 99.6 80.8 104.2C97.8 95.6 109 77.9 108.6 57.6C108.1 34.1 88.4 13.3 62.5 15.8Z"/>
          <path class="pl-stroke pl-stroke--gold" pathLength="1" d="M65.5 23.5C65.5 23.5 58.6 34.4 58.6 39.2C58.6 43.1 61.7 46.2 65.5 46.2C69.3 46.2 72.4 43.1 72.4 39.2C72.4 34.4 65.5 23.5 65.5 23.5Z"/>
          <path class="pl-stroke pl-stroke--gold" pathLength="1" d="M75.5 8.5C50.2 11.6 30.2 23.6 27.6 39.8C25.4 53.5 34.8 62.5 52.6 72.8C65.8 80.4 71.2 87.5 68.4 96.4C65.9 104.2 56.8 110.2 40.5 113.5C67.2 112.4 85.8 100.2 88.6 83.4C90.9 69.5 82.2 59.8 63.4 49.2C49.6 41.4 44.2 34.8 46.2 26.5C48.2 18.2 58.4 12.1 75.5 8.5Z"/>
          <g class="pl-fills"><use href="#siepierski-mark"/></g>
        </svg>
      </div>
      <div class="preloader__bottom">
        <div class="preloader__meta">
          <span>TEIXEIRA DE FREITAS — BAHIA</span>
          <span class="preloader__count" id="preloaderCount">000</span>
        </div>
        <div class="preloader__line"><span id="preloaderBar"></span></div>
      </div>
    </div>`;

  /* 3. Header Corporativo + Menu em Tela Cheia */
  const initialTheme = document.body.getAttribute("data-initial-header") || "dark";

  const desktopLinksHtml = NAV_ITEMS.map((item) => {
    const active = isRouteActive(item.href);
    return `<li><a class="top-nav__link${active ? " is-current" : ""}" href="${url(item.href)}"${active ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
  }).join("");

  const overlayLinksHtml = NAV_ITEMS.map((item) => {
    const active = isRouteActive(item.href);
    return `
      <li>
        <a href="${url(item.href)}" data-preview="${url(item.preview)}" class="${active ? "is-current" : ""}"${active ? ' aria-current="page"' : ""}>
          <span class="menu-nav__num">${item.num}</span>
          <span class="menu-nav__word">${item.label}${active ? ' <em>Atual</em>' : ""}</span>
        </a>
      </li>`;
  }).join("");

  const headerHtml = `
    <header class="site-header" id="siteHeader" data-header-theme="${initialTheme}">
      <div class="site-header__inner">
        <a class="brand-lockup" href="${url("/")}" aria-label="Siepierski Derivados de Petróleo — Página inicial">
          <svg class="brand-lockup__mark" viewBox="0 0 120 120" aria-hidden="true"><use href="#siepierski-mark"/></svg>
          <span class="brand-lockup__text">
            <span class="brand-lockup__name">SIEPIERSKI<sup>®</sup></span>
            <span class="brand-lockup__sub">Derivados de Petróleo</span>
          </span>
        </a>

        <nav class="top-nav" aria-label="Menu principal">
          <ul class="top-nav__list">
            ${desktopLinksHtml}
          </ul>
        </nav>

        <div class="site-header__actions">
          <a class="header-quote" href="${url("/contato/")}">
            <span>Pedir cotação</span>
            <svg class="ic" aria-hidden="true"><use href="#ic-arrow-right"/></svg>
          </a>

          <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuOverlay" aria-label="Abrir menu completo">
            <span class="menu-btn__label" id="menuBtnLabel">Menu</span>
            <span class="menu-btn__bars" aria-hidden="true"><i></i><i></i></span>
          </button>
        </div>
      </div>
    </header>

    <div class="menu-overlay" id="menuOverlay" aria-hidden="true">
      <div class="menu-overlay__preview" id="menuPreview" aria-hidden="true">
        <img id="menuPreviewImg" src="${url("/assets/img/base-polo-industrial.webp")}" width="1080" height="760" alt="">
      </div>

      <div class="menu-overlay__grid">
        <nav class="menu-nav" aria-label="Navegação completa">
          <ul class="menu-nav__list">
            ${overlayLinksHtml}
          </ul>
          <div class="menu-subproducts">
            <span class="micro-label">Especificações de produto</span>
            <div class="menu-subproducts__links">
              <a class="draw-link${isRouteActive("/produtos/diesel-s10/") ? " draw-link--gold" : ""}" href="${url("/produtos/diesel-s10/")}">Óleo Diesel S10</a>
              <a class="draw-link${isRouteActive("/produtos/diesel-s500/") ? " draw-link--gold" : ""}" href="${url("/produtos/diesel-s500/")}">Óleo Diesel S500</a>
            </div>
          </div>
        </nav>

        <aside class="menu-aside" aria-label="Informações institucionais">
          <div class="menu-aside__block">
            <span class="micro-label">Hora local · Teixeira de Freitas</span>
            <p class="live-clock"><span class="live-dot" aria-hidden="true"></span><time data-bahia-clock>--:--:--</time> <small>BRT (UTC−3)</small></p>
          </div>

          <div class="menu-aside__block">
            <span class="micro-label">Base operacional própria</span>
            <p>${CFG.address?.full || "Rodovia BR-101, Km 888, Via D-6, Lotes 100 a 102, Polo Industrial, Teixeira de Freitas — BA, CEP 45991-810"}</p>
          </div>

          <div class="menu-aside__block">
            <span class="micro-label">Canais comerciais</span>
            <p><a class="draw-link" href="${CFG.phoneHref || "tel:+557332925022"}">${CFG.phoneDisplay || "(73) 3292-5022"}</a></p>
            <p><a class="draw-link" href="${buildWa()}" target="_blank" rel="noopener">Atendimento via WhatsApp</a></p>
            <p class="menu-aside__muted">${CFG.hours || "Dias úteis em horário comercial · entregas agendadas"}</p>
          </div>

          <div class="menu-aside__block menu-aside__links">
            <a class="draw-link" href="${CFG.social?.instagram || "https://www.instagram.com/siepierski_rocha"}" target="_blank" rel="noopener">Instagram ${CFG.social?.instagramHandle || "@siepierski_rocha"}</a>
            <a class="draw-link" href="${url("/links/")}">Central de links</a>
          </div>
        </aside>
      </div>
    </div>
  `;

  /* 4. Rodapé Monumental Compartilhado */
  const footerHtml = `
    <footer class="site-footer theme-dark grain" data-theme="dark">
      <div class="frame">
        <div class="footer-cta">
          <div class="footer-cta__copy">
            <span class="micro-label">Abastecimento TRR · Teixeira de Freitas e Extremo Sul da Bahia</span>
            <h2 class="footer-cta__title">
              Solicite a cotação do dia<br>para entrega no seu <em class="serif">tanque.</em>
            </h2>
          </div>
          <div class="footer-cta__action">
            <a class="btn-editorial" href="${url("/contato/")}">
              <span>Pedir cotação</span>
              <svg class="ic" aria-hidden="true"><use href="#ic-arrow-right"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-cols">
          <div class="footer-col">
            <h3 class="micro-label">Institucional</h3>
            <ul>
              <li><a class="draw-link" href="${url("/")}">Início</a></li>
              <li><a class="draw-link" href="${url("/empresa/")}">A Empresa</a></li>
              <li><a class="draw-link" href="${url("/como-funciona/")}">Como funciona</a></li>
              <li><a class="draw-link" href="${url("/segmentos/")}">Segmentos atendidos</a></li>
              <li><a class="draw-link" href="${url("/contato/")}">Contato e cotação</a></li>
              <li><a class="draw-link" href="${url("/links/")}">Central de links</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="micro-label">Combustíveis (TRR)</h3>
            <ul>
              <li><a class="draw-link" href="${url("/produtos/")}">Visão geral e comparativo</a></li>
              <li><a class="draw-link" href="${url("/produtos/diesel-s10/")}">Óleo Diesel S10 (até 10 mg/kg)</a></li>
              <li><a class="draw-link" href="${url("/produtos/diesel-s500/")}">Óleo Diesel S500 (anterior a 2012)</a></li>
              <li class="footer-col__plain">Autorizado pela ANP</li>
              <li class="footer-col__plain">Único TRR do Extremo Sul da Bahia</li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="micro-label">Contato &amp; Base</h3>
            <address>${CFG.address?.full || "Rodovia BR-101, Km 888, Via D-6, Lotes 100 a 102, Polo Industrial, Teixeira de Freitas — BA, CEP 45991-810"}</address>
            <ul class="footer-col__contacts">
              <li><a class="draw-link" href="${CFG.phoneHref || "tel:+557332925022"}">Tel.: ${CFG.phoneDisplay || "(73) 3292-5022"}</a></li>
              <li><a class="draw-link" href="${buildWa()}" target="_blank" rel="noopener">WhatsApp Comercial</a></li>
              <li><a class="draw-link" href="mailto:${CFG.email || "contabilidade@siepierski.com.br"}">${CFG.email || "contabilidade@siepierski.com.br"}</a></li>
              <li><a class="draw-link" href="${CFG.social?.instagram || "https://www.instagram.com/siepierski_rocha"}" target="_blank" rel="noopener">Instagram ${CFG.social?.instagramHandle || "@siepierski_rocha"}</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="micro-label">Expediente &amp; Dados Legais</h3>
            <p class="footer-col__plain">${CFG.hours || "Dias úteis em horário comercial · entregas agendadas"}</p>
            <p class="footer-col__legal">
              <strong>${CFG.legalName || "Siepierski & Rocha Ltda"}</strong><br>
              CNPJ ${CFG.cnpj || "01.273.673/0001-88"}<br>
              Fundada em 26/06/1996
            </p>
            <div class="footer-clock">
              <span class="live-dot" aria-hidden="true"></span>
              <span>Teixeira de Freitas · <time data-bahia-clock>--:--:--</time></span>
            </div>
            <button type="button" class="back-top draw-link" id="backToTopBtn">
              <span>Voltar ao topo</span>
              <svg class="ic" aria-hidden="true"><use href="#ic-arrow-up"/></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Faixa em looping: SIEPIERSKI vazado com brilho especular -->
      <div class="brand-marquee" id="brandMarquee" aria-hidden="true">
        <div class="brand-marquee__track" id="brandMarqueeTrack">
          <span class="brand-marquee__item" data-text="SIEPIERSKI — ">SIEPIERSKI — </span>
          <span class="brand-marquee__item" data-text="SIEPIERSKI — ">SIEPIERSKI — </span>
          <span class="brand-marquee__item" data-text="SIEPIERSKI — ">SIEPIERSKI — </span>
          <span class="brand-marquee__item" data-text="SIEPIERSKI — ">SIEPIERSKI — </span>
        </div>
      </div>

      <div class="frame">
        <div class="footer-legal-bar">
          <p>© ${new Date().getFullYear()} ${CFG.legalName || "Siepierski & Rocha Ltda"} · Marca registrada Siepierski Derivados de Petróleo®</p>
          <div class="footer-legal-bar__right">
            <a class="draw-link" href="${url("/politica-de-privacidade/")}">Política de privacidade</a>
            <span>Desenvolvido por <a class="draw-link draw-link--gold" href="https://www.avorybr.com/" target="_blank" rel="noopener">Avory</a></span>
          </div>
        </div>
      </div>
    </footer>
  `;

  // Injeção síncrona antes e depois do <main> para evitar layout shift (CLS = 0)
  const mainEl = document.querySelector("main");
  if (mainEl) {
    mainEl.insertAdjacentHTML("beforebegin", spriteWrap.innerHTML + preloaderHtml + headerHtml);
    mainEl.insertAdjacentHTML("afterend", footerHtml);
  }
})();
