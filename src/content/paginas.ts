import type { IconName } from "@/components/ui/icon-data";
import { img } from "@/lib/media";

/**
 * Paginas enxutas (Investir, Corretores, Cliente Coli, Terrenos). Todas usam o mesmo
 * layout (src/components/sections/SimplePage.tsx): abertura, blocos com icone, passos e
 * formulario com o assunto ja escolhido.
 */
export type Pagina = {
  path: string;
  seo: { title: string; description: string };
  intro: { label: string; lines: string[]; lead: string };
  blocks: { label: string; lines: string[]; note?: string; items: { icon: IconName; title: string; text: string }[] };
  steps?: { label: string; lines: string[]; items: { title: string; text: string }[] };
  contact: { lines: string[]; text: string; interesse: string; submitLabel: string; withMessage?: boolean };
};

export const corretores: Pagina = {
  path: "/corretores",
  seo: { title: "Corretores e imobiliárias parceiras", description: "Venda os empreendimentos da Coli em Ubatuba e Taubaté. Cadastre-se para receber material de vendas e atendimento da Coli Vendas." },
  intro: { label: "Corretores e imobiliárias", lines: ["Venda quem", "entrega."], lead: "A Coli trabalha com corretores e imobiliárias parceiras no litoral e no Vale. Cadastre-se e receba o material de cada empreendimento." },
  blocks: {
    label: "A parceria",
    lines: ["O que você", "recebe."],
    items: [
      { icon: "planta", title: "Material de vendas", text: "Plantas, imagens, memorial e ficha técnica de cada empreendimento, sempre atualizados." },
      { icon: "contrato", title: "Informação clara", text: "Regras de parceria e de atendimento combinadas antes da primeira visita." },
      { icon: "edificio", title: "Histórico para mostrar", text: "Mais de 30 obras entregues. Seu cliente pode visitar os prédios prontos." },
    ],
  },
  steps: {
    label: "Como funciona",
    lines: ["Três passos."],
    items: [
      { title: "Cadastro", text: "Preencha o formulário com seu contato. [A CONFIRMAR: exigência de CRECI no cadastro]" },
      { title: "Conversa", text: "A equipe da Coli Vendas apresenta os empreendimentos e as regras da parceria." },
      { title: "Atendimento", text: "Você leva seu cliente ao plantão ou à obra, com apoio da Coli." },
    ],
  },
  contact: { lines: ["Cadastre-se", "como parceiro."], text: "A Coli Vendas retorna pelo WhatsApp informado.", interesse: "Sou corretor ou imobiliária", submitLabel: "Quero ser parceiro", withMessage: true },
};

export const cliente: Pagina = {
  path: "/cliente",
  seo: { title: "Cliente Coli: atendimento e pós-venda", description: "Atendimento para quem já é cliente Coli: acompanhamento da obra, documentos, vistoria, entrega das chaves e assistência técnica." },
  intro: { label: "Cliente Coli", lines: ["A entrega das chaves", "não é o fim."], lead: "Quem compra Coli tem atendimento antes, durante e depois da obra. Fale com a equipe sobre o seu apartamento." },
  blocks: {
    label: "Atendimento",
    lines: ["Em que podemos", "ajudar."],
    note: "[A CONFIRMAR: canais e horários do atendimento ao cliente]",
    items: [
      { icon: "guindaste", title: "Andamento da obra", text: "Informação sobre a etapa em que está o seu empreendimento." },
      { icon: "contrato", title: "Documentos", text: "Contrato, boletos, declarações e segunda via." },
      { icon: "chave", title: "Vistoria e chaves", text: "Agendamento de vistoria e orientações para a entrega." },
      { icon: "martelo", title: "Assistência técnica", text: "Abertura de chamado para o seu apartamento ou para o condomínio." },
      { icon: "casa", title: "Manual do proprietário", text: "Orientações de uso e manutenção do imóvel." },
      { icon: "seguranca", title: "Garantias", text: "Informações sobre a garantia legal de cada item." },
    ],
  },
  contact: { lines: ["Fale com", "o atendimento."], text: "Informe o empreendimento e o apartamento na mensagem. Respondemos pelo WhatsApp.", interesse: "Já sou cliente Coli", submitLabel: "Enviar", withMessage: true },
};

