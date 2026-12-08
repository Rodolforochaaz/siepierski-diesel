/* ==========================================================================
   SIEPIERSKI DERIVADOS DE PETRÓLEO® — Base Única de Conhecimento Multi-Página
   Alimenta o conteúdo das páginas e o assistente virtual (/api/chat.js),
   incluindo as rotas oficiais do site para orientação direta ao comprador.
   Zero dados inventados.
   ========================================================================== */
(function (root, factory) {
  const kb = factory();
  if (typeof module === "object" && module.exports) module.exports = kb;
  if (typeof root === "object" && root) root.CONHECIMENTO = kb;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return Object.freeze({
    paginas: [
      { rota: "/", titulo: "Início", resumo: "Visão executiva da Siepierski, resumo dos produtos Diesel S10 e S500, operação TRR, segmentos atendidos e acesso rápido à cotação." },
      { rota: "/empresa/", titulo: "A Empresa", resumo: "30 anos de história (1996–2026), linha do tempo documental, o que é um TRR autorizado pela ANP, estrutura da base própria no Polo Industrial (BR-101, Km 888), frota e dados societários." },
      { rota: "/produtos/", titulo: "Produtos", resumo: "Portfólio exclusivo de óleo diesel a granel (TRR) e tabela comparativa técnica entre Diesel S10 e Diesel S500." },
      { rota: "/produtos/diesel-s10/", titulo: "Óleo Diesel S10", resumo: "Especificação até 10 mg/kg de enxofre, aplicação em motores a partir de 2012, cuidados de armazenamento, perguntas frequentes do S10 e cotação dedicada." },
      { rota: "/produtos/diesel-s500/", titulo: "Óleo Diesel S500", resumo: "Especificação até 500 mg/kg de enxofre, aplicação em frotas e máquinas fabricadas antes de 2012, boas práticas de estocagem, FAQ do S500 e cotação dedicada." },
      { rota: "/como-funciona/", titulo: "Como funciona", resumo: "As 4 etapas do pedido à descarga no tanque, mapa da área de atendimento no Extremo Sul da Bahia, critérios de volume/prazo/pagamento e FAQ geral." },
      { rota: "/segmentos/", titulo: "Segmentos atendidos", resumo: "Atendimento B2B detalhado para Agronegócio e fazendas, Transportadoras e frotas, Construção civil, Indústrias e usinas, e Geradores e máquinas pesadas." },
      { rota: "/contato/", titulo: "Contato e cotação", resumo: "Formulário comercial de cotação do dia, WhatsApp, telefone (73) 3292-5022, e-mail, endereço completo na BR-101 Km 888 com mapa, horário e Instagram." },
      { rota: "/links/", titulo: "Canais oficiais", resumo: "Página rápida de links institucionais e comerciais para acesso direto via dispositivos móveis e redes sociais." },
      { rota: "/politica-de-privacidade/", titulo: "Política de Privacidade", resumo: "Diretrizes de proteção de dados (LGPD) da Siepierski & Rocha Ltda." }
    ],

    empresa: {
      marca: "Siepierski Derivados de Petróleo®",
      razaoSocial: "Siepierski & Rocha Ltda",
      cnpj: "01.273.673/0001-88",
      fundacao: "26/06/1996",
      anosDeMercadoEm2026: 30,
      cidadeSede: "Teixeira de Freitas — BA",
      regiaoAtendida: "Teixeira de Freitas e Extremo Sul da Bahia",
      atividade: "TRR (Transportador-Revendedor-Retalhista) autorizado pela ANP",
      definicaoTRR:
        "O Transportador-Revendedor-Retalhista (TRR) é o agente regulado e autorizado pela Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP) a adquirir combustível a granel, manter tancagem própria homologada e realizar a entrega retalhista diretamente no reservatório do consumidor.",
      importanciaANP:
        "Comprar de um TRR autorizado pela ANP assegura procedência rastreável desde a origem, manuseio em base licenciada com bacia de contenção e transporte em caminhões-tanque aferidos para carga perigosa.",
      posicionamento: "Único TRR do Extremo Sul da Bahia. Levamos o diesel até você.",
      estruturaBase: [
        "Localização estratégica às margens da Rodovia BR-101, Km 888, Via D-6, Lotes 100, 101 e 102, Polo Industrial de Teixeira de Freitas — BA (implantada a partir de 2012).",
        "Parque próprio de tancagem aérea vertical cilíndrica instalado em bacia de contenção impermeabilizada, com linhas e reservatórios segregados e identificados para Diesel S10 e Diesel S500.",
        "Plataforma coberta de carregamento a granel com estrutura metálica, guarda-corpos, escadas de inspeção e sistemas de segurança contra incêndio.",
        "Pátio pavimentado dimensionado para manobra de composições pesadas e escritório administrativo próprio na base."
      ],
      frotaOperacao: [
        "Frota própria dedicada exclusivamente ao transporte de óleo diesel, incluindo caminhões-tanque e conjuntos rodotrem Scania Highline de 26,19 metros de comprimento.",
        "Veículos monitorados por tacógrafo (velocidade controlada de 80 km/h) e operados por motoristas e técnicos uniformizados com EPIs específicos para descarga segura.",
        "Mais de 200 milhões de litros de combustível comercializados já nos primeiros 25 anos de operação na região."
      ],
      legadoFamiliar:
        "Fundada em 26 de junho de 1996 em Teixeira de Freitas, a Siepierski & Rocha Ltda é uma empresa de base familiar cuja gestão atravessa gerações — de pai para filha, de avô para neto — mantendo colaboradores com décadas de atuação na companhia.",
      regraComercial:
        "A Siepierski comercializa exclusivamente óleo diesel (Diesel S10 e Diesel S500) a granel para entrega. Não comercializa gasolina, etanol ou GLP. Não publica preço fixo no site: toda negociação é calculada na cotação do dia conforme volume e localidade."
    },

    historia: [
      {
        ano: "1996",
        etiqueta: "26 de junho de 1996 · Fundação",
        titulo: "Início das operações em Teixeira de Freitas",
        texto:
          "Constituição da Siepierski & Rocha Ltda com a missão de transportar e revender óleo diesel a granel para Teixeira de Freitas e municípios do entorno, acompanhando a expansão agropecuária, comercial e urbana do Extremo Sul da Bahia.",
        imagem: "/assets/img/hist-1996-cidade.webp",
        largura: 720,
        altura: 960,
        alt: "Vista aérea urbana de Teixeira de Freitas em tratamento duotone azul-marinho"
      },
      {
        ano: "2012",
        etiqueta: "Marco estrutural · Polo Industrial",
        titulo: "Transferência da zona urbana para base própria na BR-101",
        texto:
          "Diante do crescimento urbano e de novas exigências operacionais, a empresa deixa a malha urbana e implanta sua base própria no Polo Industrial de Teixeira de Freitas (BR-101, Km 888), inaugurando um novo ciclo de capacidade de tancagem e eficiência logística.",
        imagem: "/assets/img/base-polo-industrial.webp",
        largura: 1080,
        altura: 760,
        alt: "Fotografia aérea da base própria da Siepierski no Polo Industrial de Teixeira de Freitas"
      },
      {
        ano: "2021",
        etiqueta: "25 anos · Volume histórico",
        titulo: "Marca superior a 200 milhões de litros comercializados",
        texto:
          "Ao completar 25 anos de atividade ininterrupta, a Siepierski ultrapassa 200 milhões de litros de combustível entregues na região, consolidando estrutura própria de tancagem vertical e composições rodotrem.",
        imagem: "/assets/img/hist-2021-lideranca.webp",
        largura: 720,
        altura: 960,
        alt: "Fundador, diretoria e liderança diante de carreta-tanque da Siepierski Derivados de Petróleo"
      },
      {
        ano: "2026",
        etiqueta: "30 anos · Continuidade geracional",
        titulo: "Três décadas como único TRR do Extremo Sul da Bahia",
        texto:
          "Aos 30 anos de mercado, a companhia une solidez familiar multigeracional e governança operacional para abastecer propriedades rurais, frotas, obras e indústrias que não podem interromper sua produção.",
        imagem: "/assets/img/hist-2026-geracoes.webp",
        largura: 720,
        altura: 960,
        alt: "Três gerações da família Siepierski ao lado do conjunto rodotrem de 26,19 metros na base"
      }
    ],

    numeros: [
      {
        valor: 1996,
        inicioContagem: 1966,
        prefixo: "",
        sufixo: "",
        legenda: "Ano de fundação em Teixeira de Freitas — BA (26/06/1996)"
      },
      {
        valor: 30,
        inicioContagem: 0,
        prefixo: "",
        sufixo: " anos",
        legenda: "De atuação contínua como único TRR do Extremo Sul da Bahia"
      },
      {
        valor: 200,
        inicioContagem: 0,
        prefixo: "+",
        sufixo: "M L",
        legenda: "Mais de 200 milhões de litros comercializados já nos primeiros 25 anos"
      }
    ],

    comparativoProdutos: [
      { criterio: "Nomenclatura comercial", s10: "Óleo Diesel S10", s500: "Óleo Diesel S500" },
      { criterio: "Teor máximo de enxofre", s10: "Até 10 mg/kg (10 ppm)", s500: "Até 500 mg/kg (500 ppm)" },
      { criterio: "Ano de fabricação do motor", s10: "A partir de 2012", s500: "Fabricados antes de 2012" },
      { criterio: "Tecnologia de motorização", s10: "Injeção eletrônica moderna e pós-tratamento de emissões (SCR / EGR)", s500: "Motores ciclo diesel de gerações anteriores sem exigência de ultra baixo enxofre" },
      { criterio: "Aplicações principais", s10: "Caminhões rodoviários modernos, colheitadeiras, tratores recentes, escavadeiras e geradores novos", s500: "Frotas anteriores a 2012, tratores convencionais, máquinas pesadas e motores estacionários compatíveis" },
      { criterio: "Fornecimento Siepierski", s10: "Entrega a granel direto no tanque · Cotação do dia", s500: "Entrega a granel direto no tanque · Cotação do dia" }
    ],

    produtos: {
      s10: {
        id: "Diesel S10",
        slug: "s10",
        rota: "/produtos/diesel-s10/",
        codigo: "S10",
        nome: "Óleo Diesel S10",
        resumoCurto: "Teor máximo de 10 mg/kg de enxofre. Desenvolvido para motores a diesel fabricados a partir de 2012 com sistemas modernos de injeção e controle de emissões.",
        descricaoCompleta:
          "O Óleo Diesel S10 recebe essa classificação por conter no máximo 10 miligramas de enxofre por quilograma de combustível (10 ppm). É o combustível exigido pelas motorizações a diesel produzidas no Brasil a partir de 2012, projetadas para trabalhar com tolerâncias finas de injeção e sistemas de redução de emissões.",
        imagem: "/assets/img/tanques-s10-base.webp",
        largura: 720,
        altura: 980,
        alt: "Tanques aéreos verticais identificados para armazenamento de Diesel S-10 na base própria da Siepierski",
        especificacoes: [
          { rotulo: "Teor máximo de enxofre", valor: "10 mg/kg (10 partes por milhão)" },
          { rotulo: "Motorização indicada", valor: "Veículos, máquinas agrícolas, equipamentos de obra e geradores fabricados a partir de 2012" },
          { rotulo: "Armazenagem na base", valor: "Tancagem aérea vertical dedicada e identificada na base da Siepierski (Polo Industrial)" },
          { rotulo: "Modalidade de entrega", valor: "Descarga a granel diretamente no reservatório do cliente por frota própria TRR" },
          { rotulo: "Formação de preço", valor: "Cotação do dia conforme volume solicitado e município/propriedade de entrega" }
        ],
        aplicacoes: [
          "Caminhões e frotas rodoviárias fabricados a partir de 2012 (sistemas SCR/Arla 32 ou EGR).",
          "Tratores, pulverizadores autopropelidos e colheitadeiras de geração recente no agronegócio.",
          "Escavadeiras hidráulicas, pás-carregadeiras e equipamentos de construção civil modernos.",
          "Grupos geradores de energia estacionários especificados pelo fabricante para Diesel S10."
        ],
        cuidadosArmazenamento: [
          "Controle térmico: temperaturas elevadas no local de estocagem aceleram a degradação do combustível. Mantenha o tanque estacionário protegido de insolação excessiva sempre que possível.",
          "Giro programado de estoque: o tempo prolongado de armazenamento pode comprometer a estabilidade do óleo diesel. Dimensione os pedidos junto à Siepierski de acordo com o consumo real da operação.",
          "Drenagem e limpeza periódica: evite acúmulo de água condensada e sedimentos no fundo do reservatório, preservando filtros e bicos injetores de alta pressão.",
          "Vedação de bocais e respiros: impeça a entrada de umidade externa e poeira mineral típica de fazendas e canteiros de obra."
        ],
        faq: [
          {
            pergunta: "Posso abastecer motores fabricados antes de 2012 com Diesel S10?",
            resposta: "Consulte sempre o manual do fabricante do equipamento. Embora motores a partir de 2012 exijam obrigatoriamente o S10, a recomendação exata para frotas mistas deve seguir a especificação técnica de cada motor."
          },
          {
            pergunta: "Qual é o risco de usar outro diesel em um motor que exige S10?",
            resposta: "Motores fabricados a partir de 2012 possuem sistemas de pós-tratamento de gases e injeção de alta precisão que exigem teor máximo de 10 mg/kg de enxofre; o uso fora da especificação pode danificar catalisadores, sensores e injetores."
          },
          {
            pergunta: "Como solicitar a cotação do dia para Diesel S10?",
            resposta: "Informe o volume estimado em litros e a cidade ou propriedade rural de entrega na página de Contato ou pelo WhatsApp comercial para receber a condição atualizada do dia."
          }
        ]
      },
      s500: {
        id: "Diesel S500",
        slug: "s500",
        rota: "/produtos/diesel-s500/",
        codigo: "S500",
        nome: "Óleo Diesel S500",
        resumoCurto: "Teor máximo de 500 mg/kg de enxofre. Indicado para veículos pesados, tratores, máquinas fora de estrada e motores estacionários fabricados antes de 2012.",
        descricaoCompleta:
          "O Óleo Diesel S500 possui teor máximo de enxofre de até 500 miligramas por quilograma (500 ppm). É destinado ao abastecimento de frotas, máquinas agrícolas, equipamentos de terraplenagem e motores estacionários fabricados antes de 2012 cujos projetos mecânicos foram homologados para essa especificação.",
        imagem: "/assets/img/base-tanques-rodotrem.webp",
        largura: 720,
        altura: 980,
        alt: "Parque de seis tanques verticais e conjunto rodotrem na base da Siepierski em Teixeira de Freitas",
        especificacoes: [
          { rotulo: "Teor máximo de enxofre", valor: "500 mg/kg (500 partes por milhão)" },
          { rotulo: "Motorização indicada", valor: "Veículos utilitários, caminhões e máquinas fabricados antes de 2012" },
          { rotulo: "Armazenagem na base", valor: "Tancagem vertical dedicada na base própria da Siepierski no Polo Industrial" },
          { rotulo: "Modalidade de entrega", valor: "Fornecimento a granel descarregado diretamente no tanque estacionário do cliente" },
          { rotulo: "Formação de preço", valor: "Cotação do dia calculada por volume e rota de entrega" }
        ],
        aplicacoes: [
          "Caminhões e ônibus fabricados antes de 2012 em operação rodoviária ou rural.",
          "Tratores agrícolas e implementos motorizados de gerações mecânicas anteriores a 2012.",
          "Máquinas pesadas de terraplenagem, britagem e movimentação em obras e pátios industriais.",
          "Motores estacionários, bombas e grupos geradores homologados para especificação S500."
        ],
        cuidadosArmazenamento: [
          "Atenção ao prazo e giro do tanque: assim como todo óleo diesel, o S500 não deve permanecer estagnado por longos períodos; planeje entregas regulares alinhadas ao ritmo da operação.",
          "Proteção contra calor excessivo: altas temperaturas no reservatório favorecem oxidação e formação de borras que saturam elementos filtrantes.",
          "Inspeção regular do reservatório: realize drenagem de água de condensação no fundo do tanque antes das descargas e mantenha filtros de linha revisados.",
          "Segregação correta: caso sua operação possua frotas mistas (anteriores e posteriores a 2012), mantenha identificação clara nos pontos de abastecimento interno."
        ],
        faq: [
          {
            pergunta: "Posso usar Diesel S500 em caminhões ou tratores fabricados a partir de 2012?",
            resposta: "Não é recomendado. Motores fabricados a partir de 2012 foram projetados para operar exclusivamente com Diesel S10 (até 10 mg/kg de enxofre). Utilize o S500 apenas nos veículos e máquinas fabricados antes de 2012 compatíveis com essa especificação."
          },
          {
            pergunta: "A Siepierski entrega S10 e S500 na mesma propriedade ou empresa?",
            resposta: "Sim, desde que o cliente possua reservatórios adequados para cada especificação. Informe os volumes estimados de S10 e S500 na cotação para programação conjunta."
          },
          {
            pergunta: "Como consultar o valor do Diesel S500 para minha região?",
            resposta: "Acesse a página de Contato ou acione nossa equipe pelo WhatsApp informando cidade e volume em litros para receber a cotação do dia."
          }
        ]
      }
    },

    comoFunciona: [
      {
        numero: "01",
        titulo: "Solicitação da cotação",
        resumo: "Envie produto, volume estimado e cidade pelo formulário ou WhatsApp.",
        detalhe:
          "Você informa qual especificação sua operação utiliza (Diesel S10 ou Diesel S500), a quantidade estimada em litros e o município ou localização rural do reservatório. Não há burocracia inicial: o atendimento é direto com a mesa comercial da Siepierski."
      },
      {
        numero: "02",
        titulo: "Cálculo do preço do dia",
        resumo: "Condição comercial calculada no dia para o seu volume e rota.",
        detalhe:
          "No mercado atacadista/retalhista de óleo diesel a granel, o preço acompanha variações diárias e depende da logística até o ponto de descarga. Nossa equipe retorna com o valor atualizado do dia e as condições aplicáveis ao seu pedido."
      },
      {
        numero: "03",
        titulo: "Programação e agendamento",
        resumo: "Definimos data e janela de entrega alinhadas ao giro do seu estoque.",
        detalhe:
          "Aprovada a cotação, agendamos a saída a partir da nossa base própria no Polo Industrial de Teixeira de Freitas (BR-101, Km 888). O objetivo é reabastecer seu tanque com antecedência planejada, eliminando compras emergenciais."
      },
      {
        numero: "04",
        titulo: "Descarga direta no seu tanque",
        resumo: "Caminhão-tanque próprio realiza o abastecimento seguro no seu local.",
        detalhe:
          "Nossa frota própria vai até a fazenda, garagem, obra ou planta industrial e efetua a transferência direta para o seu reservatório estacionário com procedimentos padronizados de segurança, mantendo máquinas e equipes produzindo sem interrupção."
      }
    ],

    condicoesOperacionais: [
      {
        titulo: "Volume mínimo por entrega",
        texto: "O lote mínimo varia conforme a distância e a rota logística até o município ou propriedade rural. Informe sua demanda estimada na cotação para validação imediata pelo comercial."
      },
      {
        titulo: "Prazos e agendamento",
        texto: "As entregas são programadas em conjunto no fechamento do pedido, de acordo com a disponibilidade de rota a partir da base na BR-101 (Km 888) e a urgência operacional do cliente."
      },
      {
        titulo: "Formas de pagamento e cadastro",
        texto: "As modalidades de pagamento e eventuais critérios cadastrais (CNPJ ou produtor rural) são apresentados de forma transparente junto com a cotação do dia."
      }
    ],

    segmentos: [
      {
        id: "agronegocio",
        numero: "01",
        nome: "Agronegócio e propriedades rurais",
        resumoHome: "Abastecimento direto na fazenda para tratores, colheitadeiras e irrigação sem deslocamento até a cidade.",
        necessidade:
          "Janelas de plantio, pulverização, preparo de solo e colheita têm prazo curto. Deslocar caminhões de apoio ou máquinas até postos urbanos consome horas produtivas, expõe a operação a imprevistos e dificulta o controle do combustível consumido no campo.",
        solucao:
          "A Siepierski entrega Diesel S10 e S500 a granel diretamente no reservatório da fazenda. Com reposição programada a partir de Teixeira de Freitas, o produtor mantém autonomia energética durante toda a safra com combustível de procedência ANP.",
        combustivelTipico: "Diesel S10 (maquinário agrícola a partir de 2012) e Diesel S500 (tratores anteriores a 2012)",
        imagem: "/assets/img/equipe-frota-base.webp",
        largura: 720,
        altura: 960,
        alt: "Equipe operacional da Siepierski reunida diante de conjunto rodotrem na base"
      },
      {
        id: "transportadoras",
        numero: "02",
        nome: "Transportadoras e frotas próprias",
        resumoHome: "Ponto de abastecimento interno na garagem: menos quilômetro morto e rastreabilidade por veículo.",
        necessidade:
          "Para empresas com frota própria de caminhões, ônibus ou utilitários a diesel, abastecer no varejo externo gera desvios de itinerário, tempo parado em fila e perda de previsibilidade sobre o principal insumo de custo do transporte.",
        solucao:
          "Com o fornecimento TRR a granel no tanque da garagem ou pátio logístico, a frota sai abastecida da própria base, com controle rigoroso de litragem, procedência uniforme e negociação comercial direta por lote.",
        combustivelTipico: "Diesel S10 (frota Euro 5/6 a partir de 2012) e Diesel S500 (veículos anteriores a 2012)",
        imagem: "/assets/img/frota-rodotrem-patio.webp",
        largura: 720,
        altura: 980,
        alt: "Vista aérea do conjunto rodotrem Scania da Siepierski manobrando no pátio da base"
      },
      {
        id: "construcao",
        numero: "03",
        nome: "Construção civil e infraestrutura",
        resumoHome: "Diesel no canteiro de obras para escavadeiras, motoniveladoras e basculantes cumprirem o cronograma.",
        necessidade:
          "Obras de terraplenagem, pavimentação, loteamentos e infraestrutura operam equipamentos pesados que não podem sair do canteiro para abastecer. Qualquer ruptura no estoque paralisa frentes inteiras de trabalho e encarece o contrato.",
        solucao:
          "Programamos entregas regulares direto no reservatório do canteiro de obras em Teixeira de Freitas e no Extremo Sul da Bahia, acompanhando o ritmo físico de execução do projeto.",
        combustivelTipico: "Diesel S10 e Diesel S500 conforme ano e especificação da linha amarela",
        imagem: "/assets/img/operador-tanque.webp",
        largura: 720,
        altura: 980,
        alt: "Operador uniformizado da Siepierski com capacete e luvas sobre caminhão-tanque"
      },
      {
        id: "industrias",
        numero: "04",
        nome: "Indústrias e usinas",
        resumoHome: "Suprimento contínuo a partir do Polo Industrial para plantas que exigem segurança de estoque.",
        necessidade:
          "Operações industriais, agroindústrias, beneficiadoras e usinas dependem de regularidade absoluta no recebimento de insumos energéticos para movimentação interna, processos térmicos e geração auxiliar.",
        solucao:
          "Sediada no próprio Polo Industrial de Teixeira de Freitas (BR-101, Km 888), a Siepierski opera parque de tancagem aérea vertical e frota própria para assegurar entregas pontuais e conformidade regulatória ANP.",
        combustivelTipico: "Diesel S10 e Diesel S500 a granel",
        imagem: "/assets/img/plataforma-carregamento.webp",
        largura: 720,
        altura: 960,
        alt: "Plataforma coberta de carregamento e tanques verticais da base Siepierski"
      },
      {
        id: "geradores",
        numero: "05",
        nome: "Grupos geradores e máquinas pesadas",
        resumoHome: "Reserva energética pronta para hospitais, comércios, eventos, frigoríficos e equipamentos fora de estrada.",
        necessidade:
          "Um grupo gerador só cumpre seu papel quando o reservatório está abastecido com diesel íntegro e dentro da validade operacional antes de qualquer oscilação na rede elétrica ou pico sazonal de demanda.",
        solucao:
          "Realizamos o abastecimento preventivo de geradores estacionários empresariais, comerciais e de eventos, além de máquinas pesadas fora de estrada, com orientação sobre giro e conservação do combustível.",
        combustivelTipico: "Diesel S10 ou Diesel S500 conforme manual do grupo gerador",
        imagem: "/assets/img/operacao-acoplamento.webp",
        largura: 720,
        altura: 940,
        alt: "Detalhe de operador com luva de segurança acoplando comando no caminhão-tanque"
      }
    ],

    atendimento: {
      sedeConfirmada: "Teixeira de Freitas — BA",
      baseConfirmada: "Polo Industrial · Rodovia BR-101, Km 888, Via D-6, Lotes 100 a 102",
      cep: "45991-810",
      abrangenciaConfirmada: "Extremo Sul da Bahia",
      observacao:
        "A Siepierski é o único TRR do Extremo Sul da Bahia. Não publicamos lista genérica de municípios sem validação logística: informe sua cidade ou localização rural na página de Contato para confirmação imediata de rota."
    },

    galeria: [
      {
        imagem: "/assets/img/base-polo-industrial.webp",
        largura: 1080,
        altura: 760,
        formato: "wide",
        legenda: "Base própria no Polo Industrial de Teixeira de Freitas — BR-101, Km 888",
        alt: "Vista aérea da base própria de armazenamento e carregamento da Siepierski em Teixeira de Freitas"
      },
      {
        imagem: "/assets/img/hero-rodotrem-aereo.webp",
        largura: 720,
        altura: 1020,
        formato: "tall",
        legenda: "Conjunto rodotrem alinhado ao parque de tancagem aérea",
        alt: "Vista aérea vertical do rodotrem Siepierski ao lado dos tanques brancos na bacia de contenção"
      },
      {
        imagem: "/assets/img/tanques-s10-base.webp",
        largura: 720,
        altura: 980,
        formato: "mid",
        legenda: "Reservatórios verticais identificados (Tanques S-10)",
        alt: "Tanques verticais brancos com identificação Tanque 02 e Tanque 04 S-10 e guarda-corpos amarelos"
      },
      {
        imagem: "/assets/img/scania-highline-base.webp",
        largura: 720,
        altura: 960,
        formato: "tall",
        legenda: "Frota própria Scania Highline junto à bacia de contenção",
        alt: "Cavalo-mecânico Scania Highline branco estacionado ao lado dos tanques verticais da base"
      },
      {
        imagem: "/assets/img/plataforma-carregamento.webp",
        largura: 720,
        altura: 960,
        formato: "mid",
        legenda: "Plataforma coberta de carregamento a granel",
        alt: "Plataforma coberta de carregamento com escada amarela e tanques ao fundo"
      },
      {
        imagem: "/assets/img/equipe-frota-base.webp",
        largura: 720,
        altura: 960,
        formato: "mid",
        legenda: "Equipe Siepierski diante da composição de 26,19 metros",
        alt: "Equipe uniformizada da Siepierski reunida em frente ao conjunto rodotrem na base"
      }
    ],

    faqGeral: [
      {
        pergunta: "Qual é a diferença entre o Diesel S10 e o Diesel S500?",
        resposta:
          "A diferença central é o teor máximo de enxofre: até 10 mg/kg no Diesel S10 (indicado para motores fabricados a partir de 2012) e até 500 mg/kg no Diesel S500 (indicado para veículos e máquinas fabricados antes de 2012, conforme manual do fabricante)."
      },
      {
        pergunta: "O que significa a Siepierski ser um TRR autorizado pela ANP?",
        resposta:
          "TRR é o Transportador-Revendedor-Retalhista autorizado pela Agência Nacional do Petróleo a adquirir diesel a granel, armazenar em base própria licenciada e realizar a entrega retalhista direto no tanque do consumidor. A Siepierski é o único TRR do Extremo Sul da Bahia."
      },
      {
        pergunta: "Qual o volume mínimo, o prazo de entrega e as formas de pagamento?",
        resposta:
          "O lote mínimo por descarga, a janela de agendamento e as condições de pagamento são informados diretamente na cotação do dia, variando conforme o volume solicitado e a rota até o município ou propriedade rural."
      },
      {
        pergunta: "O óleo diesel tem validade ou sofre com altas temperaturas no tanque?",
        resposta:
          "Sim. O tempo excessivo parado e o calor elevado no reservatório podem comprometer a estabilidade do óleo diesel. Manter o tanque limpo, vedado e com reposições alinhadas ao giro real de consumo evita perdas e paradas."
      },
      {
        pergunta: "Vocês atendem produtores rurais e empresas de quais setores?",
        resposta:
          "Atendemos agronegócio e propriedades rurais, transportadoras e frotas próprias, construção civil, indústrias, usinas, máquinas pesadas e abastecimento de grupos geradores em Teixeira de Freitas e no Extremo Sul da Bahia."
      },
      {
        pergunta: "A Siepierski comercializa gasolina, etanol ou GLP?",
        resposta:
          "Não. Nossa operação TRR é dedicada exclusivamente à venda e entrega de Óleo Diesel S10 e Óleo Diesel S500 a granel."
      }
    ]
  });
});
