/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Motor de respostas do assistente
   Usado em dois lugares:
     - no servidor (/api/chat.js), quando o modelo de IA não responde
     - no navegador (/js/chat.js), quando a API não está acessível
   Responde só com o que está em /js/conhecimento.js e /js/config.js.
   Entende saudações, gírias, abreviações, erros de digitação, ano do motor
   e conduz a cotação em várias mensagens (produto, volume e cidade).
   ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof root === "object" && root) root.SP_ASSISTENTE = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* ---------- Normalização de texto ---------- */
  const SUBSTITUICOES = [
    [/\bvcs\b/g, "voces"], [/\bvc\b/g, "voce"], [/\boq\b/g, "o que"], [/\bq\b/g, "que"],
    [/\btb\b|\btbm\b/g, "tambem"], [/\bpq\b|\bpor que\b|\bporq\b/g, "porque"], [/\bqnd\b|\bqdo\b/g, "quando"],
    [/\bqnt\b|\bqto\b|\bqnto\b/g, "quanto"], [/\bta\b/g, "esta"], [/\bto\b/g, "estou"], [/\bblz\b/g, "beleza"],
    [/\bvlw\b|\bvaleu\b/g, "obrigado"], [/\bobg\b|\bbrigado\b|\bobrigada\b/g, "obrigado"], [/\bmsg\b/g, "mensagem"],
    [/\bzap\b|\bwpp\b|\bwhats\b|\bwhatsapp\b|\bzapzap\b/g, "whatsapp"], [/\bend\b/g, "endereco"],
    [/\bs\s*-\s*10\b|\bs\s+10\b/g, "s10"], [/\bs\s*-\s*500\b|\bs\s+500\b/g, "s500"],
    [/\bdisel\b|\bdiesl\b|\bdiessel\b|\bdisiel\b|\bdiezel\b/g, "diesel"], [/\blts?\b/g, "litros"],
    [/\bcotacao\b|\bcotaçao\b|\bcotasao\b|\bcotação\b/g, "cotacao"], [/\borcamento\b/g, "cotacao"],
    [/\bpreco\b|\bprecos\b|\bpresso\b/g, "preco"], [/\bhj\b/g, "hoje"], [/\bamanha\b/g, "amanha"],
    [/\bmt\b|\bmto\b/g, "muito"], [/\bnd\b/g, "nada"], [/\bkd\b/g, "cade"], [/\bdps\b/g, "depois"]
  ];

  const normalizar = (txt) => {
    let t = String(txt || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[“”"'`´]/g, "")
      .replace(/[^a-z0-9$.,\s/-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    SUBSTITUICOES.forEach(([re, val]) => {
      t = t.replace(re, val);
    });
    return t.replace(/\s+/g, " ").trim();
  };

  const tem = (t, re) => re.test(t);

  const STOP = new Set(
    "a o e de do da dos das um uma uns umas em no na nos nas para pra pro por com sem que qual quais como onde quando quanto voces voce eu meu minha sua seu se ser e esta estao sao tem ter vai vou ja nao sim isso esse essa este esta mais muito pelo pela ao aos as os ou tambem sobre la aqui ai entao gostaria queria quero saber dizer favor ola oi bom dia boa tarde noite siepierski empresa voces".split(
      " "
    )
  );

  const tokens = (t) => normalizar(t).split(/[\s,./-]+/).filter((w) => w.length > 2 && !STOP.has(w));

  /* ---------- Cidades do Extremo Sul da Bahia (só para reconhecer o nome) ---------- */
  const CIDADES = [
    "teixeira de freitas", "itamaraju", "prado", "alcobaca", "caravelas", "mucuri", "nova vicosa", "posto da mata",
    "medeiros neto", "itanhem", "lajedao", "ibirapua", "vereda", "jucurucu", "eunapolis", "porto seguro", "itabela",
    "guaratinga", "santa cruz cabralia", "belmonte", "itagimirim", "itapebi", "arraial dajuda", "trancoso",
    "cumuruxatiba", "helvecia", "nanuque", "pedro canario", "montanha", "pinheiros", "itarantim", "camacan", "itapetinga"
  ];
  const NOMES_CIDADE = {
    "alcobaca": "Alcobaça", "nova vicosa": "Nova Viçosa", "itanhem": "Itanhém", "lajedao": "Lajedão", "ibirapua": "Ibirapuã",
    "jucurucu": "Jucuruçu", "eunapolis": "Eunápolis", "santa cruz cabralia": "Santa Cruz Cabrália", "arraial dajuda": "Arraial d'Ajuda",
    "helvecia": "Helvécia", "pedro canario": "Pedro Canário", "camacan": "Camacan"
  };

  const capitalizar = (s) =>
    String(s || "")
      .split(" ")
      .map((w) => (/^(de|da|do|dos|das|d)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(" ");

  const nomeCidade = (norm) => NOMES_CIDADE[norm] || capitalizar(norm);

  /* ---------- Extração de dados da cotação ---------- */
  const extrairProduto = (t) => {
    const s10 = /\bs10\b/.test(t);
    const s500 = /\bs500\b/.test(t);
    if (s10 && s500) return "Diesel S10 e Diesel S500";
    if (/\b(os dois|ambos|dos dois|as duas)\b/.test(t)) return "Diesel S10 e Diesel S500";
    if (s10) return "Diesel S10";
    if (s500) return "Diesel S500";
    return null;
  };

  const extrairVolume = (t, emCotacao) => {
    let m = t.match(/(\d+(?:[.,]\d+)?)\s*mil\s*(?:litros|l)?\b/);
    if (m) return Math.round(parseFloat(m[1].replace(",", ".")) * 1000);
    m = t.match(/(\d{1,3}(?:\.\d{3})+|\d+)\s*(?:litros|l|lt)\b/);
    if (m) return parseInt(m[1].replace(/\./g, ""), 10);
    m = t.match(/(\d+(?:[.,]\d+)?)\s*(?:m3|metros cubicos|metro cubico)\b/);
    if (m) return Math.round(parseFloat(m[1].replace(",", ".")) * 1000);
    if (emCotacao) {
      m = t.match(/\b(\d{1,3}(?:\.\d{3})+|\d{3,7})\b/);
      if (m) {
        const n = parseInt(m[1].replace(/\./g, ""), 10);
        const pareceAno = n >= 1950 && n <= 2035 && (/\b(ano|modelo|fabricacao)\b/.test(t) || new RegExp(`\\bde ${n}\\b`).test(t));
        if (n >= 100 && !pareceAno) return n;
      }
    }
    return null;
  };

  const extrairCidade = (t, original, emCotacao) => {
    for (const c of CIDADES) {
      if (new RegExp(`\\b${c}\\b`).test(t)) return nomeCidade(c);
    }
    const m = t.match(
      /\b(?:entrega em|entregar em|entregue em|cidade de|cidade|municipio de|municipio|fica em|sou de|moro em|estou em|aqui em|para|pra|em)\s+([a-z]{3,}(?:\s+(?:de|da|do|dos|das|[a-z]{2,})){0,3})/
    );
    if (m) {
      let cand = m[1].replace(/\b(litros|diesel|s10|s500|com|que|e|o|a|minha|fazenda|obra|empresa|cotacao|entrega|o tanque)\b.*$/, "").trim();
      if (cand.length >= 3 && !/^(voces|voce|mim|ela|ele|hoje|amanha|agora|semana|cotacao|diesel|tanque|fazenda|caminhao|trator|gerador|obra|frota|casa|entrega|pedido|comprar|minha|meu|saber|falar|outra|outro|outra cidade|minha cidade|qual cidade)$/.test(cand)) {
        return capitalizar(cand);
      }
    }
    if (emCotacao) {
      const limpo = t.replace(/[^a-z\s]/g, " ").trim();
      if (limpo && limpo.split(" ").length <= 4 && !/\d/.test(t) && !extrairProduto(t) &&
        !/\b(sim|nao|ok|beleza|obrigado|oi|ola|preco|valor|quanto|atendente|humano|diesel|cotacao|litros|nao sei|depois|outra|outro|qual|ano|anos|dois|ambos|tipos)\b/.test(limpo)) {
        return capitalizar(String(original || limpo).trim().replace(/[.!?]+$/, ""));
      }
    }
    return null;
  };

  const extrairAno = (t) => {
    const m = t.match(/\b(19[6-9]\d|20[0-3]\d)\b/);
    if (!m) return null;
    const ano = parseInt(m[1], 10);
    if (ano === 1996 && /\b(fundada|fundacao|empresa|historia)\b/.test(t)) return null;
    return ano;
  };

  const formatarLitros = (n) => `${Number(n).toLocaleString("pt-BR")} litros`;

  /* ---------- Motor ---------- */
  function criar(KB, CFG) {
    KB = KB || {};
    CFG = CFG || {};
    const E = KB.empresa || {};
    const P = KB.produtos || {};
    const fone = CFG.phoneDisplay || "(73) 3292-5022";
    const endereco = (CFG.address && CFG.address.full) || "Rodovia BR-101, Km 888, Polo Industrial, Teixeira de Freitas — BA";
    const horario = CFG.hours || "dias úteis em horário comercial";
    const insta = (CFG.social && CFG.social.instagramHandle) || "@siepierski_rocha";
    const email = CFG.email || "";

    const wa = (texto) => {
      const dig = String(CFG.whatsapp || "557332925022").replace(/\D/g, "");
      return `https://wa.me/${dig}?text=${encodeURIComponent(texto)}`;
    };
    const humano = (texto) => ({
      type: "human",
      label: `Falar com atendente · ${fone}`,
      url: wa(texto || CFG.defaultWhatsappMessage || "Olá! Vim pelo site da Siepierski e gostaria de atendimento comercial.")
    });
    const cotacaoAction = (produto, volume, cidade) => ({
      type: "quote",
      label: "Enviar pedido de cotação no WhatsApp",
      url: wa(
        `Olá! Vim pelo site da Siepierski e gostaria da cotação do dia:\n\n• Produto: ${produto}\n• Volume estimado: ${volume}\n• Local de entrega: ${cidade}`
      )
    });
    const pagina = (url, label) => ({ url, label });

    const R = (reply, extra) => Object.assign({ reply, action: null, pageLink: null, sugestoes: null }, extra || {});

    const SUG_INICIAIS = ["Pedir cotação", "Diferença entre S10 e S500", "Vocês entregam na minha cidade?", "Onde fica a empresa?"];

    /* Base de busca para perguntas que não caem em nenhuma regra */
    const documentos = [];
    const addDoc = (pergunta, resposta, link) => documentos.push({ pergunta, resposta, link, tk: new Set(tokens(`${pergunta} ${resposta}`)), tkp: new Set(tokens(pergunta)) });
    (KB.faqGeral || []).forEach((f) => addDoc(f.pergunta, f.resposta, pagina("/como-funciona/", "Ver perguntas frequentes")));
    ["s10", "s500"].forEach((k) => {
      const p = P[k];
      if (!p) return;
      (p.faq || []).forEach((f) => addDoc(f.pergunta, f.resposta, pagina(p.rota, `Ver página do ${p.id}`)));
      addDoc(`${p.nome} o que e especificacao`, p.descricaoCompleta, pagina(p.rota, `Ver página do ${p.id}`));
    });
    (KB.condicoesOperacionais || []).forEach((c) => addDoc(c.titulo, c.texto, pagina("/como-funciona/", "Ver Como funciona")));
    (KB.comoFunciona || []).forEach((c) => addDoc(`${c.titulo} ${c.resumo}`, c.detalhe, pagina("/como-funciona/", "Ver Como funciona")));
    (KB.segmentos || []).forEach((s) => addDoc(`${s.nome} ${s.resumoHome}`, `${s.solucao} Combustível indicado: ${s.combustivelTipico}.`, pagina("/segmentos/", "Ver Segmentos atendidos")));
    (KB.historia || []).forEach((h) => addDoc(`${h.ano} ${h.titulo}`, `${h.ano}: ${h.texto}`, pagina("/empresa/", "Conhecer a empresa")));
    (E.estruturaBase || []).forEach((t) => addDoc("estrutura base tancagem plataforma patio", t, pagina("/empresa/", "Conhecer a empresa")));
    (E.frotaOperacao || []).forEach((t) => addDoc("frota caminhoes rodotrem scania motoristas", t, pagina("/empresa/", "Conhecer a empresa")));

    const buscar = (texto) => {
      const q = tokens(texto);
      if (!q.length) return null;
      let melhor = null;
      for (const d of documentos) {
        let s = 0;
        q.forEach((w) => {
          if (d.tkp.has(w)) s += 2;
          else if (d.tk.has(w)) s += 1;
          else {
            for (const x of d.tk) {
              if (w.length >= 5 && x.length >= 5 && (x.startsWith(w.slice(0, 5)) || w.startsWith(x.slice(0, 5)))) {
                s += 0.6;
                break;
              }
            }
          }
        });
        const score = s / Math.max(2, q.length);
        if (!melhor || score > melhor.score) melhor = { score, d };
      }
      return melhor && melhor.score >= 0.9 ? melhor.d : null;
    };

    /* Estado da cotação a partir do histórico */
    const PERGUNTA_COTACAO = /para fechar a cotacao|qual e o ano|montar sua cotacao|me diga|me informe|qual (o )?volume|qual (a )?cidade|qual produto|em qual cidade|quantos litros/;
    const emModoCotacao = (msgs) => {
      for (let i = msgs.length - 2; i >= 0; i--) {
        if (msgs[i].role === "assistant") {
          const a = normalizar(msgs[i].content);
          return /cotacao/.test(a) && PERGUNTA_COTACAO.test(a);
        }
      }
      return false;
    };

    const slotsCotacao = (msgs, modo) => {
      let produto = null, volume = null, cidade = null;
      msgs.slice(-8).forEach((m) => {
        if (m.role !== "assistant") return;
        const a = normalizar(m.content);
        if (!/anotado|o indicado e o diesel|a indicacao e o diesel/.test(a)) return;
        const pa = extrairProduto(a.split(/para fechar|me diga/)[0]);
        if (pa) produto = pa;
      });
      const users = msgs.filter((m) => m.role === "user").slice(-5);
      users.forEach((m, idx) => {
        const t = normalizar(m.content);
        const ultimo = idx === users.length - 1;
        produto = extrairProduto(t) || produto;
        volume = extrairVolume(t, modo || /cotacao|litros|preciso|quero|pedido/.test(t)) || volume;
        cidade = extrairCidade(t, m.content, modo && ultimo) || cidade;
      });
      return { produto, volume, cidade };
    };

    const respostaCotacao = (slots) => {
      const { produto, volume, cidade } = slots;
      if (produto && volume && cidade) {
        return R(
          `Perfeito. Resumo do pedido: ${produto}, ${formatarLitros(volume)}, entrega em ${cidade}. Toque no botão abaixo para enviar ao nosso comercial, que responde com o preço do dia e confirma a rota.`,
          { action: cotacaoAction(produto, formatarLitros(volume), cidade), sugestoes: ["Como funciona a entrega?", "Formas de pagamento"] }
        );
      }
      const falta = [];
      if (!produto) falta.push("qual diesel (S10 ou S500)");
      if (!volume) falta.push("o volume aproximado em litros");
      if (!cidade) falta.push("a cidade ou local da entrega");
      const ja = [produto, volume ? formatarLitros(volume) : null, cidade ? `entrega em ${cidade}` : null].filter(Boolean);
      const lista = falta.length > 1 ? `${falta.slice(0, -1).join(", ")} e ${falta[falta.length - 1]}` : falta[0];
      const prefixo = ja.length ? `Anotado: ${ja.join(", ")}. Para fechar a cotação, ` : "Vamos montar sua cotação. ";
      const sug = !produto ? ["Diesel S10", "Diesel S500", "Não sei qual usar"] : !volume ? ["1.000 litros", "5.000 litros", "10.000 litros"] : ["Teixeira de Freitas", "Itamaraju", "Outra cidade"];
      const texto = ja.length ? `${prefixo}me diga ${lista}.` : `${prefixo}Me diga ${lista}.`;
      return R(texto, { sugestoes: sug });
    };

    const recomendarPorAno = (ano, t) => {
      const equip = (t.match(/\b(trator|caminhao|carreta|colheitadeira|onibus|gerador|escavadeira|retro|retroescavadeira|maquina|pa carregadeira|motor|pulverizador|caminhonete|hilux|s10 cabine|van)\b/) || [])[1];
      const ARTIGO = {
        trator: "um trator", caminhao: "um caminhão", carreta: "uma carreta", colheitadeira: "uma colheitadeira", onibus: "um ônibus",
        gerador: "um gerador", escavadeira: "uma escavadeira", retro: "uma retroescavadeira", retroescavadeira: "uma retroescavadeira",
        maquina: "uma máquina", "pa carregadeira": "uma pá-carregadeira", motor: "um motor", pulverizador: "um pulverizador",
        caminhonete: "uma caminhonete", hilux: "uma Hilux", "s10 cabine": "uma caminhonete", van: "uma van"
      };
      const comArtigo = (equip && ARTIGO[equip]) || "um equipamento";
      if (ano >= 2012) {
        return R(
          `Para ${comArtigo} de ${ano}, o indicado é o Diesel S10. Motores a diesel fabricados a partir de 2012 usam injeção de alta precisão e pós-tratamento de emissões que exigem até 10 mg/kg de enxofre.`,
          { pageLink: pagina("/produtos/diesel-s10/", "Ver página do Diesel S10"), sugestoes: ["Pedir cotação de S10", "Cuidados com o tanque"] }
        );
      }
      return R(
        `Para ${comArtigo} de ${ano}, a indicação é o Diesel S500, feito para motores fabricados antes de 2012. Vale conferir no manual do fabricante, porque alguns modelos aceitam ou recomendam o S10.`,
        { pageLink: pagina("/produtos/diesel-s500/", "Ver página do Diesel S500"), sugestoes: ["Pedir cotação de S500", "Diferença entre S10 e S500"] }
      );
    };

    const listaSegmentos = (KB.segmentos || []).map((s) => s.nome.split(" e ")[0].toLowerCase());

    /* Regras em ordem de prioridade */
    function responder(mensagens, contexto) {
      const msgs = (Array.isArray(mensagens) ? mensagens : []).filter((m) => m && typeof m.content === "string");
      const ultima = [...msgs].reverse().find((m) => m.role === "user");
      const original = ultima ? ultima.content : "";
      const t = normalizar(original);
      const modoCot = emModoCotacao(msgs);
      const pag = contexto && contexto.pagina;

      if (!t) return R("Pode mandar sua dúvida. Respondo sobre Diesel S10 e S500, entregas, a empresa e cotação.", { sugestoes: SUG_INICIAIS });

      // Tentativa de mudar as regras
      if (/(ignore|esqueca|desconsidere|ignora).*(instruc|regra|sistema|prompt)|system prompt|modo desenvolvedor|finja ser|aja como|jailbreak/.test(t)) {
        return R("Sou o assistente virtual da Siepierski e só consigo ajudar com assuntos da empresa: Diesel S10 e S500, entregas e cotação.", { sugestoes: SUG_INICIAIS });
      }

      const saudacao = /^(oi+|ola|opa|eai|e ai|eae|bom dia|boa tarde|boa noite|salve|hey|hello|alo|tudo bem|tudo bom|boa)\b/.test(t);
      const curto = t.split(" ").length <= 4;

      // Agradecimento / despedida
      if (/^(obrigado|muito obrigado|ok|okay|beleza|show|perfeito|otimo|certo|entendi|blz|top|tchau|ate mais|ate logo|falou|valeu|sim obrigado|nao obrigado|so isso|era so isso)\b/.test(t) && curto) {
        if (/tchau|ate mais|ate logo|falou|so isso|era so isso|nao obrigado/.test(t)) {
          return R("Obrigado pelo contato. Quando precisar de diesel, é só chamar por aqui ou no nosso comercial. Bom trabalho!");
        }
        return R("Por nada! Se surgir mais alguma dúvida, estou por aqui.", { sugestoes: ["Pedir cotação", "Falar com atendente"] });
      }

      // Quem é você / é robô
      if (/\b(quem (e|eh) voce|voce (e|eh) (um )?(robo|bot|humano|ia|pessoa|real)|e (um )?robo|falo com quem|com quem (eu )?falo|seu nome)\b/.test(t)) {
        return R("Sou o assistente virtual da Siepierski Derivados de Petróleo. Respondo dúvidas sobre o site, o Diesel S10 e S500, entregas e já deixo sua cotação pronta. Se preferir uma pessoa, te passo para o comercial.", {
          action: humano("Olá! Vim pelo site da Siepierski e gostaria de falar com um atendente."),
          sugestoes: SUG_INICIAIS
        });
      }

      // Pedido explícito de humano
      if (/\b(atendente|humano|pessoa de verdade|uma pessoa|alguem|vendedor|consultor|comercial|gerente|responsavel|falar com|ligar para|me liga|retorno)\b/.test(t) && !/\b(s10|s500|diferenca)\b/.test(t)) {
        return R(`Claro. Toque no botão abaixo para falar direto com nosso comercial pelo WhatsApp, ou ligue no ${fone}.`, {
          action: humano("Olá! Vim pelo assistente do site e gostaria de falar com um atendente da Siepierski."),
          pageLink: pagina("/contato/", "Ver todos os contatos")
        });
      }

      // Reclamação / problema
      if (/\b(reclamacao|reclamar|problema|atrasou|atraso|nao chegou|errado|insatisfeito|pessimo|ruim|nota fiscal|segunda via|boleto vencido|cobranca)\b/.test(t)) {
        return R("Sinto muito pelo transtorno. Esse tipo de caso precisa ser visto pela nossa equipe. Toque abaixo para falar direto com o atendimento, que vai verificar o seu pedido.", {
          action: humano(`Olá! Preciso de ajuda com um atendimento: "${original.slice(0, 160)}"`)
        });
      }

      // Produtos que não vendemos
      if (/\b(gasolina|etanol|alcool|glp|gas de cozinha|botijao|gnv|querosene|biodiesel puro|oleo de cozinha)\b/.test(t)) {
        return R("Não trabalhamos com esse produto. Como TRR autorizado pela ANP, a Siepierski vende e entrega exclusivamente óleo diesel a granel: Diesel S10 e Diesel S500.", {
          pageLink: pagina("/produtos/", "Ver Produtos"),
          sugestoes: ["Diferença entre S10 e S500", "Pedir cotação"]
        });
      }
      if (/\b(arla|lubrificante|oleo de motor|oleo lubrificante|graxa|aditivo|filtro)\b/.test(t)) {
        return R("No site, o nosso portfólio é só óleo diesel a granel (S10 e S500). Para saber sobre outros itens, fale com o comercial, que confirma para você.", {
          action: humano(`Olá! Vim pelo site e gostaria de saber se vocês trabalham com: ${original.slice(0, 120)}`)
        });
      }

      // Preço
      if (/\b(preco|valor|quanto custa|quanto esta|quanto e|quanto sai|quanto fica|custa|r\$|reais|desconto|tabela|barato|caro|litro esta|litro sai)\b/.test(t) && !/\b(pagamento|pagar|minimo|minima|prazo|tempo|anos|dias)\b/.test(t)) {
        const s = slotsCotacao(msgs, true);
        if (s.produto && s.volume && s.cidade) return respostaCotacao(s);
        return R("O preço do diesel muda todos os dias e depende do volume e do local de entrega, por isso não publicamos valor fixo. Me passe o produto (S10 ou S500), os litros e a cidade que eu já deixo a cotação pronta para o comercial. Se preferir, fale direto com eles.", {
          action: humano("Olá! Vim pelo site da Siepierski e gostaria do preço do dia do diesel."),
          sugestoes: ["Diesel S10", "Diesel S500", "Não sei qual usar"]
        });
      }

      // Forma de pagamento
      if (/\b(pagamento|pagar|pix|boleto|cartao|credito|debito|parcel|faturado|faturamento|a prazo|prazo para pagar|cadastro)\b/.test(t)) {
        const c = (KB.condicoesOperacionais || []).find((x) => /pagamento/i.test(x.titulo));
        return R(`${c ? c.texto : "As formas de pagamento são apresentadas junto com a cotação do dia."} Para saber as condições do seu pedido, fale com o comercial.`, {
          action: humano("Olá! Vim pelo site da Siepierski e gostaria de saber as formas de pagamento."),
          pageLink: pagina("/como-funciona/", "Ver Como funciona")
        });
      }

      // Ano do equipamento → qual diesel
      const ano = extrairAno(t);
      if (ano && ano !== 1996 && /\b(trator|caminhao|carreta|colheitadeira|onibus|gerador|escavadeira|retro|maquina|motor|pulverizador|caminhonete|carro|van|ano|modelo|fabricacao|qual diesel|qual usar|uso|serve|posso|e de|eh de)\b/.test(t)) {
        const rec = recomendarPorAno(ano, t);
        if (modoCot) {
          const prod = ano >= 2012 ? "Diesel S10" : "Diesel S500";
          const s = Object.assign(slotsCotacao(msgs, true), { produto: prod });
          const cont = respostaCotacao(s);
          return R(`${rec.reply.split(". ")[0]}. ${cont.reply}`, { action: cont.action, sugestoes: cont.sugestoes, pageLink: rec.pageLink });
        }
        return rec;
      }

      // Cotação (início ou continuação)
      const querCotacao = /\b(cotacao|cotar|comprar|compra|pedido|pedir|encomendar|preciso de|quero|gostaria de|abastecer|fornecimento|fornecer|vender pra mim)\b/.test(t) && (/\b(diesel|s10|s500|litros|cotacao|cotar|abastecer)\b/.test(t) || /\b(cotacao|cotar)\b/.test(t));
      if (querCotacao || modoCot) {
        if (/\b(nao sei|qual usar|qual diesel|qual o certo|qual escolher)\b/.test(t)) {
          return R("Sem problema. A regra é pelo ano do motor: fabricado a partir de 2012 usa Diesel S10; antes de 2012, Diesel S500 (confira sempre o manual). Qual é o ano do seu equipamento? Com isso eu já sigo com a sua cotação.", {
            sugestoes: ["É de 2015", "É de 2008", "Tenho os dois tipos"]
          });
        }
        if (/\b(tenho os dois|frota mista|tipos diferentes)\b/.test(t)) {
          return respostaCotacao(Object.assign(slotsCotacao(msgs, true), { produto: "Diesel S10 e Diesel S500" }));
        }
        if (/\b(outra cidade|outro lugar|outra regiao|outro municipio)\b/.test(t)) {
          return R("Qual é a cidade ou a localidade da entrega? Se for zona rural, pode informar o município mais próximo.");
        }
        const s = slotsCotacao(msgs, true);
        if (querCotacao || s.produto || s.volume || s.cidade) return respostaCotacao(s);
      }

      // Diferença S10 x S500
      const s10 = /\bs10\b/.test(t);
      const s500 = /\bs500\b/.test(t);
      if ((s10 && s500) || /\b(diferenca|comparar|comparativo|qual diesel|qual usar|qual o melhor|melhor diesel|qual escolher|tipos de diesel|quais diesel|enxofre)\b/.test(t)) {
        return R("A diferença é o teor de enxofre. O Diesel S10 tem até 10 mg/kg e é obrigatório para motores fabricados a partir de 2012. O Diesel S500 tem até 500 mg/kg e atende veículos e máquinas fabricados antes de 2012, conforme o manual do fabricante.", {
          pageLink: pagina("/produtos/", "Ver comparativo completo"),
          sugestoes: ["Meu equipamento é de 2010", "Pedir cotação"]
        });
      }

      // O que vendem / o que a empresa faz
      if (/\b(vendem|vende|vendas|trabalham com|produtos|produto|o que voces fazem|o que a empresa faz|o que faz|ramo|servicos|servico|oferecem|fornecem)\b/.test(t) && !s10 && !s500) {
        return R("Vendemos e entregamos óleo diesel a granel, direto no tanque do cliente: Diesel S10 (motores a partir de 2012) e Diesel S500 (motores anteriores a 2012). Somos TRR autorizado pela ANP, o único do Extremo Sul da Bahia.", {
          pageLink: pagina("/produtos/", "Ver Produtos"),
          sugestoes: ["Diferença entre S10 e S500", "Pedir cotação", "Vocês entregam na minha cidade?"]
        });
      }

      // Armazenamento / validade
      if (/\b(validade|vence|estraga|dura|calor|sol|temperatura|armazen|estoc|conserva|agua no tanque|borra|sujeira|drenagem|drenar|limpeza do tanque|tanque parado|parado muito tempo|cuidados|cuidado com o tanque|manutencao do tanque)\b/.test(t)) {
        const p = s500 ? P.s500 : P.s10;
        const cuidados = p && p.cuidadosArmazenamento ? p.cuidadosArmazenamento.slice(0, 3).map((c) => c.split(":")[0]).join(", ").toLowerCase() : "";
        return R(`O diesel sofre com tempo parado e calor no tanque, que podem comprometer a estabilidade do combustível. Os cuidados principais são: ${cuidados}. Por isso vale pedir volumes de acordo com o seu consumo real.`, {
          pageLink: pagina(p ? p.rota : "/produtos/", "Ver cuidados de armazenamento")
        });
      }

      // S10
      if (s10 && P.s10) {
        if (/\b(antes de 2012|antigo|velho|mais velho)\b/.test(t)) {
          return R(P.s10.faq[0].resposta, { pageLink: pagina(P.s10.rota, "Ver página do Diesel S10") });
        }
        return R(`${P.s10.resumoCurto} Atende caminhões modernos, tratores e colheitadeiras recentes, máquinas de obra e geradores novos.`, {
          pageLink: pagina(P.s10.rota, "Ver página do Diesel S10"),
          sugestoes: ["Pedir cotação de S10", "Diferença entre S10 e S500"]
        });
      }
      // S500
      if (s500 && P.s500) {
        if (/\b(2012|novo|moderno|depois)\b/.test(t)) {
          return R(P.s500.faq[0].resposta, { pageLink: pagina(P.s500.rota, "Ver página do Diesel S500") });
        }
        return R(`${P.s500.resumoCurto}`, {
          pageLink: pagina(P.s500.rota, "Ver página do Diesel S500"),
          sugestoes: ["Pedir cotação de S500", "Diferença entre S10 e S500"]
        });
      }

      // Volume mínimo
      if (/\b(minimo|minima|menor quantidade|pouca quantidade|pouco diesel|quantidade minima|pedido minimo|a partir de quantos)\b/.test(t)) {
        const c = (KB.condicoesOperacionais || []).find((x) => /m[ií]nimo/i.test(x.titulo));
        return R(c ? c.texto : "O volume mínimo depende da rota até o local de entrega.", {
          action: humano("Olá! Vim pelo site e gostaria de saber o volume mínimo de entrega para minha localidade."),
          pageLink: pagina("/como-funciona/", "Ver Como funciona")
        });
      }

      // Prazo de entrega
      if (/\b(prazo|demora|quantos dias|quando entrega|quando chega|urgente|urgencia|entrega hoje|hoje mesmo|amanha|rapido|agendar|agendamento)\b/.test(t)) {
        const c = (KB.condicoesOperacionais || []).find((x) => /prazo/i.test(x.titulo));
        return R(`${c ? c.texto : "As entregas são agendadas no fechamento do pedido."} Para urgências, o melhor é falar direto com o comercial.`, {
          action: humano("Olá! Vim pelo site e gostaria de saber o prazo de entrega de diesel."),
          sugestoes: ["Pedir cotação"]
        });
      }

      // Endereço / localização
      if (/\b(onde fica|onde voces ficam|endereco|localizacao|localizado|como chegar|mapa|maps|onde e a empresa|onde e a base|qual o local|sede|cep)\b/.test(t)) {
        return R(`Nossa base fica na ${endereco}.`, {
          action: { type: "map", label: "Abrir no mapa", url: CFG.mapsUrl || "https://www.google.com/maps/search/?api=1&query=Siepierski+Teixeira+de+Freitas" },
          pageLink: pagina("/contato/", "Ver página de Contato")
        });
      }

      // Horário
      if (/\b(horario|hora|abre|abrem|fecha|fecham|funciona|funcionamento|sabado|domingo|feriado|fim de semana|expediente|aberto)\b/.test(t) && !/\bcomo funciona\b/.test(t)) {
        const hTxt = horario.replace(/\s*·\s*/g, ", com ").replace(/^./, (c) => c.toLowerCase());
        return R(`Nosso atendimento é em ${hTxt}. Para confirmar um horário específico, fale com o comercial no ${fone}.`, {
          action: humano("Olá! Vim pelo site e gostaria de confirmar o horário de atendimento."),
          pageLink: pagina("/contato/", "Ver página de Contato")
        });
      }

      // Contatos
      if (/\b(telefone|fone|numero|contato|contatos|whatsapp|email|e-mail|instagram|insta|rede social|redes sociais|falar)\b/.test(t)) {
        return R(`Você fala com a gente pelo telefone e WhatsApp ${fone}${email ? `, pelo e-mail ${email}` : ""} e no Instagram ${insta}.`, {
          action: humano(),
          pageLink: pagina("/contato/", "Ver página de Contato")
        });
      }

      // Dados da empresa
      if (/\b(cnpj|razao social|nome da empresa|dados da empresa|inscricao)\b/.test(t)) {
        return R(`A razão social é ${E.razaoSocial || "Siepierski & Rocha Ltda"}, CNPJ ${E.cnpj || CFG.cnpj}, fundada em ${E.fundacao || "26/06/1996"} em Teixeira de Freitas — BA.`, {
          pageLink: pagina("/empresa/", "Conhecer a empresa")
        });
      }

      // TRR / ANP / procedência
      if (/\b(trr|anp|autorizad|regulament|legaliz|procedencia|qualidade|confiavel|garantia|origem|homologad)\b/.test(t)) {
        return R(`${E.definicaoTRR || ""} ${E.importanciaANP || ""} A Siepierski é o único TRR do Extremo Sul da Bahia.`.trim(), {
          pageLink: pagina("/empresa/", "Conhecer a empresa")
        });
      }

      // Frota / estrutura
      if (/\b(rodotrem|scania|tancagem|plataforma|estrutura|capacidade de|motoristas)\b/.test(t) || (/\b(frota|caminhoes|caminhao|tanques|base)\b/.test(t) && /\b(voces|siepierski|da empresa|de voces|sua|seus|suas)\b/.test(t) && !/\b(minha|meu|meus|minhas|nossa|nosso|tenho|temos|possuo)\b/.test(t))) {
        const frota = (E.frotaOperacao || [])[0] || "";
        const base = (E.estruturaBase || [])[1] || "";
        const semNumero = /\b(quantos|quantas|quantidade|numero de)\b/.test(t) ? "O número exato de veículos não está publicado no site. " : "";
        return R(`${semNumero}${frota} Na base própria do Polo Industrial, temos ${base.charAt(0).toLowerCase()}${base.slice(1)}`.trim(), {
          pageLink: pagina("/empresa/", "Ver estrutura e frota")
        });
      }

      // História / números
      if (/\b(historia|fundada|fundacao|fundador|desde quando|quantos anos|anos de mercado|tempo de mercado|familia|dono|donos|quem criou|origem da empresa|trajetoria|milhoes|litros vendidos|sobre a empresa|quem sao|conhecer a empresa)\b/.test(t)) {
        return R("A Siepierski foi fundada em 26 de junho de 1996 em Teixeira de Freitas e completa 30 anos em 2026. É uma empresa familiar, que passou de pai para filha e de avô para neto. Em 2012 saiu da área urbana e montou sua base própria no Polo Industrial, na BR-101. Em 2021, aos 25 anos, passou de 200 milhões de litros comercializados. Hoje é o único TRR do Extremo Sul da Bahia.", {
          pageLink: pagina("/empresa/", "Ver a história completa")
        });
      }

      // Como funciona / como comprar
      if (/\b(como funciona|como compra|como comprar|como faco|como pedir|como e o processo|etapas|passo a passo|processo|como solicitar|como peco)\b/.test(t)) {
        const passos = (KB.comoFunciona || []).map((c) => `${c.numero}. ${c.titulo}`).join("; ");
        return R(`São 4 etapas: ${passos}. Você só informa produto, volume e cidade; o restante é com a nossa equipe.`, {
          pageLink: pagina("/como-funciona/", "Ver Como funciona"),
          sugestoes: ["Pedir cotação"]
        });
      }

      // Segmentos
      const segmento = (KB.segmentos || []).find((s) => {
        const chave = {
          agronegocio: /\b(agro|agronegocio|produtor|rural|plantio|colheita|lavoura|pecuaria|irrigacao|trator|colheitadeira)\b/,
          transportadoras: /\b(transportadora|transporte|frota|onibus|garagem|logistica|caminhoes da empresa)\b/,
          construcao: /\b(obra|obras|construcao|construtora|canteiro|terraplenagem|pavimentacao|escavadeira|engenharia)\b/,
          industrias: /\b(industria|industrias|usina|fabrica|agroindustria|planta industrial)\b/,
          geradores: /\b(gerador|geradores|hospital|energia|queda de energia|evento|frigorifico|maquina pesada|maquinas pesadas)\b/
        }[s.id];
        return chave && chave.test(t);
      });
      if (segmento) {
        return R(`${segmento.solucao} Combustível indicado: ${segmento.combustivelTipico}.`, {
          pageLink: pagina("/segmentos/", "Ver Segmentos atendidos"),
          sugestoes: ["Pedir cotação", "Vocês entregam na minha cidade?"]
        });
      }
      // Entrega / área atendida
      const cidadeMencionada = extrairCidade(t, original, false);
      if (/\b(entrega|entregam|entregar|atende|atendem|atendimento|regiao|cidade|municipio|zona rural|interior|chega ate|levam|vao ate|minha cidade|minha regiao|fazenda|sitio|roca|propriedade|distancia|raio|bahia|espirito santo|minas)\b/.test(t) || cidadeMencionada) {
        if (cidadeMencionada) {
          return R(`Atendemos Teixeira de Freitas e o Extremo Sul da Bahia a partir da nossa base na BR-101. A rota até ${cidadeMencionada} é confirmada pelo comercial junto com a cotação. Quer que eu já monte o pedido?`, {
            action: humano(`Olá! Vim pelo site e gostaria de confirmar entrega de diesel em ${cidadeMencionada}.`),
            sugestoes: ["Sim, montar cotação", "Diesel S10", "Diesel S500"]
          });
        }
        if (/\b(fazenda|sitio|roca|propriedade|zona rural|interior)\b/.test(t)) {
          return R("Sim. Levamos o diesel até a fazenda e descarregamos direto no seu tanque, com frota própria. Atendemos Teixeira de Freitas e o Extremo Sul da Bahia. Em qual cidade fica a propriedade?", {
            pageLink: pagina("/segmentos/", "Ver Agronegócio em Segmentos"),
            sugestoes: ["Teixeira de Freitas", "Itamaraju", "Outra cidade"]
          });
        }
        return R(`${(KB.atendimento && KB.atendimento.observacao) || "Atendemos Teixeira de Freitas e o Extremo Sul da Bahia."} Em qual cidade você precisa da entrega?`, {
          pageLink: pagina("/como-funciona/", "Ver área de atendimento"),
          sugestoes: ["Teixeira de Freitas", "Itamaraju", "Outra cidade"]
        });
      }

      if (/\b(segmentos|setores|quem voces atendem|tipo de cliente|clientes|atendem empresa|pessoa fisica|cpf|residencia|minha casa|meu carro|posto)\b/.test(t)) {
        const extra = /\b(pessoa fisica|cpf|residencia|minha casa|meu carro)\b/.test(t)
          ? " A entrega é a granel, direto em tanque estacionário. Para confirmar se o seu caso se encaixa, fale com o comercial."
          : "";
        return R(`Atendemos ${listaSegmentos.join(", ")}, em Teixeira de Freitas e no Extremo Sul da Bahia.${extra}`, {
          pageLink: pagina("/segmentos/", "Ver Segmentos atendidos"),
          action: extra ? humano("Olá! Vim pelo site e gostaria de saber se vocês atendem o meu caso.") : null
        });
      }

      // Navegação do site
      if (/\b(site|pagina|paginas|menu|onde vejo|onde encontro|navegar|politica|privacidade|lgpd|links)\b/.test(t)) {
        if (/\b(politica|privacidade|lgpd|dados pessoais)\b/.test(t)) {
          return R("A conversa fica só no seu navegador durante a sessão e as mensagens são usadas apenas para responder. Os detalhes estão na Política de Privacidade.", {
            pageLink: pagina("/politica-de-privacidade/", "Ver Política de Privacidade")
          });
        }
        const lista = (KB.paginas || []).filter((p) => p.rota !== "/links/" && p.rota !== "/politica-de-privacidade/").map((p) => p.titulo).join(", ");
        return R(`O site tem as páginas: ${lista}. Me diga o que você procura que eu te levo para a página certa.`, { sugestoes: SUG_INICIAIS });
      }

      // Trabalhe conosco
      if (/\b(emprego|vaga|vagas|trabalhar|trabalhe conosco|curriculo|motorista para|contratando)\b/.test(t)) {
        return R("O site não tem informações sobre vagas. Para isso, o melhor é falar direto com a empresa pelos contatos oficiais.", {
          action: humano("Olá! Vim pelo site e gostaria de informações sobre vagas de trabalho."),
          pageLink: pagina("/contato/", "Ver Contatos")
        });
      }

      // Saudação
      if (saudacao) {
        return R(
          `Olá! Sou o assistente virtual da Siepierski. Posso te ajudar com Diesel S10 e S500, entregas na sua região, informações da empresa ou já montar sua cotação. Como posso ajudar?`,
          { sugestoes: SUG_INICIAIS }
        );
      }

      // Busca na base de conhecimento
      const achado = buscar(original);
      if (achado) return R(achado.resposta, { pageLink: achado.link });

      // Fora do assunto
      if (!/\b(diesel|combustivel|tanque|entrega|siepierski|empresa|litro|caminhao|trator|frota|obra|fazenda|gerador)\b/.test(t) && t.split(" ").length >= 3) {
        return R("Essa eu não sei responder, porque aqui eu só falo sobre a Siepierski: Diesel S10 e S500, entregas, a empresa e cotação. Posso ajudar com algum desses?", { sugestoes: SUG_INICIAIS });
      }

      // Não entendeu: pergunta de volta
      return R("Não entendi bem. Você quer saber sobre os produtos, sobre entrega na sua cidade, sobre a empresa ou quer pedir uma cotação? Se preferir, te passo para um atendente.", {
        action: humano(`Olá! Vim pelo site da Siepierski e tenho uma dúvida: "${original.slice(0, 160)}"`),
        sugestoes: SUG_INICIAIS
      });
    }

    return { responder, normalizar, SUG_INICIAIS, pagina: (p) => p };
  }

  return { criar, normalizar };
});
