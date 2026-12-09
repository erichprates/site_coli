import { img, type MediaImage } from "@/lib/media";

/**
 * Empreendimentos a venda. Um item por empreendimento; a pagina e montada pelo template
 * unico em src/app/empreendimentos/[slug]/page.tsx.
 *
 * Regras da marca que valem aqui: sem valores, sem datas de entrega, sem contagem de
 * unidades livres. O momento da obra aparece sem data. Perspectiva 3D leva `render: true`
 * (a legenda "Perspectiva artística" entra sozinha). O que nao esta confirmado fica como
 * [A CONFIRMAR: ...] no proprio texto.
 */
export type Momento = "Obra retomada" | "Em obras" | "Pronto para morar";

export type Planta = { id: string; title: string; area: string; rooms: string; image: MediaImage };

export type Empreendimento = {
  slug: string;
  name: string;
  city: string;
  district: string;
  region: "Litoral Norte" | "Vale do Paraíba";
  momento: Momento;
  /** Uma linha com os numeros, para a abertura da pagina e para a busca. */
  summary: string;
  /** Frase do card: o que o empreendimento tem de proprio, sem repetir os dados da lista. */
  pitch: string;
  /** Dados do card. O primeiro e sempre a tipologia (suites ou dormitorios) e ganha destaque. */
  highlights: string[];
  cover: MediaImage;
  /** Logo do empreendimento em branco, com fundo transparente, para usar sobre a foto. */
  logo: { src: string; width: number; height: number };
  hero: MediaImage;
  /** Video curto do empreendimento (mp4 em /media/video), sem som. Com ele, o painel da pagina "A venda" toca o video no lugar da foto. */
  video?: string;
  /** Segundo em que o video comeca a tocar no card. */
  videoStart?: number;
  heroLines: string[];
  concept: { label: string; lines: string[]; paragraphs: string[]; image: MediaImage };
  facts: { value: string; label: string }[];
  gallery: MediaImage[];
  plans: { note: string; items: Planta[] };
  leisure: { lines: string[]; text: string; items: string[]; images: MediaImage[] };
  location: { lines: string[]; address: string; mapQuery: string; text: string; points: { label: string; value: string; note?: string }[] };
  /** Some quando o empreendimento esta pronto. */
  progress?: { label: string; lines: string[]; paragraphs: string[]; photos: MediaImage[] };
  /** Fotos reais pequenas (registro), para empreendimento pronto. */
  realPhotos?: { lines: string[]; text: string; photos: MediaImage[] };
  specs: { label: string; value: string }[];
  legal: string;
  /** Endereco da landing page completa do empreendimento. Sem ele, o botao "Ver a pagina completa" nao aparece. */
  lp?: string;
  seo: { title: string; description: string };
};

const P = { render: true };

