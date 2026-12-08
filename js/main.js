/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Motor Institucional Multi-Página (/js/main.js)
   Comportamentos sóbrios e compartilhados:
     - Preloader somente na 1ª visita da sessão + transição discreta <= 0,38s entre páginas
     - Header inteligente (oculta ao descer, retorna ao subir, alterna tema claro/escuro)
     - Menu em tela cheia com preview fotográfico discreto e relógio ao vivo America/Bahia
     - Acordeões acessíveis, contadores reais, linha de progresso e formulário de cotação
   ========================================================================== */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const buildWa = (msg) =>
    typeof window.SP_WA === "function"
      ? window.SP_WA(msg)
      : `https://wa.me/${String(CFG.whatsapp || "557332925022").replace(/\D/g, "")}?text=${encodeURIComponent(
        msg || CFG.defaultWhatsappMessage || ""
      )}`;

  /* 01 · Links diretos de WhatsApp nas páginas */
  $$("[data-wa]").forEach((el) => {
    const prod = el.getAttribute("data-wa-product");
    const seg = el.getAttribute("data-wa-segment");
    let msg = CFG.defaultWhatsappMessage;
    if (prod) {
      msg = `Olá! Vim pela página de ${prod} no site da Siepierski e gostaria de solicitar a cotação do dia para entrega.`;
    } else if (seg) {
      msg = `Olá! Vim pelo site da Siepierski e gostaria de solicitar cotação de óleo diesel para ${seg}.`;
    }
    el.href = buildWa(msg);
  });

  // Ajusta links internos caso aberto via file://
  if (window.location.protocol === "file:" && typeof window.SP_URL === "function") {
    $$("a[data-route]").forEach((a) => {
      a.href = window.SP_URL(a.getAttribute("data-route"));
    });
  }

  /* 02 · Relógio ao vivo de Teixeira de Freitas (America/Bahia) */
  const clockNodes = $$("[data-bahia-clock]");
  if (clockNodes.length) {
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      timeZone: CFG.timezone || "America/Bahia",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const tickClock = () => {
      const str = fmt.format(new Date());
      clockNodes.forEach((n) => (n.textContent = str));
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* 03 · Preloader (1ª visita da sessão) + Transição curta entre páginas (<= 0,38s) */
  const preloader = $("#preloader");
  const veil = $("#pageVeil");

  window.addEventListener("pageshow", () => {
    if (veil) veil.classList.remove("is-leaving");
  });

  if (preloader) {
    if (reducedMotion) {
      preloader.remove();
    } else {
      try {
        sessionStorage.setItem("sp_preloader_done", "1");
      } catch (_) { }
      const countEl = $("#preloaderCount");
      const barEl = $("#preloaderBar");
      const strokes = $$(".pl-stroke", preloader);
      const dur = 1150;
      const t0 = performance.now();

      const step = (now) => {
        const raw = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - raw, 3);
        if (countEl) countEl.textContent = String(Math.round(eased * 100)).padStart(3, "0");
        if (barEl) barEl.style.transform = `scaleX(${eased})`;
        const drawP = Math.min(1, raw / 0.7);
        strokes.forEach((s) => (s.style.strokeDashoffset = String(1 - drawP)));
        if (raw >= 0.66) preloader.classList.add("is-filled");

        if (raw < 1) requestAnimationFrame(step);
        else {
          preloader.classList.add("is-lifting");
          setTimeout(() => preloader.remove(), 900);
        }
      };
      requestAnimationFrame(step);
    }
  }

  // Transição discreta ao navegar entre páginas internas (máx 0,24s)
  if (veil && !reducedMotion) {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      const rawHref = link.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|javascript:|https?:\/\/)/i.test(rawHref)) return;

      const dest = new URL(link.href, window.location.href);
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.search === window.location.search) return;

      e.preventDefault();
      closeMenu();
      veil.classList.add("is-leaving");
      setTimeout(() => {
        window.location.href = dest.href;
      }, 210);
    });
  }

  /* 04 · Scroll Suave (Lenis) */
  let lenis = null;
  if (!reducedMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => {
        lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  /* 05 · Header Inteligente, Menu Fullscreen e Voltar ao Topo */
  const header = $("#siteHeader");
  const menuBtn = $("#menuBtn");
  const menuBtnLabel = $("#menuBtnLabel");
  const menuOverlay = $("#menuOverlay");
  const readProgress = $("#readProgress");
  const themedBlocks = $$("[data-theme]");

  function closeMenu() {
    if (!root.classList.contains("menu-open")) return;
    root.classList.remove("menu-open");
    if (header) header.classList.remove("is-menu-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Abrir menu completo");
    }
    if (menuBtnLabel) menuBtnLabel.textContent = "Menu";
    if (menuOverlay) menuOverlay.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
    else document.body.style.overflow = "";
  }

  function openMenu() {
    root.classList.add("menu-open");
    if (header) header.classList.add("is-menu-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-label", "Fechar menu completo");
    }
    if (menuBtnLabel) menuBtnLabel.textContent = "Fechar";
    if (menuOverlay) menuOverlay.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
    else document.body.style.overflow = "hidden";
  }

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener("click", () => (root.classList.contains("menu-open") ? closeMenu() : openMenu()));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Preview fotográfico sutil no menu fullscreen (desktop)
  const menuPreview = $("#menuPreview");
  const menuPreviewImg = $("#menuPreviewImg");
  if (menuPreview && menuPreviewImg && finePointer && !reducedMotion) {
    let mx = 0, my = 0, px = 0, py = 0, visible = false;
    const follow = () => {
      if (visible) {
        px += (mx - px) * 0.15;
        py += (my - py) * 0.15;
        menuPreview.style.transform = `translate3d(${px - 120}px, ${py - 150}px, 0)`;
      }
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);

    $$(".menu-nav__list a").forEach((a) => {
      a.addEventListener("mouseenter", (e) => {
        const src = a.getAttribute("data-preview");
        if (src) menuPreviewImg.src = src;
        mx = px = e.clientX + 140;
        my = py = e.clientY;
        visible = true;
        menuPreview.classList.add("is-active");
      });
      a.addEventListener("mousemove", (e) => {
        mx = e.clientX + 140;
        my = e.clientY;
      });
      a.addEventListener("mouseleave", () => {
        visible = false;
        menuPreview.classList.remove("is-active");
      });
    });
  }

  const backTop = $("#backToTopBtn");
  if (backTop) {
    backTop.addEventListener("click", () => {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  let lastY = window.scrollY;
  let scrollVelocity = 0;

  const onScroll = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    scrollVelocity = Math.max(-24, Math.min(24, delta));
    lastY = y;

    if (readProgress) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      readProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    }

    if (header) {
      header.classList.toggle("is-stuck", y > 32);
      if (y > 140 && delta > 5) header.classList.add("is-hidden");
      else if (delta < -4 || y <= 80) header.classList.remove("is-hidden");

      const probe = 42;
      for (const blk of themedBlocks) {
        const r = blk.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) {
          header.setAttribute("data-header-theme", blk.getAttribute("data-theme") || "dark");
          break;
        }
      }
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 06 · Entradas suaves no scroll (IntersectionObserver) */
  const reveals = $$(".reveal");
  if (reveals.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  /* 07 · Contadores para números reais */
  const counters = $$(".js-counter");
  if (counters.length && "IntersectionObserver" in window) {
    const runCount = (el) => {
      const to = Number(el.getAttribute("data-to"));
      const from = Number(el.getAttribute("data-from") || 0);
      if (reducedMotion) {
        el.textContent = String(to);
        return;
      }
      const dur = 1350;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(from + (to - from) * e));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            runCount(en.target);
            cio.unobserve(en.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    counters.forEach((c) => cio.observe(c));
  }

  /* 08 · Acordeões de FAQ */
  $$(".faq-item__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
      if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 50);
    });
  });

  /* 09 · Linha de progresso em /como-funciona/ (GSAP ScrollTrigger se disponível) */
  const railFill = $("#processRailFill");
  const steps = $$(".process-step");
  if (railFill && steps.length) {
    if (window.gsap && window.ScrollTrigger && !reducedMotion) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.to(railFill, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#processFlow",
          start: "top 72%",
          end: "bottom 55%",
          scrub: 0.35,
          onUpdate: (self) => {
            steps.forEach((st, idx) => {
              st.classList.toggle("is-active", self.progress >= idx / steps.length - 0.04);
            });
          }
        }
      });
    } else {
      railFill.style.transform = "scaleY(1)";
    }
  }

  /* 10 · Faixa em looping "SIEPIERSKI" no rodapé */
  const marqueeTrack = $("#brandMarqueeTrack");
  if (marqueeTrack && !reducedMotion) {
    let xPos = 0;
    let dir = -1;
    let boost = 0;

    const loopMarquee = () => {
      const half = marqueeTrack.scrollWidth / 2;
      if (Math.abs(scrollVelocity) > 0.5) dir = scrollVelocity >= 0 ? -1 : 1;
      boost += (Math.min(4.5, Math.abs(scrollVelocity) * 0.2) - boost) * 0.08;
      scrollVelocity *= 0.9;

      xPos += dir * (0.75 + boost);
      if (half > 0) {
        if (xPos <= -half) xPos += half;
        if (xPos > 0) xPos -= half;
      }
      marqueeTrack.style.transform = `translate3d(${xPos.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(loopMarquee);
    };
    requestAnimationFrame(loopMarquee);
  }

  /* 11 · Formulário Corporativo de Cotação (/contato/) com pré-preenchimento por URL */
  const quoteForm = $("#corporateQuoteForm");
  if (quoteForm) {
    const params = new URLSearchParams(window.location.search);
    const prodParam = (params.get("produto") || "").toLowerCase();
    const segParam = (params.get("segmento") || "").toLowerCase();

    const prodSelect = $("#cProduto");
    const segSelect = $("#cSegmento");
    const volInput = $("#cVolume");
    const feedback = $("#cFeedback");

    if (prodSelect && prodParam) {
      if (prodParam.includes("500")) prodSelect.value = "Diesel S500";
      else if (prodParam.includes("10")) prodSelect.value = "Diesel S10";
    }

    if (segSelect && segParam) {
      const opt = Array.from(segSelect.options).find((o) =>
        o.value
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .includes(segParam)
      );
      if (opt) segSelect.value = opt.value;
    }

    if (volInput) {
      volInput.addEventListener("input", () => {
        const digits = volInput.value.replace(/\D/g, "").slice(0, 8);
        volInput.value = digits ? Number(digits).toLocaleString("pt-BR") : "";
      });
    }

    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nomeEl = $("#cNome");
      const empEl = $("#cEmpresa");
      const cidEl = $("#cCidade");
      const obsEl = $("#cObs");

      const nome = nomeEl.value.trim();
      const empresa = empEl.value.trim();
      const cidade = cidEl.value.trim();
      const volDigits = volInput.value.replace(/\D/g, "");
      const produto = prodSelect.value;
      const segmento = segSelect.value;
      const obs = obsEl ? obsEl.value.trim() : "";

      [nomeEl, empEl, cidEl, volInput].forEach((el) => el.setAttribute("aria-invalid", "false"));

      if (nome.length < 2) {
        nomeEl.setAttribute("aria-invalid", "true");
        feedback.textContent = "Informe seu nome para atendimento.";
        nomeEl.focus();
        return;
      }
      if (empresa.length < 2) {
        empEl.setAttribute("aria-invalid", "true");
        feedback.textContent = "Informe o nome da empresa ou propriedade rural.";
        empEl.focus();
        return;
      }
      if (cidade.length < 2) {
        cidEl.setAttribute("aria-invalid", "true");
        feedback.textContent = "Informe o município ou localidade de entrega.";
        cidEl.focus();
        return;
      }
      if (!volDigits || Number(volDigits) <= 0) {
        volInput.setAttribute("aria-invalid", "true");
        feedback.textContent = "Informe o volume estimado em litros.";
        volInput.focus();
        return;
      }

      feedback.textContent = "";
      const volFormatted = Number(volDigits).toLocaleString("pt-BR");

      const lines = [
        "Olá! Solicito a cotação do dia pelo site da Siepierski:",
        "",
        `• *Nome:* ${nome}`,
        `• *Empresa / Propriedade:* ${empresa}`,
        `• *Produto:* ${produto}`,
        `• *Volume estimado:* ${volFormatted} litros`,
        `• *Município / Localidade:* ${cidade}`,
        `• *Segmento:* ${segmento}`,
        obs ? `• *Observações:* ${obs}` : null
      ].filter(Boolean);

      window.open(buildWa(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
