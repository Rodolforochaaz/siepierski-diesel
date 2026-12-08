/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Configuração Central de Contatos e Links
   Altere aqui WhatsApp, telefone, e-mail e endereço para atualizar todo o site.
   ========================================================================== */
(function (root, factory) {
  const cfg = factory();
  if (typeof module === "object" && module.exports) module.exports = cfg;
  if (typeof root === "object" && root) root.SITE_CONFIG = cfg;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return Object.freeze({
    brand: "Siepierski Derivados de Petróleo",
    shortBrand: "Siepierski",
    registeredSymbol: "®",
    legalName: "Siepierski & Rocha Ltda",
    cnpj: "01.273.673/0001-88",
    foundingDate: "1996-06-26",
    foundingDisplay: "26 de junho de 1996",
    foundingYear: 1996,
    timezone: "America/Bahia",
    siteUrl: "https://siepierski-diesel.vercel.app",

    /* Contato Comercial
       NOTA (ver PENDENCIAS.md): confirmar se (73) 3292-5022 permanece como fixo principal
       e substituir 'whatsapp' pelo celular oficial do Beacons assim que confirmado. */
    whatsapp: "557332925022",
    phoneDisplay: "(73) 3292-5022",
    phoneHref: "tel:+557332925022",
    email: "contabilidade@siepierski.com.br",
    emailNote: "Cadastro público CNPJ — confirmar e-mail comercial (PENDENCIAS.md)",

    /* Horário (sem inventar expediente fixo; ver PENDENCIAS.md) */
    hours: "Dias úteis em horário comercial · entregas agendadas",

    /* Endereço da Base Própria no Polo Industrial */
    address: {
      street: "Rodovia BR-101, S/N, Km 888, Via D-6, Lotes 100, 101 e 102",
      district: "Polo Industrial",
      city: "Teixeira de Freitas",
      state: "BA",
      zip: "45991-810",
      short: "BR-101, Km 888 · Polo Industrial · Teixeira de Freitas — BA",
      full: "Rodovia BR-101, Km 888, Via D-6, Lotes 100 a 102, Polo Industrial, Teixeira de Freitas — BA, CEP 45991-810"
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Siepierski+%26+Rocha+Ltda+BR-101+Km+888+Polo+Industrial+Teixeira+de+Freitas+BA",

    social: {
      instagram: "https://www.instagram.com/siepierski_rocha",
      instagramHandle: "@siepierski_rocha",
      beaconsLegacy: "https://beacons.ai/siepierskierocha"
    },

    credits: {
      agency: "Avory",
      url: "https://www.avorybr.com/"
    },

    defaultWhatsappMessage: "Olá! Vim pelo site da Siepierski e gostaria de solicitar a cotação do dia para entrega de diesel."
  });
});