export const terrenos: Pagina = {
  path: "/terrenos",
  seo: { title: "Terrenos e parcerias em Ubatuba e Taubaté", description: "Tem um terreno em Ubatuba, Taubaté ou região? A Coli avalia áreas para novos empreendimentos e parcerias de incorporação." },
  intro: { label: "Terrenos e parcerias", lines: ["Seu terreno pode ser", "o próximo endereço."], lead: "A Coli avalia áreas no Litoral Norte e no Vale do Paraíba para novos empreendimentos." },
  blocks: {
    label: "O que buscamos",
    lines: ["Lugar certo."],
    items: [
      { icon: "localizacao", title: "Onde", text: "Ubatuba, Taubaté e cidades vizinhas no Litoral Norte e no Vale do Paraíba." },
      { icon: "trena", title: "Que tipo de área", text: "Terrenos urbanos com vocação residencial. [A CONFIRMAR: metragem mínima]" },
      { icon: "contrato", title: "Como negociamos", text: "Compra ou permuta, conversadas caso a caso, com documentação conferida." },
    ],
  },
  steps: {
    label: "Como funciona",
    lines: ["Da conversa", "ao projeto."],
    items: [
      { title: "Envio", text: "Você informa a localização, a área e a situação do terreno." },
      { title: "Análise", text: "A Coli estuda a legislação, a vizinhança e o potencial da área." },
      { title: "Proposta", text: "Se fizer sentido para os dois lados, apresentamos uma proposta." },
    ],
  },
  contact: { lines: ["Apresente", "seu terreno."], text: "Informe cidade, bairro e área aproximada na mensagem.", interesse: "Tenho um terreno", submitLabel: "Enviar terreno", withMessage: true },
};

export const investir = {
  seo: { title: "Investir em imóveis em Ubatuba e Taubaté", description: "Imóvel como patrimônio seguro: por que investir em Ubatuba e Taubaté com uma construtora que entrega há mais de 40 anos. Converse com um consultor." },
  intro: { label: "Investir", lines: ["Patrimônio com", "endereço e histórico."], lead: "Imóvel é decisão para muitos anos. Vale escolher bem o endereço e quem constrói." },
  cidades: [
    {
      name: "Ubatuba",
      region: "Litoral Norte",
      image: img("cidades/ubatuba", "Praia Grande, em Ubatuba, com mar verde, guarda-sóis na areia e morros ao fundo"),
      credito: { texto: "Foto: DeyvesMartins, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Praia_Grande_Ubatuba_04.jpg" },
      stats: [
        { value: "4 milhões", label: "de turistas previstos para o verão 2025/2026" },
        { value: "41 vezes", label: "a população da cidade, estimada em 97.541 moradores em 2026" },
      ],
      fonte: "Secretaria Municipal de Turismo de Ubatuba (projeção) e IBGE, estimativa da população 2026.",
      points: ["Mais de cem praias e a Serra do Mar preservada, com pouca área disponível para novas construções.", "Acesso pela Rio-Santos, pela Oswaldo Cruz e pela Tamoios.", "Procura de temporada o ano todo, com pico no verão e nos feriados.", "Toninhas, Enseada e Praia Grande ficam a poucos minutos uma da outra.", "Conhecida como a capital do surfe em São Paulo, com movimento também fora do verão.", "Comércio, restaurantes e serviços abertos o ano inteiro.", "Serve para as férias da família e para alugar por temporada no resto do ano.", "A Coli constrói nas Toninhas e na Praia Grande desde 1989."],
    },
    {
      name: "Taubaté",
      region: "Vale do Paraíba",
      image: img("cidades/taubate", "Torre do relógio da CTI iluminada ao pôr do sol, em Taubaté"),
      credito: { texto: "Foto: Raffael222, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:CTI_TAUBAT%C3%89.jpg" },
      stats: [
        { value: "323.380", label: "moradores, na estimativa do IBGE para 2026" },
        { value: "+32%", label: "de crescimento da população desde 2000" },
      ],
      chart: {
        title: "População de Taubaté",
        groups: [
          { label: "2000", values: [244165] },
          { label: "2010", values: [278686] },
          { label: "2022", values: [310739] },
          { label: "2026*", values: [323380] },
        ],
        max: 335000,
      },
      fonte: "IBGE, Censos 2000, 2010 e 2022. *Estimativa da população para 1º de julho de 2026.",
      points: ["Cidade polo do Vale, com indústria, comércio e universidades.", "Às margens da Via Dutra, entre São Paulo e Rio de Janeiro.", "Procura constante por moradia e por locação residencial.", "A Coli entregou na cidade o Des Arts, o Tarsila do Amaral e as seis torres do Renaissance."],
    },
  ],
  /** Argumento central da pagina: imovel como patrimonio seguro. Sem promessa de rentabilidade e sem numero de mercado. */
  beneficios: {
    label: "Por que imóvel",
    lines: ["Um patrimônio", "que fica de pé."],
    text: [
      "Aplicações mudam de valor todo dia. Um imóvel bem construído, em bom endereço, atravessa os anos: continua lá, sendo usado, alugado ou guardado para a família.",
      "É por isso que tanta gente escolhe o imóvel para proteger o que conquistou. Ele não depende do noticiário para existir.",
    ],
    image: img("obras/renaissance", "Piscina e torres do condomínio Renaissance, entregue pela Coli em Taubaté"),
    items: [
      { icon: "seguranca" as IconName, title: "Segurança", text: "Um bem real, registrado no seu nome. Você vê, visita e tem a chave." },
      { icon: "crescimento" as IconName, title: "Proteção", text: "Imóvel em bom endereço tende a preservar o valor do que foi investido ao longo dos anos." },
      { icon: "contrato" as IconName, title: "Renda", text: "Pode ser alugado, por temporada no litoral ou para moradia no Vale, e continua sendo seu." },
      { icon: "casa" as IconName, title: "Legado", text: "Um patrimônio que a família usa hoje e que passa de pais para filhos." },
    ],
  },
  modelos: [
    { icon: "casa" as IconName, title: "Morar", text: "O imóvel como endereço da família, no litoral ou no Vale." },
    { icon: "chave" as IconName, title: "Segunda residência", text: "Um apartamento na praia para usar nos fins de semana e nas férias." },
    { icon: "contrato" as IconName, title: "Locação", text: "Aluguel residencial em Taubaté ou por temporada em Ubatuba, conforme as regras de cada condomínio." },
    { icon: "crescimento" as IconName, title: "Patrimônio", text: "Um bem real, em endereço consolidado, para manter e passar adiante." },
  ],
  contact: { lines: ["Converse com", "um consultor."], text: "Conte seu objetivo. O consultor indica o empreendimento e a planta que fazem sentido para o seu perfil.", interesse: "Investir com a Coli", submitLabel: "Fale com um consultor", withMessage: true },
};

