import type { IconName } from "@/components/ui/icon-data";
import { img } from "@/lib/media";

/** Textos e imagens da home. Trocar aqui nao mexe no layout. */
export const home = {
  hero: {
    headline: ["Construímos", "o que permanece."],
    support: "Mais de 40 anos de obras entregues. A força de sempre, agora em movimento.",
    alt: "Mar de Ubatuba visto de cima, com as ondas chegando à praia",
    primary: { label: "Ver empreendimentos", href: "/empreendimentos" },
    secondary: { label: "Falar com um consultor", href: "/contato" },
  },
  manifesto: {
    label: "Coli",
    headline: "Quem compra Coli compra um histórico, não uma promessa.",
    support: "São mais de 50 torres entregues, com estrutura feita para atravessar gerações.",
    number: { value: 50, prefix: "+" },
    link: { label: "Conheça a Coli", href: "/a-coli" },
  },
  empreendimentos: {
    label: "À venda agora",
    lines: ["Escolha o seu", "apartamento Coli."],
    note: "Dois no Litoral Norte, um no Vale do Paraíba. Escolha um para ver o projeto, o lazer e a localização.",
    cta: { text: "Prefere ver de perto? Visite o estande em Ubatuba ou o Rembrandt pronto, em Taubaté.", label: "Agendar uma visita", href: "/contato" },
  },
  solidez: {
    label: "Solidez",
    lines: ["Décadas de obra", "entregue."],
    text: "Uma marca forte não se inventa. Ela se constrói, obra a obra, pessoa a pessoa.",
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
    lines: ["O detalhe que ninguém vê", "é o que todo mundo sente."],
    note: "Da fundação ao acabamento, cada escolha é feita para durar e para ser sentida no dia a dia.",
    images: [
      img("obras/drone-torres", "Torres entregues pela Coli vistas de drone, com a cidade ao fundo"),
      img("obras/drone-ubatuba-1", "Obra da Coli em Ubatuba vista de drone, com a praia e a serra ao fundo"),
      img("obras/drone-torres-3", "Fachada de uma torre entregue pela Coli, com varandas envidraçadas"),
      img("ambar/obra-atual", "Obra do Âmbar em fase final, em Ubatuba, vista da rua"),
      img("diamond/obra-atual", "Obra do Diamond em fase final, em Ubatuba, com o elevador de obra na fachada"),
    ],
    pillars: [
      { icon: "edificio" as IconName, title: "Obra que fica de pé", text: "Estrutura e execução feitas para atravessar décadas. Os prédios da Coli seguem firmes nas cidades onde estão." },
      { icon: "contrato" as IconName, title: "Transparência em cada etapa", text: "Quem compra acompanha a obra de perto, com informação clara do começo ao fim." },
      { icon: "localizacao" as IconName, title: "Lugar certo", text: "Terrenos escolhidos onde a cidade cresce e onde dá vontade de viver. A localização é o primeiro acabamento." },
      { icon: "crescimento" as IconName, title: "Patrimônio que se sustenta", text: "Para morar ou para investir, um imóvel Coli é uma decisão que continua certa com o passar dos anos." },
    ],
    link: { label: "Como construímos", href: "/a-coli#como-construimos" },
  },
  obras: {
    label: "Obras entregues",
    lines: ["A melhor prova", "é o prédio pronto."],
    note: "Da mais recente à primeira, em 1989. Clique em uma obra para ver o resumo.",
    action: { label: "Ver todas as obras entregues", href: "/obras-entregues" },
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
