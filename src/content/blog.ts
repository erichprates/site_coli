import { img, type MediaImage } from "@/lib/media";

/**
 * Posts do blog. Para publicar um post novo, acrescente um item em `posts` (a ordem na tela
 * e sempre por data, do mais novo para o mais antigo).
 *
 * O corpo e uma lista de blocos. Um texto solto e um paragrafo; os outros blocos sao objetos:
 *   { h2: "Subtitulo" }
 *   { lista: ["item", "item"] }
 *   { destaque: "Frase em evidencia" }
 *   { imagem: img("pasta/arquivo", "descricao da foto") }
 * Dentro dos textos, [texto](/caminho) vira link e **texto** vira negrito.
 */
export type Bloco = string | { h2: string } | { lista: string[] } | { destaque: string } | { imagem: MediaImage };

export type Post = {
  slug: string;
  title: string;
  /** Resumo: aparece na lista, abaixo do titulo do post e na busca do Google. */
  description: string;
  /** Data de publicacao, no formato AAAA-MM-DD. */
  date: string;
  category: string;
  cover: MediaImage;
  body: Bloco[];
};

const todos: Post[] = [
  {
    slug: "apartamento-na-planta-o-que-conferir",
    title: "Apartamento na planta: o que conferir antes de assinar",
    description: "Histórico da construtora, registro de incorporação, memorial descritivo e contrato: os quatro pontos para olhar antes de comprar um imóvel em obras.",
    date: "2026-12-08",
    category: "Guia de compra",
    cover: img("ambar/obra-atual", "Obra do Âmbar em fase final, em Ubatuba, vista da rua"),
    body: [
      "Comprar um apartamento antes de ele ficar pronto é comprar uma promessa de entrega. Por isso, a pergunta mais importante vem antes de planta, acabamento ou vista: quem está prometendo e com quais garantias.",
      "Estes são os quatro pontos que vale conferir com calma, em qualquer construtora.",
      { h2: "1. O histórico de quem constrói" },
      "Procure os prédios que a empresa já entregou. Eles existem? Foram entregues? Como estão hoje, anos depois? Um prédio pronto conta mais do que qualquer folheto.",
      "Se der, visite. Converse com o porteiro, com um morador, com o síndico. Na Coli, a lista de [obras entregues](/obras-entregues) é pública, com cidade, ano e número de unidades de cada uma.",
      { h2: "2. O registro de incorporação" },
      "No Brasil, uma construtora só pode vender unidades na planta depois de registrar a incorporação no Cartório de Registro de Imóveis. É o que determina a Lei nº 4.591, de 1964.",
      "Esse registro reúne os documentos do terreno, o projeto aprovado pela prefeitura e o memorial de incorporação. Peça o número e confira a matrícula no cartório. É um documento público.",
      { h2: "3. O memorial descritivo" },
      "O memorial diz o que será entregue: tipo de piso, esquadrias, louças, metais, o que vem nas áreas comuns. É ele que vale na entrega, não a decoração do apartamento modelo.",
      { lista: ["Compare o memorial com o que aparece nas imagens de divulgação.", "Veja o que é entregue pronto e o que fica por conta do comprador.", "Confira o número de vagas e onde elas ficam."] },
      { h2: "4. O contrato" },
      "Desde 2018, os contratos de imóvel na planta trazem um quadro-resumo logo no começo, com preço, forma de pagamento, índice de correção, prazo de entrega e as condições em caso de desistência. Leia esse quadro inteiro antes de assinar.",
      "Fique atento ao prazo de entrega e à tolerância prevista, ao índice que corrige as parcelas durante a obra e ao que muda depois das chaves.",
      { destaque: "Na dúvida, pergunte. Quem constrói com seriedade responde por escrito." },
      { h2: "E depois de assinar" },
      "Acompanhe a obra. Peça fotos, visite quando for possível e guarde tudo o que receber. A entrega das chaves é o resultado de anos de trabalho, e você tem o direito de ver esse trabalho acontecer.",
      "Quer conhecer o que a Coli está construindo? Veja os [empreendimentos à venda](/empreendimentos) ou [fale com um consultor](/contato).",
    ],
  },
  {
    slug: "apartamento-em-ubatuba-morar-veranear-ou-alugar",
    title: "Apartamento em Ubatuba: morar, veranear ou alugar",
    description: "Um mesmo apartamento no Litoral Norte pode ter usos bem diferentes. Veja o que pesa em cada um antes de escolher a planta e o endereço.",
    date: "2026-11-24",
    category: "Ubatuba",
    cover: img("obras/drone-ubatuba-1", "Obra da Coli em Ubatuba vista de drone, com a praia e a serra ao fundo"),
    body: [
      "Ubatuba tem mais de cem praias e a Serra do Mar preservada logo atrás. Essa combinação explica duas coisas: por que tanta gente quer estar ali e por que sobra pouca área para construir.",
      "Quem procura um apartamento na cidade costuma ter um de três objetivos. Vale saber qual é o seu antes de olhar as plantas, porque a resposta muda o que importa.",
      { h2: "Para morar" },
      "Morar na praia o ano inteiro pede o que qualquer endereço pede: mercado, farmácia, escola e acesso fácil ao centro. Vale olhar a planta pensando na rotina, e não só no fim de semana: lugar para trabalhar, área de serviço que funciona, vaga coberta.",
      { h2: "Para veranear" },
      "Na segunda residência, a conta é outra. O apartamento passa parte do ano fechado, então manutenção simples e um condomínio bem cuidado contam muito.",
      { lista: ["Distância até a areia a pé, com criança e cadeira de praia.", "Varanda que funciona como sala, porque é nela que a casa de praia acontece.", "Lazer no prédio para os dias de chuva."] },
      { h2: "Para alugar por temporada" },
      "Ubatuba tem procura de temporada o ano todo, com pico no verão e nos feriados. Se a ideia é alugar, comece pelas regras do condomínio: cada prédio define o que é permitido.",
      "Depois, pense como hóspede. Proximidade da praia, número de camas, vagas e lazer são o que mais aparece nas buscas.",
      { destaque: "A Coli não promete rentabilidade. O que dá para conferir é o endereço, o projeto e o histórico de quem constrói." },
      { h2: "Como chegar" },
      "A cidade é atendida pela Rio-Santos, pela Oswaldo Cruz, que sobe para Taubaté, e pela Tamoios, por Caraguatatuba. Para quem vem do Vale do Paraíba, é viagem de fim de semana.",
      { h2: "Onde a Coli constrói" },
      "A Coli entrega prédios em Ubatuba desde 1989, nas Toninhas e na Praia Grande. Hoje são dois empreendimentos à venda na Praia das Toninhas: o [Diamond](/empreendimentos/diamond) e o [Âmbar](/empreendimentos/ambar).",
      "Se quiser conversar sobre qual faz sentido para o seu objetivo, veja a página [Investir](/investir) ou [fale com um consultor](/contato).",
    ],
  },
  {
    slug: "do-regina-ao-renaissance-a-coli-contada-pelas-obras",
    title: "Do Regina ao Renaissance: a Coli contada pelas obras",
    description: "Da primeira entrega, em 1989, às seis torres do Renaissance: um resumo de quatro décadas de obra em sete cidades.",
    date: "2026-11-10",
    category: "Coli",
    cover: img("obras/renaissance", "Piscina e torres do condomínio Renaissance, entregue pela Coli em Taubaté"),
    body: [
      "A história de uma construtora fica na rua. Dá para visitar, contar os andares e perguntar a quem mora. A da Coli começa em 1984 e tem a primeira entrega cinco anos depois.",
      { h2: "1989: o Regina" },
      "O Residencial Regina, em Ubatuba, foi o primeiro prédio entregue: 16 apartamentos. Nos anos seguintes vieram outros na mesma cidade: só em 1999 foram quatro entregas.",
      { h2: "Ubatuba, prédio a prédio" },
      "Das obras entregues pela Coli, 21 estão em Ubatuba. É onde a empresa mais construiu e onde continua construindo hoje, nas Toninhas.",
      { h2: "A subida para o Vale e para Minas" },
      "Em 2005 e 2006, a Coli entregou o Angra e o Parati em Itajubá, no Sul de Minas. Na década seguinte, o trabalho se espalhou pelo Vale do Paraíba: Lorena, Taubaté, Cruzeiro, Caçapava e Guaratinguetá.",
      { h2: "Renaissance: a maior obra" },
      "Entre 2014 e 2022, a Coli entregou em Taubaté as seis torres do Renaissance, com 480 apartamentos. É a maior obra da empresa até aqui.",
      { imagem: img("obras/drone-torres", "Torres entregues pela Coli vistas de drone, com a cidade ao fundo") },
      { h2: "As entregas mais recentes no litoral" },
      "Safira, Rubi e Ágata foram entregues em Ubatuba entre 2017 e 2022. No mesmo período, o Van Gogh ficou pronto em Lorena. Em 2025, foi a vez do Rembrandt, em Taubaté.",
      { h2: "Em números" },
      { lista: ["Mais de 30 empreendimentos entregues.", "Mais de 1.900 unidades.", "Sete cidades, em São Paulo e em Minas Gerais."] },
      { destaque: "Uma marca forte não se inventa. Ela se constrói, obra a obra, pessoa a pessoa." },
      "A lista completa, com cidade, ano e número de unidades, está em [obras entregues](/obras-entregues). E o que vem a seguir está em [empreendimentos](/empreendimentos).",
    ],
  },
];

/** Do mais novo para o mais antigo. */
export const posts = [...todos].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** "8 de dezembro de 2026" */
export const dataPorExtenso = (date: string) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));

const textoDe = (b: Bloco) => (typeof b === "string" ? b : "h2" in b ? b.h2 : "lista" in b ? b.lista.join(" ") : "destaque" in b ? b.destaque : "");

/** Tempo de leitura em minutos, a 200 palavras por minuto. */
export const minutosDeLeitura = (post: Post) => Math.max(1, Math.round(post.body.map(textoDe).join(" ").split(/\s+/).length / 200));