export const empreendimentos: Empreendimento[] = [
  {
    slug: "diamond",
    name: "Diamond",
    city: "Ubatuba",
    district: "Praia das Toninhas",
    region: "Litoral Norte",
    momento: "Obra retomada",
    summary: "Apartamentos e coberturas de 78 a 190 m², a poucos metros da Praia das Toninhas.",
    pitch: "Torre única a poucos metros da areia, com varanda gourmet em todas as plantas.",
    highlights: ["2 ou 3 suítes", "78,86 a 190,51 m²", "Lazer no térreo e na cobertura"],
    cover: img("diamond/fachada", "Fachada do Diamond Residencial vista da rua, com varandas largas e térreo em tijolo aparente", P),
    logo: { src: "/media/logos/diamond.webp", width: 900, height: 351 },
    hero: img("diamond/fachada", "Fachada do Diamond Residencial na Praia das Toninhas, em Ubatuba", P),
    video: "/media/video/diamond.mp4",
    heroLines: ["Diamond"],
    concept: {
      label: "O projeto",
      lines: ["Varanda larga,", "mar por perto."],
      paragraphs: [
        "O Diamond fica na Praia das Toninhas, em Ubatuba, a poucos metros da areia. Uma torre única, de quatro pavimentos e cobertura, desenhada para quem quer morar ou passar temporadas no Litoral Norte.",
        "São plantas de 2 ou 3 suítes, todas com varanda gourmet. Nas coberturas, a área externa vira a segunda sala da casa.",
        "O lazer se divide entre o térreo e a cobertura: piscina externa, piscina coberta e aquecida, spa, espaços gourmet e churrasqueira com vista para a serra.",
      ],
      image: img("diamond/varanda", "Varanda gourmet de um apartamento do Diamond com sofá, mesa e vista para o mar e a serra", P),
    },
    facts: [
      { value: "76", label: "apartamentos em torre única" },
      { value: "78 a 190 m²", label: "área privativa, do tipo à cobertura" },
      { value: "2 ou 3", label: "suítes por apartamento" },
      { value: "2 ou 3", label: "vagas por apartamento" },
    ],
    gallery: [
      img("diamond/living", "Living integrado à cozinha e à varanda, com madeira nas paredes e luz natural", P),
      img("diamond/fachada-detalhe", "Detalhe da fachada do Diamond, com varandas envidraçadas e tijolo aparente", P),
      img("diamond/varanda", "Varanda gourmet com vista para o mar e a serra", P),
      img("diamond/piscina", "Piscina externa com prainha, jatos d'água, cascata em pedra e palmeiras", P),
      img("diamond/piscina-detalhe", "Jato d'água na prainha da piscina, com espreguiçadeiras ao fundo", P),
      img("diamond/entrada", "Entrada do Diamond Residencial, em concreto aparente, vidro e tijolo", P),
      img("diamond/gourmet-cobertura", "Espaço gourmet na cobertura com mesas, ombrelone e vista para a serra", P),
      img("diamond/piscina-aquecida", "Piscina coberta e aquecida com raia e iluminação suave", P),
      img("diamond/spa", "Spa com ofurô, hidromassagem e espreguiçadeiras", P),
      img("diamond/fachada-rua", "Esquina do Diamond Residencial vista da calçada, com a serra ao fundo", P),
    ],
    plans: {
      note: "Treze plantas, do apartamento tipo de 78,86 m² à cobertura de 190,51 m². Todas com varanda gourmet.",
      items: [
        { id: "78", title: "Tipo 78,86 m²", area: "78,86 m²", rooms: "2 suítes, varanda gourmet, 2 vagas", image: img("diamond/planta-78", "Planta do apartamento tipo de 78,86 m² com 2 suítes e varanda gourmet") },
        { id: "80-45", title: "Tipo 80,45 m²", area: "80,45 m²", rooms: "2 suítes, varanda gourmet, 2 vagas", image: img("diamond/planta-80-45", "Planta do apartamento tipo de 80,45 m² com 2 suítes e varanda gourmet") },
        { id: "80-63", title: "Tipo 80,63 m²", area: "80,63 m²", rooms: "2 suítes, varanda gourmet, 2 vagas", image: img("diamond/planta-80-63", "Planta do apartamento tipo de 80,63 m² com 2 suítes e varanda gourmet") },
        { id: "100", title: "Tipo 100,21 m²", area: "100,21 m²", rooms: "1 suíte, 2 demi-suítes, varanda gourmet, 3 vagas", image: img("diamond/planta-100", "Planta do apartamento tipo de 100,21 m² com 1 suíte e 2 demi-suítes") },
        { id: "114", title: "Tipo 114,40 m²", area: "114,40 m²", rooms: "3 suítes, varanda gourmet ampla, 3 vagas", image: img("diamond/planta-114", "Planta do apartamento tipo de 114,40 m² com 3 suítes") },
        { id: "120", title: "Tipo 120,68 m²", area: "120,68 m²", rooms: "3 suítes, varanda gourmet ampla, 3 vagas", image: img("diamond/planta-120", "Planta do apartamento tipo de 120,68 m² com 3 suítes") },
        { id: "135", title: "Tipo 135,82 m²", area: "135,82 m²", rooms: "3 suítes, varanda gourmet ampla, 3 vagas", image: img("diamond/planta-135", "Planta do apartamento tipo de 135,82 m² com 3 suítes") },
        { id: "cob-134", title: "Cobertura 134,48 m²", area: "134,48 m²", rooms: "3 suítes, 3 vagas", image: img("diamond/planta-cob-134", "Planta da cobertura de 134,48 m² com 3 suítes") },
        { id: "cob-140", title: "Cobertura 140,11 m²", area: "140,11 m²", rooms: "3 suítes, 3 vagas", image: img("diamond/planta-cob-140", "Planta da cobertura de 140,11 m² com 3 suítes") },
        { id: "cob-158", title: "Cobertura 158,23 m²", area: "158,23 m²", rooms: "3 suítes, 3 vagas", image: img("diamond/planta-cob-158", "Planta da cobertura de 158,23 m² com 3 suítes") },
        { id: "cob-159", title: "Cobertura 159,50 m²", area: "159,50 m²", rooms: "3 suítes, 3 vagas", image: img("diamond/planta-cob-159", "Planta da cobertura de 159,50 m² com 3 suítes") },
        { id: "cob-163", title: "Cobertura 163,44 m²", area: "163,44 m²", rooms: "3 suítes, spa privativo, 3 vagas", image: img("diamond/planta-cob-163", "Planta da cobertura de 163,44 m² com 3 suítes e spa") },
        { id: "cob-190", title: "Cobertura 190,51 m²", area: "190,51 m²", rooms: "3 suítes, spa privativo, 3 vagas", image: img("diamond/planta-cob-190", "Planta da cobertura de 190,51 m² com 3 suítes e spa") },
      ],
    },
    leisure: {
      lines: ["Lazer no térreo", "e na cobertura."],
      text: "Onze espaços para o ano inteiro, da piscina ao sol ao cinema.",
      items: [
        "Piscina externa",
        "Piscina coberta e aquecida",
        "Spa e ofurô",
        "Espaço gourmet no térreo",
        "Espaço gourmet na cobertura",
        "Churrasqueira com vista para a serra",
        "Academia",
        "Cinema",
        "Brinquedoteca",
        "Playground",
        "Salão de jogos",
      ],
      images: [
        img("diamond/gourmet-terreo", "Espaço gourmet no térreo com mesas, bancada e adega", P),
        img("diamond/academia", "Academia com aparelhos de musculação e esteiras", P),
        img("diamond/cinema", "Sala de cinema com sofás e tela de projeção", P),
        img("diamond/brinquedoteca", "Brinquedoteca com mesa de atividades e pufes", P),
        img("diamond/jogos", "Salão de jogos com mesa de sinuca", P),
        img("diamond/playground", "Playground ao ar livre com casinha e escorregador", P),
      ],
    },
    location: {
      lines: ["Praia das Toninhas,", "Ubatuba."],
      address: "Av. Caraguatatuba, s/n, Quadra D, Praia das Toninhas, Ubatuba, SP",
      mapQuery: "Av. Caraguatatuba, Praia das Toninhas, Ubatuba, SP",
      text: "As Toninhas reúnem mar para banho e para surf, quiosques com boa estrutura e acesso direto pela rodovia Rio-Santos. O centro de Ubatuba fica a cerca de 20 minutos de carro.",
      points: [
        { label: "Praia das Toninhas", value: "A poucos metros", note: "Mar para banho e para surf" },
        { label: "Praia da Enseada", value: "Cerca de 1 km", note: "A praia vizinha, de mar calmo" },
        { label: "Praia Grande", value: "Cerca de 2 km", note: "Depois do mirante, com quiosques e ciclovia" },
        { label: "Rodovia Rio-Santos", value: "Acesso direto", note: "Na altura do km 56" },
        { label: "Centro de Ubatuba", value: "Cerca de 8 km", note: "Uns 20 minutos de carro" },
      ],
    },
    progress: {
      label: "Obra retomada",
      lines: ["A obra voltou.", "E segue."],
      paragraphs: [
        "O Diamond ficou parado por um embargo administrativo. O Tribunal de Justiça de São Paulo reconheceu que o projeto foi aprovado conforme a lei e que o embargo era indevido.",
        "Com a decisão, o canteiro foi reaberto. A estrutura está de pé e o trabalho continua, etapa por etapa. Estas fotos são registros da obra, sem retoque.",
      ],
      photos: [
        img("diamond/obra-1", "Registro de obra: estrutura do Diamond Residencial vista da rua, com os cinco pavimentos concretados"),
        img("diamond/obra-2", "Registro de obra: lateral do Diamond Residencial com a serra ao fundo"),
        img("diamond/obra-3", "Registro de obra: frente do Diamond Residencial com o térreo em execução"),
      ],
    },
    specs: [
      { label: "Endereço", value: "Av. Caraguatatuba, s/n, Quadra D, Praia das Toninhas, Ubatuba, SP" },
      { label: "Construção e vendas", value: "Coli Empreendimentos" },
      { label: "Incorporação", value: "[A CONFIRMAR: incorporadora responsável]" },
      { label: "Registro de incorporação", value: "[A CONFIRMAR: número do registro]" },
      { label: "Projeto aprovado", value: "Nº 147.045, de 12/12/2018" },
      { label: "Área do terreno", value: "3.162,92 m²" },
      { label: "Área construída", value: "11.943,60 m²" },
      { label: "Torres", value: "1" },
      { label: "Pavimentos", value: "4 pavimentos tipo e 1 cobertura" },
      { label: "Apartamentos", value: "76 (17 por pavimento tipo e 8 coberturas)" },
      { label: "Vagas", value: "2 ou 3 por apartamento" },
      { label: "Projeto de arquitetura", value: "André Peres" },
    ],
    legal:
      "Perspectivas artísticas. Móveis, utensílios e equipamentos não fazem parte do memorial descritivo. O detalhamento de serviços, equipamentos e acabamentos consta no memorial descritivo. Metragens e imagens sujeitas a alterações.",
    seo: {
      title: "Diamond Residencial: apartamentos nas Toninhas, Ubatuba",
      description: "Apartamentos e coberturas de 78 a 190 m² com 2 ou 3 suítes na Praia das Toninhas, em Ubatuba. Obra retomada. Conheça o projeto.",
    },
  },
  {
    slug: "ambar",
    name: "Âmbar",
    city: "Ubatuba",
    district: "Praia das Toninhas",
    region: "Litoral Norte",
    momento: "Em obras",
    summary: "Apartamentos de 67 a 79 m² com 2 suítes ou 3 dormitórios, nas Toninhas.",
    pitch: "Sala e cozinha integradas à varanda gourmet, com lavabo em todas as plantas.",
    highlights: ["2 suítes ou 3 dormitórios", "67,45 a 79,85 m²", "Piscina e spa na cobertura"],
    cover: img("ambar/fachada", "Fachada do residencial Âmbar, com varandas brancas e detalhes em madeira", P),
    logo: { src: "/media/logos/ambar.webp", width: 900, height: 334 },
    hero: img("ambar/fachada", "Fachada do residencial Âmbar na Praia das Toninhas, em Ubatuba", P),
    heroLines: ["Âmbar"],
    concept: {
      label: "O projeto",
      lines: ["A praia como", "extensão da sala."],
      paragraphs: [
        "O Âmbar fica nas Toninhas, em Ubatuba. São 54 apartamentos em plantas compactas e bem resolvidas, de 67,45 a 79,85 m².",
        "Cozinha e sala se integram à varanda gourmet. Há opções com 2 suítes e com 1 suíte e 2 demi-suítes, todas com lavabo.",
        "Na cobertura, piscina adulto e infantil, deck molhado, spa e lounge a céu aberto, com a serra como paisagem.",
      ],
      image: img("ambar/varanda", "Varanda gourmet do Âmbar com mesa, balanço e vista para a serra", P),
    },
    facts: [
      { value: "54", label: "apartamentos" },
      { value: "67 a 79 m²", label: "área privativa" },
      { value: "2 ou 3", label: "dormitórios, com suíte e lavabo" },
      { value: "5", label: "opções de planta" },
    ],
    gallery: [
      img("ambar/piscina", "Piscina na cobertura do Âmbar com espreguiçadeiras, ombrelones e vista para a serra", P),
      img("ambar/living", "Living do Âmbar integrado à cozinha e à varanda", P),
      img("ambar/varanda", "Varanda gourmet do Âmbar com vista para a serra", P),
      img("ambar/jogos", "Salão de jogos infantil do Âmbar com mesa de pebolim", P),
    ],
    plans: {
      note: "Cinco plantas, de 67,45 a 79,85 m². Todas com lavabo e varanda gourmet integrada.",
      items: [
        { id: "67", title: "67,45 m²", area: "67,45 m²", rooms: "2 suítes e lavabo", image: img("ambar/planta-67", "Planta do apartamento de 67,45 m² do Âmbar com 2 suítes e lavabo") },
        { id: "68", title: "68,72 m²", area: "68,72 m²", rooms: "2 suítes e lavabo", image: img("ambar/planta-68", "Planta do apartamento de 68,72 m² do Âmbar com 2 suítes e lavabo") },
        { id: "73", title: "73,68 m²", area: "73,68 m²", rooms: "2 suítes e lavabo", image: img("ambar/planta-73", "Planta do apartamento de 73,68 m² do Âmbar com 2 suítes e lavabo") },
        { id: "74", title: "74,33 m²", area: "74,33 m²", rooms: "2 suítes e lavabo", image: img("ambar/planta-74", "Planta do apartamento de 74,33 m² do Âmbar com 2 suítes e lavabo") },
        { id: "79", title: "79,85 m²", area: "79,85 m²", rooms: "1 suíte, 2 demi-suítes e lavabo", image: img("ambar/planta-79", "Planta do apartamento de 79,85 m² do Âmbar com 1 suíte, 2 demi-suítes e lavabo") },
      ],
    },
    leisure: {
      lines: ["A cobertura", "é de todos."],
      text: "O lazer do Âmbar fica no alto, com sol o dia inteiro.",
      items: [
        "Piscina adulto e infantil",
        "Spa para 5 pessoas",
        "Deck molhado",
        "Lounge em terraço descoberto",
        "Salão de jogos infantil",
        "Portaria com clausura",
        "Medição individual de água, gás e energia",
        "Acessibilidade nas áreas comuns",
      ],
      images: [
        img("ambar/implantacao-cobertura", "Implantação da cobertura do Âmbar, com piscina, deck e lounge"),
        img("ambar/implantacao-terreo", "Implantação do térreo do Âmbar, com acesso e garagem"),
      ],
    },
    location: {
      lines: ["Nas Toninhas,", "perto do mar."],
      address: "Rua B, nº 114, Bairro das Toninhas, Ubatuba, SP",
      mapQuery: "Rua B, 114, Toninhas, Ubatuba, SP",
      text: "O Âmbar está no mesmo bairro do Diamond, do Ágata, do Rubi e do Safira. É uma região que a Coli conhece rua por rua.",
      points: [
        { label: "Praia das Toninhas", value: "A poucos passos", note: "Mar para banho e para surf" },
        { label: "Praia da Enseada", value: "Cerca de 1 km", note: "A praia vizinha, de mar calmo" },
        { label: "Praia Grande", value: "Cerca de 2 km", note: "Depois do mirante, com quiosques e ciclovia" },
        { label: "Rodovia Rio-Santos", value: "Acesso direto", note: "Na altura do km 56" },
        { label: "Centro de Ubatuba", value: "Cerca de 8 km", note: "Uns 20 minutos de carro" },
      ],
    },
    progress: {
      label: "Em obras",
      lines: ["Obra em", "andamento."],
      paragraphs: [
        "O Âmbar está em construção. O registro em fotos de cada etapa entra aqui assim que a equipe de obra enviar as imagens. [A CONFIRMAR: fotos atuais da obra]",
      ],
      photos: [],
    },
    specs: [
      { label: "Endereço", value: "Rua B, nº 114, Bairro das Toninhas, Ubatuba, SP" },
      { label: "Realização", value: "Coli Empreendimentos" },
      { label: "Registro de incorporação", value: "R3 da matrícula 56.028, Cartório de Registro de Imóveis de Ubatuba" },
      { label: "Projeto aprovado", value: "SAU 6834/21, Prefeitura de Ubatuba. Alvará de construção 028/22" },
      { label: "Área do terreno", value: "1.506,48 m²" },
      { label: "Área construída", value: "4.813,11 m²" },
      { label: "Apartamentos", value: "54" },
      { label: "Vagas", value: "66 no total" },
      { label: "Torres", value: "1" },
      { label: "Pavimentos", value: "5 (4 com 12 apartamentos; o 5º com 6 apartamentos e a área de lazer)" },
      { label: "Projeto de arquitetura", value: "André Peres" },
    ],
    legal:
      "Perspectivas artísticas. Móveis, utensílios e equipamentos de decoração dos apartamentos e das áreas comuns não fazem parte do memorial descritivo. Metragens e imagens sujeitas a alterações.",
    seo: {
      title: "Âmbar: apartamentos na Praia das Toninhas, Ubatuba",
      description: "Apartamentos de 67 a 79 m² com 2 suítes ou 3 dormitórios na Praia das Toninhas, em Ubatuba. Em obras. Conheça o projeto.",
    },
  },
  {
    slug: "rembrandt",
    name: "Rembrandt",
    city: "Taubaté",
    district: "Bosque Flamboyant",
    region: "Vale do Paraíba",
    momento: "Pronto para morar",
    summary: "Apartamentos de 70 a 81 m² com 2 ou 3 dormitórios e varanda gourmet, em Taubaté.",
    pitch: "Torre única de 15 pavimentos, pronta para morar, com varanda gourmet com churrasqueira nos apartamentos.",
    highlights: ["2 ou 3 dormitórios, com suíte", "70,77 a 81,84 m²", "Piscina, sauna e salão de festas"],
    cover: img("rembrandt/fachada-ceu", "Torre do residencial Rembrandt, com 15 pavimentos e faixas em tom de tijolo", P),
    logo: { src: "/media/logos/rembrandt.webp", width: 822, height: 900 },
    hero: img("rembrandt/fachada-ceu", "Torre do residencial Rembrandt, em Taubaté", P),
    video: "/media/video/rembrandt.mp4",
    heroLines: ["Rembrandt"],
    concept: {
      label: "O projeto",
      lines: ["Pronto.", "É só entrar."],
      paragraphs: [
        "O Rembrandt está concluído, em Taubaté. Uma torre de 15 pavimentos com seis apartamentos por andar e três elevadores.",
        "As plantas têm 2 ou 3 dormitórios com suíte, varanda gourmet com churrasqueira e pia, infraestrutura para ar-condicionado e medição individual de água, gás e energia.",
        "Quem visita vê o apartamento como ele é: o acabamento entregue, a vista de cada andar, o lazer funcionando.",
      ],
      image: img("rembrandt/living", "Living de apartamento do Rembrandt com sala de estar, jantar e varanda", P),
    },
    facts: [
      { value: "92", label: "apartamentos em torre única" },
      { value: "70 a 81 m²", label: "área privativa, com cobertura de 118,98 m²" },
      { value: "2 ou 3", label: "dormitórios, com suíte" },
      { value: "15", label: "pavimentos tipo e cobertura" },
    ],
    gallery: [
      img("rembrandt/piscina", "Piscina adulto e infantil do Rembrandt com deck de madeira", P),
      img("rembrandt/living", "Living do Rembrandt com sala de estar e jantar", P),
      img("rembrandt/festas", "Salão de festas do Rembrandt com mesas e bancada", P),
      img("rembrandt/playground", "Playground do Rembrandt com brinquedos e gramado", P),
    ],
    plans: {
      note: "Três plantas tipo, de 70,77 a 81,84 m², e cobertura de 118,98 m². [A CONFIRMAR: planta da cobertura]",
      items: [
        { id: "70", title: "70,77 m²", area: "70,77 m²", rooms: "2 dormitórios, 1 suíte", image: img("rembrandt/planta-70", "Planta do apartamento de 70,77 m² do Rembrandt com 2 dormitórios e 1 suíte") },
        { id: "74", title: "74,56 m²", area: "74,56 m²", rooms: "2 dormitórios, 1 suíte", image: img("rembrandt/planta-74", "Planta do apartamento de 74,56 m² do Rembrandt com 2 dormitórios e 1 suíte") },
        { id: "81", title: "81,84 m²", area: "81,84 m²", rooms: "3 dormitórios, 1 suíte", image: img("rembrandt/planta-81", "Planta do apartamento de 81,84 m² do Rembrandt com 3 dormitórios e 1 suíte") },
      ],
    },
    leisure: {
      lines: ["Lazer entregue,", "em uso."],
      text: "Áreas comuns prontas, para todas as idades.",
      items: [
        "Piscina adulto e infantil",
        "Sauna",
        "Espaço fitness",
        "Salão de festas",
        "Salão de jogos",
        "Brinquedoteca",
        "Playground",
        "Bicicletário",
        "Vagas para visitantes",
        "3 elevadores",
      ],
      images: [],
    },
    location: {
      lines: ["Taubaté,", "Vale do Paraíba."],
      address: "Rua Professor Joffre Alves Furquim, 161, Bosque Flamboyant, Barranco, Taubaté, SP",
      mapQuery: "Rua Professor Joffre Alves Furquim, 161, Taubaté, SP",
      text: "Taubaté é a cidade onde a Coli mais construiu no Vale: Des Arts, Tarsila do Amaral e as seis torres do Renaissance. O Rembrandt continua essa história.",
      points: [
        { label: "Taubaté Shopping", value: "Cerca de 400 m", note: "Lojas, cinema e restaurantes" },
        { label: "Avenida Itália", value: "Poucas quadras", note: "Padarias, restaurantes e serviços" },
        { label: "Parque Municipal Cesar Varejão", value: "Poucas quadras", note: "Área verde para caminhar" },
        { label: "Centro de Taubaté", value: "Fácil acesso", note: "Pelas avenidas do bairro" },
        { label: "Via Dutra", value: "A poucos minutos", note: "Ligação com São Paulo e o Rio" },
      ],
    },
    realPhotos: {
      lines: ["O prédio,", "como ele é."],
      text: "Registros feitos pela equipe na fase final da obra. Fotos profissionais do edifício pronto e do apartamento decorado entram em seguida. [A CONFIRMAR: fotos atuais]",
      photos: [
        img("rembrandt/foto-fachada", "Foto da torre do Rembrandt vista do térreo, na fase final da obra"),
        img("rembrandt/foto-varanda", "Foto da varanda gourmet de um apartamento do Rembrandt, com churrasqueira"),
        img("rembrandt/foto-living", "Foto do living de um apartamento do Rembrandt, com piso e pintura concluídos"),
        img("rembrandt/foto-detalhe", "Foto das varandas do Rembrandt vistas de baixo"),
      ],
    },
    specs: [
      { label: "Endereço", value: "Rua Professor Joffre Alves Furquim, 161, Bosque Flamboyant, Barranco, Taubaté, SP" },
      { label: "Realização", value: "Coli Empreendimentos" },
      { label: "Registro de incorporação", value: "Matrícula nº 143.892, Cartório de Registro de Imóveis de Taubaté" },
      { label: "Projeto aprovado", value: "Nº 7296/2017, Prefeitura de Taubaté" },
      { label: "Área do terreno", value: "1.780,00 m²" },
      { label: "Área construída", value: "10.070,66 m²" },
      { label: "Torres", value: "1" },
      { label: "Pavimentos", value: "15 pavimentos tipo e cobertura" },
      { label: "Apartamentos", value: "92 (6 por andar)" },
      { label: "Vagas", value: "1 ou 2 por apartamento" },
      { label: "Projeto de arquitetura", value: "André Peres" },
    ],
    legal:
      "Perspectivas artísticas. Móveis, utensílios e equipamentos não fazem parte do memorial descritivo. Metragens e imagens sujeitas a alterações.",
    seo: {
      title: "Rembrandt: apartamentos prontos para morar em Taubaté",
      description: "Apartamentos de 70 a 81 m² com 2 ou 3 dormitórios e varanda gourmet em Taubaté. Pronto para morar. Agende uma visita.",
    },
  },
];

export const getEmpreendimento = (slug: string) => empreendimentos.find((e) => e.slug === slug);
