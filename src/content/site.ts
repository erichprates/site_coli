/**
 * Dados gerais do site: nome, canais e navegacao.
 * Tudo que estiver marcado [A CONFIRMAR] aparece assim no site e esta listado em PENDENCIAS.md.
 */
export const site = {
  name: "Coli",
  legalName: "Coli Empreendimentos",
  group: "Grupo Coli",
  slogan: "Construímos o que permanece.",
  purpose: "Construir lugares onde a vida fica.",
  description:
    "Construtora com mais de 40 anos, mais de 30 empreendimentos entregues e mais de 1.900 unidades no Vale do Paraíba e no Litoral Norte de São Paulo.",
  /** Endereco publico do site. Trocar pelo dominio definitivo quando ele for ligado. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.coliimoveis.com.br",
  whatsapp: {
    number: "5512981451094",
    display: "(12) 98145-1094",
  },
  /** Atendimento em horario comercial; o telefone e o mesmo numero do WhatsApp. */
  horario: "Segunda a sexta, das 9h às 18h",
  creci: "CRECI 20.651",
  /** Enderecos mostrados na pagina de contato. */
  offices: [
    {
      city: "Taubaté",
      uf: "SP",
      role: "Sede administrativa",
      place: "Ed. Square Office & Mall, sala 818",
      street: "Av. Charles Schnneider, 1236",
      district: "Parque Senhor do Bonfim",
      cep: "12040-000",
    },
    {
      city: "Taubaté",
      uf: "SP",
      role: "Sede comercial",
      place: "Ed. The One Office Tower, sala 130, 13º andar",
      street: "Av. Itália, 926",
      district: "Jardim das Nações",
      cep: "12030-212",
    },
    {
      city: "Ubatuba",
      uf: "SP",
      role: "Estande de vendas",
      place: "",
      street: "Av. Atlântica, 2244",
      district: "Praia Grande",
      cep: "",
      email: "imobiliaria.ubatuba@coliimoveis.com.br",
    },
  ] as { city: string; uf: string; role: string; place: string; street: string; district: string; cep: string; email?: string }[],
  social: [
    { label: "Instagram", handle: "@coliempreendimentos", href: "https://www.instagram.com/coliempreendimentos" },
    { label: "Facebook", handle: "/construtoracoli", href: "https://www.facebook.com/construtoracoli" },
  ],
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "À venda", href: "/empreendimentos" },
  { label: "Obras entregues", href: "/obras-entregues" },
  { label: "A Coli", href: "/a-coli" },
  { label: "Investir", href: "/investir" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const secondaryNav: NavItem[] = [
  { label: "Corretores e imobiliárias", href: "/corretores" },
  { label: "Cliente Coli", href: "/cliente" },
  { label: "Terrenos e parcerias", href: "/terrenos" },
  { label: "Privacidade", href: "/privacidade" },
];

/** Mensagem que ja vem escrita no WhatsApp, por pagina. O que nao estiver aqui usa a padrao. */
export const whatsappMessages: Record<string, string> = {
  default: "Olá! Vim pelo site da Coli e quero falar com um consultor.",
  "/empreendimentos": "Olá! Vim pelo site da Coli e quero conhecer os empreendimentos à venda.",
  "/empreendimentos/diamond": "Olá! Vim pelo site da Coli e quero saber mais sobre o Diamond Residencial, em Ubatuba.",
  "/empreendimentos/ambar": "Olá! Vim pelo site da Coli e quero saber mais sobre o Âmbar, em Ubatuba.",
  "/empreendimentos/rembrandt": "Olá! Vim pelo site da Coli e quero saber mais sobre o Rembrandt, em Taubaté.",
  "/obras-entregues": "Olá! Vi as obras entregues no site da Coli e quero falar com um consultor.",
  "/investir": "Olá! Vim pelo site da Coli e quero conversar sobre investir em um imóvel Coli.",
  "/corretores": "Olá! Sou corretor(a) e quero ser parceiro(a) da Coli.",
  "/cliente": "Olá! Sou cliente Coli e preciso de atendimento.",
  "/terrenos": "Olá! Tenho um terreno e quero apresentar para a Coli.",
  "/contato": "Olá! Vim pelo site da Coli e quero falar com a equipe.",
  "/blog": "Olá! Li o blog da Coli e quero falar com um consultor.",
};
