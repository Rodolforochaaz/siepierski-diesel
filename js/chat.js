/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Widget do Assistente Virtual (/js/chat.js)
   - Visual de app de mensagens com selo próprio "Canal oficial da Siepierski"
   - Ciclo real de mensagem: enviada (1 tique) → entregue (2 tiques) → lida
     (tiques azuis) → "digitando…" → resposta
   - Tempo de digitação proporcional ao tamanho da resposta
   - Respostas longas chegam em até 3 bolhas
   - Se a API não responder, o motor local (/js/assistente.js) responde
   - Conversa mantida entre páginas (sessionStorage)
   ========================================================================== */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const STORAGE_KEY = "sp_assistant_history_v3";
  const READ_KEY = "sp_assistant_opened_v3";
  const PREVIEW_KEY = "sp_assistant_preview_v3";
  const REDUZIR = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = (ms) => (REDUZIR ? Math.min(ms, 120) : ms);
  const espera = (ms) => new Promise((r) => setTimeout(r, T(ms)));

  const MOTOR =
    window.SP_ASSISTENTE && window.CONHECIMENTO ? window.SP_ASSISTENTE.criar(window.CONHECIMENTO, CFG) : null;

  const SUG_INICIAIS = ["Pedir cotação", "Diferença entre S10 e S500", "Vocês entregam na minha cidade?", "Onde fica a empresa?"];
  const BOAS_VINDAS = [
    "Olá! Sou o assistente virtual da Siepierski Derivados de Petróleo.",
    "Posso tirar suas dúvidas sobre Diesel S10 e S500, entregas na sua região e a empresa, ou já montar sua cotação. Como posso ajudar?"
  ];

  const resolvePageUrl = (path) => (typeof window.SP_URL === "function" ? window.SP_URL(path) : path);
  const paginaAtual = () => {
    const p = location.pathname.replace(/index\.html$/, "");
    return p.endsWith("/") ? p : `${p}/`;
  };

  const formatTime = (ts) => {
    try {
      return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(ts || Date.now()));
    } catch (_) {
      return "agora";
    }
  };

  const linkAtendente = (text) => {
    const num = String(CFG.whatsapp || "557332925022").replace(/\D/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text || "Olá! Vim pelo assistente virtual do site da Siepierski e gostaria de falar com um atendente.")}`;
  };

  const escapeHtml = (str) =>
    String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- Montagem ---------- */
  const mountWidget = () => {
    if (document.getElementById("spChat")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="sp-chat-preview" id="spChatPreview" role="status" aria-live="polite" hidden>
        <button type="button" class="sp-chat-preview__close" id="spChatPreviewClose" aria-label="Fechar aviso">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <button type="button" class="sp-chat-preview__body" id="spChatPreviewOpen">
          <strong>Siepierski</strong>
          <span>Olá! Posso ajudar com a sua cotação de diesel?</span>
        </button>
      </div>

      <button class="sp-chat-fab" id="spChatFab" type="button" aria-label="Abrir assistente virtual da Siepierski" aria-expanded="false" aria-controls="spChat">
        <span class="sp-chat-fab__badge" id="spChatBadge" aria-hidden="true">1</span>
        <svg class="sp-chat-fab__icon sp-chat-fab__icon--chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
        <svg class="sp-chat-fab__icon sp-chat-fab__icon--close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>

      <section class="sp-chat" id="spChat" role="dialog" aria-modal="false" aria-label="Assistente virtual Siepierski" aria-hidden="true">
        <header class="sp-chat__head">
          <div class="sp-chat__avatar" aria-hidden="true">
            <svg viewBox="0 0 120 120"><use href="#siepierski-mark"/></svg>
            <span class="sp-chat__online-dot"></span>
          </div>
          <div class="sp-chat__id">
            <div class="sp-chat__title-row">
              <span class="sp-chat__name">Siepierski</span>
              <svg class="sp-chat__seal" viewBox="0 0 24 24" role="img" aria-label="Canal oficial da Siepierski">
                <title>Canal oficial da Siepierski</title>
                <polygon fill="currentColor" points="12,1.5 15.3,3.7 19.2,3.7 20.4,7.4 22.6,10.7 21.3,14.4 21.9,18.2 18.4,20.1 15.8,22.8 12,21.5 8.2,22.8 5.6,20.1 2.1,18.2 2.7,14.4 1.4,10.7 3.6,7.4 4.8,3.7 8.7,3.7"/>
                <path d="m8.4 12.3 2.3 2.3 4.9-5" fill="none" stroke="#060E1A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <span class="sp-chat__status" id="spChatStatus">online</span>
          </div>
          <button class="sp-chat__close" id="spChatClose" type="button" aria-label="Fechar conversa">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </header>

        <div class="sp-chat__human-bar">
          <span>Canal oficial da Siepierski</span>
          <a class="sp-chat__human-btn" id="spHumanFixed" href="${linkAtendente()}" target="_blank" rel="noopener">
            <span>Falar com atendente</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>
          </a>
        </div>

        <div class="sp-chat__body" id="spChatBody" aria-live="polite">
          <div class="sp-chat__day"><span>Hoje</span></div>
          <div class="sp-chat__notice">As mensagens são respondidas pelo assistente virtual da Siepierski. Para falar com uma pessoa, use “Falar com atendente”.</div>
        </div>

        <div class="sp-chat__chips" id="spChatChips" aria-label="Sugestões rápidas"></div>

        <form class="sp-chat__form" id="spChatForm">
          <label class="sr-only" for="spChatInput">Digite sua mensagem</label>
          <input class="sp-chat__input" id="spChatInput" type="text" maxlength="600" autocomplete="off" enterkeyhint="send" placeholder="Digite uma mensagem">
          <button class="sp-chat__send" id="spChatSend" type="submit" aria-label="Enviar mensagem" disabled>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21.5 12 3.4 3.6 3.4 10l12.9 2-12.9 2z"/></svg>
          </button>
        </form>
      </section>
    `;
    document.body.appendChild(wrapper);
  };
  mountWidget();

  const $ = (id) => document.getElementById(id);
  const fab = $("spChatFab");
  const badge = $("spChatBadge");
  const panel = $("spChat");
  const closeBtn = $("spChatClose");
  const body = $("spChatBody");
  const statusEl = $("spChatStatus");
  const form = $("spChatForm");
  const input = $("spChatInput");
  const sendBtn = $("spChatSend");
  const chips = $("spChatChips");
  const preview = $("spChatPreview");

  /* ---------- Estado ---------- */
  let history = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved)) history = saved;
  } catch (_) {}
  const persist = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-30)));
    } catch (_) {}
  };
  const lidoAntes = (() => {
    try {
      return sessionStorage.getItem(READ_KEY) === "1";
    } catch (_) {
      return false;
    }
  })();
  if (lidoAntes) fab.classList.add("is-read");

  /* ---------- Renderização ---------- */
  const TICK_1 = `<svg class="sp-msg__ticks" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="sp-tick-a" d="M4 6.5 7.5 10 15 2"/></svg>`;
  const TICK_2 = `<svg class="sp-msg__ticks" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 6.5 5 10l7.5-8"/><path d="M7 7.8 9.2 10l7.3-8"/></svg>`;

  const rolar = () => {
    requestAnimationFrame(() => body.scrollTo({ top: body.scrollHeight, behavior: REDUZIR ? "auto" : "smooth" }));
  };

  const setTicks = (el, estado) => {
    const meta = el && el.querySelector(".sp-msg__tickwrap");
    if (!meta) return;
    meta.dataset.state = estado;
    meta.innerHTML = estado === "sent" ? TICK_1 : TICK_2;
    meta.setAttribute("aria-label", estado === "sent" ? "Enviada" : estado === "delivered" ? "Entregue" : "Lida");
  };

  const renderBubble = (msg, { animar = true, continuacao = false } = {}) => {
    const div = document.createElement("div");
    const isUser = msg.role === "user";
    div.className = `sp-msg ${isUser ? "sp-msg--user" : "sp-msg--bot"}${continuacao ? " sp-msg--cont" : ""}${animar ? " is-new" : ""}`;

    const paragraphs = escapeHtml(msg.content).split(/\n+/).filter(Boolean).map((p) => `<p>${p}</p>`).join("");

    const buttons = [];
    if (msg.pageLink && msg.pageLink.url) {
      buttons.push(
        `<a class="sp-msg__cta sp-msg__cta--page" href="${escapeHtml(resolvePageUrl(msg.pageLink.url))}">
           <span>${escapeHtml(msg.pageLink.label || "Ver página")}</span>
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16"/><path d="m14 6 6 6-6 6"/></svg>
         </a>`
      );
    }
    if (msg.action && msg.action.url) {
      buttons.push(
        `<a class="sp-msg__cta${msg.action.type === "quote" ? " sp-msg__cta--quote" : ""}" href="${escapeHtml(msg.action.url)}" target="_blank" rel="noopener">
           <span>${escapeHtml(msg.action.label || "Falar com atendente")}</span>
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>
         </a>`
      );
    }
    const actionsHtml = buttons.length ? `<div class="sp-msg__actions">${buttons.join("")}</div>` : "";

    div.innerHTML = `
      <div class="sp-msg__text">${paragraphs}</div>
      ${actionsHtml}
      <div class="sp-msg__meta">
        <span>${formatTime(msg.ts)}</span>
        ${isUser ? `<span class="sp-msg__tickwrap" data-state="${msg.estado || "read"}">${(msg.estado || "read") === "sent" ? TICK_1 : TICK_2}</span>` : ""}
      </div>
    `;
    body.appendChild(div);
    rolar();
    return div;
  };

  const renderChips = (lista) => {
    const itens = (Array.isArray(lista) && lista.length ? lista : []).slice(0, 4);
    chips.innerHTML = itens
      .map((txt, i) => `<button type="button" class="sp-chip" style="--i:${i}" data-prompt="${escapeHtml(txt)}">${escapeHtml(txt)}</button>`)
      .join("");
    chips.classList.toggle("is-empty", !itens.length);
  };

  const renderHistorico = () => {
    history.forEach((m, i) => {
      const prev = history[i - 1];
      renderBubble(m, { animar: false, continuacao: prev && prev.role === m.role });
    });
    const ultimoBot = [...history].reverse().find((m) => m.role === "assistant");
    renderChips(!history.length ? [] : ultimoBot && ultimoBot.sugestoes ? ultimoBot.sugestoes : SUG_INICIAIS);
  };

  /* ---------- Digitando ---------- */
  let typingNode = null;
  const setStatus = (txt) => {
    statusEl.textContent = txt;
    statusEl.classList.toggle("is-typing", txt !== "online");
  };
  const setTyping = (on) => {
    setStatus(on ? "digitando…" : "online");
    if (on && !typingNode) {
      typingNode = document.createElement("div");
      typingNode.className = "sp-msg sp-msg--bot sp-typing is-new";
      typingNode.setAttribute("aria-label", "Assistente digitando");
      typingNode.innerHTML = "<i></i><i></i><i></i>";
      body.appendChild(typingNode);
      rolar();
    } else if (!on && typingNode) {
      typingNode.remove();
      typingNode = null;
    }
  };

  /* Divide respostas longas em até 3 bolhas, sem quebrar frases */
  const dividir = (texto) => {
    const limpo = String(texto || "").trim();
    if (limpo.length <= 240) return [limpo];
    const paragrafos = limpo.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    let partes = paragrafos.length > 1 ? paragrafos : limpo.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g).map((s) => s.trim());
    const blocos = [];
    let atual = "";
    partes.forEach((p) => {
      if ((atual + " " + p).trim().length > 220 && atual) {
        blocos.push(atual.trim());
        atual = p;
      } else {
        atual = `${atual} ${p}`.trim();
      }
    });
    if (atual) blocos.push(atual.trim());
    while (blocos.length > 3) {
      const ult = blocos.pop();
      blocos[blocos.length - 1] += ` ${ult}`;
    }
    return blocos;
  };

  const tempoDigitando = (texto) => Math.min(2600, Math.max(900, 350 + String(texto).length * 16));

  /* Entrega uma resposta do bot com digitando realista */
  const entregarResposta = async (resp, inicio) => {
    const blocos = dividir(resp.reply);
    for (let i = 0; i < blocos.length; i++) {
      const ultimo = i === blocos.length - 1;
      setTyping(true);
      const alvo = tempoDigitando(blocos[i]);
      const decorrido = i === 0 && inicio ? Date.now() - inicio : 0;
      await espera(Math.max(i === 0 ? 300 : 450, alvo - decorrido));
      setTyping(false);
      const entry = {
        role: "assistant",
        content: blocos[i],
        ts: Date.now(),
        action: ultimo ? resp.action || null : null,
        pageLink: ultimo ? resp.pageLink || null : null,
        sugestoes: ultimo ? resp.sugestoes || null : null
      };
      history.push(entry);
      persist();
      renderBubble(entry, { continuacao: i > 0 });
      if (!ultimo) await espera(380);
    }
    renderChips(resp.sugestoes && resp.sugestoes.length ? resp.sugestoes : SUG_INICIAIS);
  };

  /* ---------- Abrir / fechar ---------- */
  let boasVindasEnviadas = history.length > 0;
  const enviarBoasVindas = async () => {
    if (boasVindasEnviadas) return;
    boasVindasEnviadas = true;
    busy = true;
    await espera(450);
    for (let i = 0; i < BOAS_VINDAS.length; i++) {
      setTyping(true);
      await espera(i === 0 ? 900 : 1300);
      setTyping(false);
      const entry = { role: "assistant", content: BOAS_VINDAS[i], ts: Date.now(), sugestoes: i === BOAS_VINDAS.length - 1 ? SUG_INICIAIS : null };
      history.push(entry);
      persist();
      renderBubble(entry, { continuacao: i > 0 });
      await espera(200);
    }
    renderChips(SUG_INICIAIS);
    busy = false;
    atualizarBotao();
  };

  const esconderPreview = () => {
    preview.classList.remove("is-visible");
    setTimeout(() => (preview.hidden = true), 300);
    try {
      sessionStorage.setItem(PREVIEW_KEY, "1");
    } catch (_) {}
  };

  const toggleChat = (force) => {
    const open = typeof force === "boolean" ? force : !panel.classList.contains("is-open");
    panel.classList.toggle("is-open", open);
    fab.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("sp-chat-aberto", open);
    panel.setAttribute("aria-hidden", String(!open));
    fab.setAttribute("aria-expanded", String(open));
    if (open) {
      fab.classList.add("is-read");
      esconderPreview();
      try {
        sessionStorage.setItem(READ_KEY, "1");
      } catch (_) {}
      if (window.matchMedia("(min-width: 640px)").matches) setTimeout(() => input.focus(), 260);
      rolar();
      enviarBoasVindas();
    }
  };

  fab.addEventListener("click", () => toggleChat());
  closeBtn.addEventListener("click", () => toggleChat(false));
  $("spChatPreviewOpen").addEventListener("click", () => toggleChat(true));
  $("spChatPreviewClose").addEventListener("click", esconderPreview);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) {
      toggleChat(false);
      fab.focus();
    }
  });

  /* Balão de prévia depois de alguns segundos na página */
  try {
    if (!lidoAntes && sessionStorage.getItem(PREVIEW_KEY) !== "1") {
      setTimeout(() => {
        if (panel.classList.contains("is-open")) return;
        preview.hidden = false;
        requestAnimationFrame(() => preview.classList.add("is-visible"));
        badge.classList.add("is-pop");
      }, 7000);
    }
  } catch (_) {}

  /* ---------- Envio ---------- */
  let busy = false;
  const atualizarBotao = () => {
    sendBtn.disabled = busy || !input.value.trim();
    input.disabled = false;
  };
  input.addEventListener("input", atualizarBotao);

  const pedirResposta = async (apiMessages) => {
    if (location.protocol === "file:") throw new Error("arquivo local");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 16000);
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, pagina: paginaAtual() }),
        signal: controller.signal
      });
      if (!resp.ok && resp.status !== 429) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      if (!data || !data.reply) throw new Error("sem resposta");
      return data;
    } finally {
      clearTimeout(timer);
    }
  };

  const respostaLocal = (apiMessages) => {
    if (MOTOR) return MOTOR.responder(apiMessages, { pagina: paginaAtual() });
    return {
      reply: `Para atendimento imediato, fale direto com nosso comercial no ${CFG.phoneDisplay || "(73) 3292-5022"}.`,
      action: { type: "human", label: `Falar com atendente · ${CFG.phoneDisplay || "(73) 3292-5022"}`, url: linkAtendente() }
    };
  };

  const sendMessage = async (text) => {
    const clean = String(text || "").trim();
    if (!clean || busy) return;
    busy = true;
    input.value = "";
    atualizarBotao();
    renderChips([]);

    const userEntry = { role: "user", content: clean.slice(0, 600), ts: Date.now(), estado: "sent" };
    history.push(userEntry);
    persist();
    const prev = history[history.length - 2];
    const el = renderBubble(userEntry, { continuacao: prev && prev.role === "user" });

    const apiMessages = history
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-14)
      .map((m) => ({ role: m.role, content: m.content }));

    const inicio = Date.now();
    const pedido = pedirResposta(apiMessages).catch(() => respostaLocal(apiMessages));

    await espera(320);
    setTicks(el, "delivered");
    userEntry.estado = "delivered";
    await espera(520);
    setTicks(el, "read");
    userEntry.estado = "read";
    persist();
    await espera(220);
    setTyping(true);

    let resp;
    try {
      resp = await pedido;
    } catch (_) {
      resp = respostaLocal(apiMessages);
    }

    await entregarResposta(resp, inicio + 1060);
    busy = false;
    atualizarBotao();
    if (window.matchMedia("(min-width: 640px)").matches) input.focus();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  chips.addEventListener("click", (e) => {
    const chip = e.target.closest(".sp-chip");
    if (!chip) return;
    sendMessage(chip.getAttribute("data-prompt"));
  });

  /* Abre o chat a partir de qualquer botão com data-open-chat (ex.: "Tirar dúvida") */
  document.addEventListener("click", (e) => {
    const gatilho = e.target.closest("[data-open-chat]");
    if (!gatilho) return;
    e.preventDefault();
    toggleChat(true);
    const pergunta = gatilho.getAttribute("data-open-chat");
    if (pergunta) setTimeout(() => sendMessage(pergunta), boasVindasEnviadas ? 300 : 3400);
  });

  renderHistorico();
  atualizarBotao();
})();
