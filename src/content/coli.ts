import type { IconName } from "@/components/ui/icon-data";
import { img } from "@/lib/media";

/** Conteudo da pagina "A Coli". Manifesto e trajetoria seguem o Brandbook Coli. */
export const coli = {
  intro: {
    label: "A Coli",
    lines: ["Solidez", "em movimento."],
    lead: "Uma construtora do Vale do Paraíba e do Litoral Norte de São Paulo, com mais de 40 anos de obra entregue.",
  },
  manifesto: [
    "Há 42 anos, a Coli constrói. Prédios que seguem de pé, firmes.",
    "Mas o que levantamos vai além do concreto. E é isso que permanece.",
    "Permanece o sonho realizado de quem recebe as chaves. A conquista do primeiro apartamento. A família que faz dele um lar.",
    "Permanece o patrimônio que passa de pais para filhos, a palavra dada e a confiança de quem volta e indica.",
    "Permanecem as pessoas: quem mora, quem investe e quem levanta cada obra, do alicerce ao acabamento.",
    "Uma marca forte não se inventa. Ela se constrói, obra a obra, pessoa a pessoa.",
    "Agora, a Coli entra num novo tempo, com o mesmo alicerce e o mesmo cuidado de sempre.",
  ],
  manifestoEnd: ["Não mudamos o que somos.", "Elevamos."],
  image: img("obras/renaissance", "Piscina e torres do condomínio Renaissance, entregue pela Coli em Taubaté"),
  trajetoria: [
    { year: "1984", title: "O começo", text: "A Coli começa a construir." },
    { year: "1989", title: "Primeira entrega", text: "Residencial Regina, em Ubatuba." },
    { year: "1994 a 2007", title: "Ubatuba, prédio a prédio", text: "Doze residenciais entregues na cidade." },
    { year: "2005 e 2006", title: "Sul de Minas", text: "Angra e Parati, em Itajubá." },
    { year: "2011 a 2016", title: "Vale do Paraíba", text: "Lorena, Taubaté, Cruzeiro, Caçapava e Guaratinguetá." },
    { year: "2014 a 2020", title: "Renaissance", text: "Seis torres e 480 apartamentos em Taubaté." },
    { year: "2017 a 2021", title: "De volta ao litoral", text: "Safira, Rubi e Ágata em Ubatuba. Van Gogh em Lorena." },
    { year: "2026", title: "Nova marca", text: "O mesmo alicerce, uma nova assinatura." },
  ],
  construimos: {
    label: "Como construímos",
    lines: ["Padrão", "construtivo Coli."],
    note: "Um jeito de fazer que se repete em cada obra, do projeto à entrega das chaves.",
    items: [
      { icon: "projeto" as IconName, title: "Projeto", text: "Plantas resolvidas para o uso real: circulação curta, ventilação, varanda que funciona como sala." },
      { icon: "alvenaria" as IconName, title: "Estrutura", text: "Fundação e estrutura dimensionadas para durar. É a parte que ninguém vê e a que mais importa." },
      { icon: "nivel" as IconName, title: "Controle de qualidade", text: "Cada etapa é conferida antes da seguinte começar. Materiais nobres e acabamento superior, com fornecedores conhecidos." },
      { icon: "capacete" as IconName, title: "Equipe", text: "Gente que está na Coli há muitas obras. Experiência acumulada vira prédio bem feito." },
      { icon: "chave" as IconName, title: "Entrega", text: "Vistoria com o cliente, manual do proprietário e atendimento depois das chaves." },
      { icon: "seguranca" as IconName, title: "Certificações", text: "PBQP-H e ISO 9001. [A CONFIRMAR VIGÊNCIA]" },
    ],
  },
  proposito: {
    label: "Propósito",
    text: "Construir lugares onde a vida fica.",
  },
  valores: [
    { title: "Transparência", text: "Falamos a verdade, mesmo quando é difícil." },
    { title: "Honestidade", text: "O combinado vale. No contrato e na conversa." },
    { title: "Humildade", text: "Ouvimos quem mora, quem compra e quem constrói." },
    { title: "Simplicidade", text: "Informação clara, sem letra miúda." },
    { title: "Amizade", text: "A entrega das chaves não é o fim da relação." },
    { title: "Sustentabilidade", text: "Melhorar sem perder a essência, com respeito ao lugar." },
  ],
  responsabilidade: {
    label: "Responsabilidade",
    lines: ["Construir bem", "é respeitar o lugar."],
    paragraphs: [
      "Nossas obras ficam entre a Serra do Mar e o oceano, e em cidades onde a Coli tem vizinhos há décadas. Isso pede cuidado.",
      "Projetos aprovados conforme a lei, medição individual de água, gás e energia, e soluções que reduzem consumo no dia a dia do morador.",
      "Geramos trabalho nas cidades onde construímos e seguimos presentes depois da entrega.",
    ],
  },
};
