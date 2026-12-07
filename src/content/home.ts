import type { IconName } from "@/components/ui/icon-data";
import { img } from "@/lib/media";

/** Textos e imagens da home. Trocar aqui nao mexe no layout. */
export const home = {
  hero: {
    headline: ["Construímos", "o que permanece."],
    support: "Há mais de 40 anos no Vale do Paraíba e no Litoral Norte de São Paulo.",
    alt: "Mar de Ubatuba visto de cima, com as ondas chegando à praia",
    primary: { label: "Ver empreendimentos", href: "/empreendimentos" },
    secondary: { label: "Falar com um consultor", href: "/contato" },
  },
  manifesto: {
    label: "Coli",
    text: "Quem compra Coli compra um histórico, não uma promessa. São mais de 30 empreendimentos entregues, de pé, nas mesmas cidades onde continuamos construindo.",
    link: { label: "Conheça a Coli", href: "/a-coli" },
  },
  empreendimentos: {
    label: "À venda",
    lines: ["Três endereços.", "Um mesmo padrão."],
    note: "Dois no Litoral Norte, um no Vale do Paraíba. Os valores são conversados com um consultor.",
    action: { label: "Ver todos", href: "/empreendimentos" },
  },
  solidez: {
    label: "Solidez",
    lines: ["Décadas de obra", "entregue."],
    text: "Da primeira entrega, em Ubatuba, às seis torres do Renaissance, em Taubaté.",
    numbers: [
      { value: 40, prefix: "+", label: "anos de história" },
      { value: 30, prefix: "+", label: "empreendimentos entregues" },
      { value: 1900, prefix: "+", label: "unidades entregues" },
      { value: 270, prefix: "+", suffix: " mil", label: "m² construídos" },
    ],
    link: { label: "Ver obras entregues", href: "/obras-entregues" },
  },
  padrao: {
    label: "Padrão construtivo Coli",
    lines: ["O que ninguém vê", "também é bem feito."],
    note: "Da fundação ao acabamento, cada escolha é feita para durar e para ser sentida no dia a dia.",
    image: img("diamond/living", "Living com acabamento em madeira, cozinha integrada e varanda", { render: true }),
    pillars: [
      { icon: "edificio" as IconName, title: "Obra que fica de pé", text: "Estrutura e execução feitas para atravessar décadas. Os prédios da Coli seguem firmes nas cidades onde estão." },
      { icon: "contrato" as IconName, title: "Transparência em cada etapa", text: "Quem compra acompanha a obra de perto, com informação clara do começo ao fim." },
      { icon: "localizacao" as IconName, title: "Lugar certo", text: "Terrenos escolhidos onde a cidade cresce e onde dá vontade de viver. A localização é o primeiro acabamento." },
      { icon: "crescimento" as IconName, title: "Patrimônio que se sustenta", text: "Para morar ou para investir, um imóvel Coli é uma decisão que continua certa com o passar dos anos." },
    ],
    link: { label: "Como construímos", href: "/a-coli#como-construimos" },
  },
  regioes: {
    label: "Onde construímos",
    lines: ["Entre a serra", "e o mar."],
    note: "Duas regiões que a Coli conhece há décadas, bairro por bairro.",
    items: [
      {
        name: "Litoral Norte",
        cities: "Ubatuba",
        text: "Onde a Coli começou, em 1989. São mais de vinte residenciais entregues, da Praia Grande às Toninhas.",
        image: img("ambar/piscina", "Piscina na cobertura de um residencial Coli em Ubatuba, com a serra ao fundo", { render: true }),
        link: { label: "Empreendimentos em Ubatuba", href: "/empreendimentos" },
      },
      {
        name: "Vale do Paraíba",
        cities: "Taubaté, Lorena, Cruzeiro, Caçapava e Guaratinguetá",
        text: "Cinco cidades e algumas das maiores obras da Coli, como as seis torres do Renaissance.",
        image: img("obras/renaissance", "Piscina e torres do condomínio Renaissance, em Taubaté"),
        link: { label: "Obras no Vale", href: "/obras-entregues" },
      },
    ],
  },
  obras: {
    label: "Obras entregues",
    lines: ["A melhor prova", "é o prédio pronto."],
    note: "Uma seleção das mais de 30 entregas.",
    action: { label: "Ver o acervo completo", href: "/obras-entregues" },
  },
  investir: {
    label: "Investir",
    lines: ["Patrimônio com", "endereço e histórico."],
    text: "Um imóvel no litoral ou no Vale, construído por quem entrega há mais de 40 anos. Converse com um consultor sobre o perfil que faz sentido para você.",
    image: img("diamond/varanda", "Varanda de apartamento com vista para o mar e a serra de Ubatuba", { render: true }),
    link: { label: "Investir com a Coli", href: "/investir" },
  },
  contato: {
    lines: ["Vamos", "conversar."],
    text: "Conte o que você procura. Um consultor da Coli responde pelo WhatsApp.",
  },
};
