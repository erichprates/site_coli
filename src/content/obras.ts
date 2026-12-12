import { img, type MediaImage } from "@/lib/media";

/**
 * Obras entregues. Fonte: portfolio de 2023 (so nomes, cidades, anos, numeros e fotos).
 * De 2008 em diante o ano e o do habite-se, conforme a relacao da Coli (dez/2026).
 * `vitrine: true` leva a obra para a selecao com foto grande. A foto e opcional.
 */
export type Regiao = "Litoral Norte" | "Vale do Paraíba" | "Sul de Minas";

export type Obra = {
  slug: string;
  name: string;
  city: string;
  region: Regiao;
  /** Ano usado para ordenar e agrupar por decada. */
  year: number;
  /** Como o ano aparece (ex.: "2014 a 2022"). */
  yearLabel?: string;
  units: number;
  /** Area construida em m², quando o portfolio informa. */
  area?: number;
  image?: MediaImage;
  vitrine?: boolean;
  /** Frase curta para a ficha da vitrine. So fatos. */
  note?: string;
};

const foto = (slug: string, name: string, city: string, render = false) =>
  img(`obras/${slug}`, `${render ? "Perspectiva da fachada" : "Fachada"} do residencial ${name}, em ${city}`, { render });

export const obras: Obra[] = [
  { slug: "rembrandt", name: "Rembrandt", city: "Taubaté", region: "Vale do Paraíba", year: 2025, units: 92, area: 10070.66, vitrine: true, image: img("rembrandt/fachada-ceu", "Perspectiva da fachada do residencial Rembrandt, em Taubaté", { render: true }), note: "92 apartamentos em torre de 15 pavimentos, em Taubaté." },
  { slug: "renaissance", name: "Renaissance", city: "Taubaté", region: "Vale do Paraíba", year: 2022, yearLabel: "2014 a 2022", units: 480, area: 94692.96, vitrine: true, image: img("obras/renaissance", "Piscina e torres do condomínio Renaissance, em Taubaté"), note: "Seis torres e 480 apartamentos. A maior obra da Coli." },
  { slug: "agata", name: "Ágata", city: "Ubatuba", region: "Litoral Norte", year: 2022, units: 68, area: 6211.61, vitrine: true, image: foto("agata", "Ágata", "Ubatuba", true), note: "68 apartamentos nas Toninhas, a poucos metros da praia." },
  { slug: "van-gogh", name: "Van Gogh", city: "Lorena", region: "Vale do Paraíba", year: 2021, units: 60, area: 5386.67, vitrine: true, image: foto("van-gogh", "Van Gogh", "Lorena", true), note: "Torre de 60 apartamentos em Lorena." },
  { slug: "rubi", name: "Rubi", city: "Ubatuba", region: "Litoral Norte", year: 2018, units: 45, area: 3780.53, vitrine: true, image: foto("rubi", "Rubi", "Ubatuba", true), note: "45 apartamentos na Praia das Toninhas." },
  { slug: "safira", name: "Safira", city: "Ubatuba", region: "Litoral Norte", year: 2017, units: 54, area: 4423.11, image: foto("safira", "Safira", "Ubatuba", true) },
  { slug: "tarsila-do-amaral", name: "Tarsila do Amaral", city: "Taubaté", region: "Vale do Paraíba", year: 2016, units: 136, area: 12864.73, vitrine: true, image: foto("tarsila", "Tarsila do Amaral", "Taubaté"), note: "136 apartamentos em torre de 17 andares, em Taubaté." },
  { slug: "portinari", name: "Portinari", city: "Cruzeiro", region: "Vale do Paraíba", year: 2015, units: 40, area: 7430.85, image: foto("portinari", "Portinari", "Cruzeiro", true) },
  { slug: "pablo-picasso", name: "Pablo Picasso", city: "Guaratinguetá", region: "Vale do Paraíba", year: 2015, units: 40, area: 14794.22, vitrine: true, image: foto("pablo-picasso", "Pablo Picasso", "Guaratinguetá", true), note: "40 apartamentos de 220 m² em Guaratinguetá." },
  { slug: "di-cavalcanti", name: "Di Cavalcanti", city: "Caçapava", region: "Vale do Paraíba", year: 2014, units: 60, area: 16118.38, image: foto("di-cavalcanti", "Di Cavalcanti", "Caçapava", true) },
  { slug: "jequitiba-ebano-marfim", name: "Mata Atlântica Jequitibá, Ébano e Marfim", city: "Ubatuba", region: "Litoral Norte", year: 2014, units: 90, area: 12105.63, image: foto("jequitiba-ebano-marfim", "Mata Atlântica Jequitibá, Ébano e Marfim", "Ubatuba", true) },
  { slug: "barao-da-mantiqueira", name: "Barão da Mantiqueira", city: "Cruzeiro", region: "Vale do Paraíba", year: 2014, units: 42, area: 10981.9, image: foto("barao-da-mantiqueira", "Barão da Mantiqueira", "Cruzeiro", true) },
  { slug: "des-arts", name: "Des Arts", city: "Taubaté", region: "Vale do Paraíba", year: 2012, yearLabel: "2011 e 2012", units: 120, area: 39228.57, vitrine: true, image: foto("des-arts", "Des Arts", "Taubaté"), note: "Três torres e 120 apartamentos em Taubaté." },
  { slug: "cedro-cerejeira", name: "Mata Atlântica Cedro e Cerejeira", city: "Ubatuba", region: "Litoral Norte", year: 2012, units: 54, area: 7386.93, image: foto("cedro-cerejeira", "Mata Atlântica Cedro e Cerejeira", "Ubatuba", true) },
  { slug: "palmeiras-imperiais", name: "Palmeiras Imperiais", city: "Lorena", region: "Vale do Paraíba", year: 2011, units: 24, area: 10282.46, image: foto("palmeiras-imperiais", "Palmeiras Imperiais", "Lorena") },
  { slug: "jeriva-jacaranda", name: "Jerivá e Jacarandá", city: "Ubatuba", region: "Litoral Norte", year: 2011, units: 72, area: 9797.97, image: foto("jeriva-jacaranda", "Jerivá e Jacarandá", "Ubatuba") },
  { slug: "pau-brasil-jatoba", name: "Mata Atlântica Pau-Brasil e Jatobá", city: "Ubatuba", region: "Litoral Norte", year: 2010, units: 54, area: 8744.29, image: foto("pau-brasil-jatoba", "Mata Atlântica Pau-Brasil e Jatobá", "Ubatuba") },
  { slug: "manaca", name: "Mata Atlântica Manacá", city: "Ubatuba", region: "Litoral Norte", year: 2009, units: 18, area: 3361.8, image: foto("manaca", "Mata Atlântica Manacá", "Ubatuba") },
  { slug: "costa-esmeralda", name: "Costa Esmeralda", city: "Ubatuba", region: "Litoral Norte", year: 2008, units: 63, vitrine: true, image: foto("costa-esmeralda", "Costa Esmeralda", "Ubatuba"), note: "63 apartamentos na Praia Grande, ao pé da serra." },
  { slug: "indianopolis", name: "Indianópolis", city: "Ubatuba", region: "Litoral Norte", year: 2006, units: 32, image: foto("indianopolis", "Indianópolis", "Ubatuba") },
  { slug: "parati", name: "Parati", city: "Itajubá", region: "Sul de Minas", year: 2006, units: 32, area: 4175.2, image: foto("parati", "Parati", "Itajubá") },
  { slug: "angra", name: "Angra", city: "Itajubá", region: "Sul de Minas", year: 2005, units: 7, area: 1298.23, image: foto("angra", "Angra", "Itajubá") },
  { slug: "imola", name: "Ímola", city: "Ubatuba", region: "Litoral Norte", year: 2002, units: 48, image: foto("imola", "Ímola", "Ubatuba") },
  { slug: "di-monaco", name: "Di Mônaco", city: "Ubatuba", region: "Litoral Norte", year: 2001, units: 24, image: foto("di-monaco", "Di Mônaco", "Ubatuba") },
  { slug: "turmalina", name: "Turmalina", city: "Ubatuba", region: "Litoral Norte", year: 2000, units: 24, image: foto("turmalina", "Turmalina", "Ubatuba") },
  { slug: "portal-das-bandeiras", name: "Portal das Bandeiras", city: "Ubatuba", region: "Litoral Norte", year: 2000, units: 32, image: foto("portal-das-bandeiras", "Portal das Bandeiras", "Ubatuba") },
  { slug: "estoril", name: "Estoril", city: "Ubatuba", region: "Litoral Norte", year: 1999, units: 24, image: foto("estoril", "Estoril", "Ubatuba") },
  { slug: "aurora", name: "Aurora", city: "Ubatuba", region: "Litoral Norte", year: 1999, units: 14, image: foto("aurora", "Aurora", "Ubatuba") },
  { slug: "adelaide", name: "Adelaide", city: "Ubatuba", region: "Litoral Norte", year: 1999, units: 24, image: foto("adelaide", "Adelaide", "Ubatuba") },
  { slug: "san-marino", name: "San Marino", city: "Ubatuba", region: "Litoral Norte", year: 1999, units: 48, image: foto("san-marino", "San Marino", "Ubatuba") },
  { slug: "interlagos", name: "Interlagos", city: "Ubatuba", region: "Litoral Norte", year: 1998, units: 32, image: foto("interlagos", "Interlagos", "Ubatuba") },
  { slug: "monte-carlo", name: "Monte Carlo", city: "Ubatuba", region: "Litoral Norte", year: 1994, units: 24, area: 1017.5, image: foto("monte-carlo", "Monte Carlo", "Ubatuba") },
  { slug: "regina", name: "Regina", city: "Ubatuba", region: "Litoral Norte", year: 1989, units: 16, image: foto("regina", "Regina", "Ubatuba"), note: "A primeira entrega da Coli." },
];

export const getObra = (slug: string) => obras.find((o) => o.slug === slug);
export const vitrine = obras.filter((o) => o.vitrine);
export const regioes: Regiao[] = ["Litoral Norte", "Vale do Paraíba", "Sul de Minas"];
export const decadaDe = (year: number) => Math.floor(year / 10) * 10;
export const totalUnidades = obras.reduce((sum, o) => sum + o.units, 0);