export const privacidade = {
  seo: { title: "Privacidade e cookies", description: "Como a Coli coleta, usa e protege os dados pessoais enviados pelo site, conforme a Lei Geral de Proteção de Dados (LGPD). Cookies e direitos do titular." },
  aviso: "[A REVISAR PELO JURÍDICO] Texto base. Precisa de revisão jurídica antes da publicação definitiva.",
  sections: [
    { title: "Quem é responsável pelos dados", text: ["A Coli Empreendimentos é a controladora dos dados pessoais coletados neste site. [A CONFIRMAR: razão social, CNPJ e endereço]"] },
    { title: "Quais dados coletamos", text: ["Dados que você informa nos formulários: nome, WhatsApp, e-mail (opcional), assunto de interesse e mensagem.", "Dados de navegação: página de origem do contato e parâmetros de campanha (UTM) presentes no endereço pelo qual você chegou ao site."] },
    { title: "Para que usamos", text: ["Para responder ao seu contato, apresentar os empreendimentos pelos quais você demonstrou interesse e prestar atendimento a clientes.", "Para entender, de forma agregada, como o site é usado e de onde vêm as visitas."] },
    { title: "Base legal", text: ["Consentimento, dado por você ao enviar o formulário, e procedimentos preliminares a contrato, quando você pede informações sobre um imóvel (Lei nº 13.709/2018, art. 7º, I e V)."] },
    { title: "Com quem compartilhamos", text: ["Com a equipe de vendas da Coli e com corretores e imobiliárias parceiras envolvidos no seu atendimento.", "Com fornecedores de tecnologia que operam o site e o sistema de atendimento, sob contrato. [A CONFIRMAR: lista de operadores]", "Não vendemos dados pessoais."] },
    { title: "Por quanto tempo guardamos", text: ["Pelo tempo necessário para o atendimento e para o cumprimento de obrigações legais. [A CONFIRMAR: período de retenção]"] },
    { title: "Cookies", text: ["O site usa armazenamento local do navegador para lembrar sua escolha sobre cookies e os parâmetros de campanha da visita.", "Cookies de medição só são usados com o seu aceite. Você pode recusar no aviso exibido na primeira visita e mudar de ideia limpando os dados do site no navegador."] },
    { title: "Seus direitos", text: ["Você pode pedir confirmação, acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, e revogar o consentimento a qualquer momento."] },
    { title: "Como falar com a Coli sobre seus dados", text: ["[A CONFIRMAR: nome e e-mail do encarregado de dados (DPO)]"] },
  ],
};
