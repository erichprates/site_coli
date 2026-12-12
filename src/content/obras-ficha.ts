import { img, type MediaImage } from "@/lib/media";

/**
 * Ficha de cada obra entregue, transcrita do portfolio de 2023 (so dados dos
 * empreendimentos). Chave = slug da obra em obras.ts. Campo ausente = o portfolio nao informa.
 */
export type Ficha = {
  address?: string;
  district?: string;
  land?: string;
  usefulArea?: string;
  towers?: string;
  floors?: string;
  perFloor?: string;
  parking?: string;
  parkingPerUnit?: string;
  types?: string;
  launch?: string;
  approval?: string;
  architect?: string;
  leisure?: string[];
  gallery?: MediaImage[];
};

const R = { render: true };

export const fichas: Record<string, Ficha> = {
  rembrandt: { address: "Rua Professor Joffre Alves Furquim, 161, Bosque Flamboyant, Barranco, Taubaté, SP", district: "Bosque Flamboyant", land: "1.780,00 m²", towers: "1", floors: "15 pavimentos tipo e cobertura", perFloor: "6", parkingPerUnit: "1 ou 2", types: "70,77 m², 74,56 m² e 81,84 m², com cobertura de 118,98 m²", approval: "Projeto aprovado nº 7296/2017. Matrícula de incorporação nº 143.892", architect: "André Peres" },
  agata: {
    address: "Rua Francisco Labate, s/n, Toninhas, Ubatuba, SP", district: "Toninhas", land: "2.292,88 m²", towers: "1", floors: "4 pavimentos tipo e cobertura", perFloor: "15 no pavimento tipo e 8 na cobertura", parking: "115", parkingPerUnit: "1 ou 2", types: "62,66 m², 63,22 m², 64,07 m² e 66,08 m²", launch: "2018", architect: "André Peres",
    gallery: [
      img("obras/agata-piscina", "Perspectiva da piscina do residencial Ágata", R),
      img("obras/agata-spa", "Perspectiva do spa do residencial Ágata", R),
      img("obras/agata-living", "Perspectiva do living de um apartamento do residencial Ágata", R),
      img("obras/agata-churrasqueira", "Perspectiva da área da churrasqueira do residencial Ágata", R),
    ],
  },
  "van-gogh": { address: "Rua General Eduardo Areco, 650, Vila Geny, Lorena, SP", district: "Vila Geny", land: "1.500,00 m²", towers: "1", floors: "15 pavimentos tipo", perFloor: "4", parking: "61", parkingPerUnit: "1", types: "75,45 m², 96,32 m² e 98,17 m²", launch: "2018", approval: "Projeto aprovado nº 1653/17. Matrícula de incorporação nº 37.946", architect: "André Peres" },
  renaissance: {
    address: "Rua dos Passos, 240, Taubaté, SP", land: "16.984,00 m²", towers: "6 (Michelangelo, Rafael, Leonardo da Vinci, Donatello, El Greco e Bellini)", floors: "20 andares tipo", perFloor: "4 (80 por torre)", parking: "960", parkingPerUnit: "2", types: "114 m² e 155 m²", launch: "2011",
    leisure: ["Parque aquático", "Piscina coberta e aquecida de 25 m", "Quadra de squash", "Quadra poliesportiva", "Academia", "Churrasqueira", "Spa", "Ateliê", "Salão de jogos", "Garage band", "Brinquedoteca", "Sauna", "Espaço beauty"],
    gallery: [
      img("obras/renaissance-torre", "Fachada da torre Michelangelo, no condomínio Renaissance"),
      img("obras/renaissance-parque", "Parque aquático do condomínio Renaissance"),
      img("obras/renaissance-living", "Living de um apartamento de 114 m² do Renaissance"),
      img("obras/renaissance-varanda", "Varanda gourmet de um apartamento do Renaissance"),
    ],
  },
  rubi: { address: "Av. Dr. Francisco Labate, 93, Praia das Toninhas, Ubatuba, SP", district: "Praia das Toninhas", land: "1.239,30 m²", towers: "1", floors: "4 andares tipo e cobertura", perFloor: "10 por andar e 5 na cobertura", parking: "45", parkingPerUnit: "1", types: "53,80 m², 57,73 m² e 64,45 m²" },
  safira: { address: "Av. Dr. Francisco Labate, 205, Praia das Toninhas, Ubatuba, SP", district: "Praia das Toninhas", land: "1.916,95 m²", towers: "1", floors: "5 andares tipo", perFloor: "6", parking: "65", parkingPerUnit: "1 e 2", types: "54,23 m² e 55,87 m²" },
  "tarsila-do-amaral": { address: "Av. José Olegário de Barros, 704, Vila Nossa Senhora das Graças, Taubaté, SP", district: "Vila Nossa Senhora das Graças", land: "2.920,00 m²", towers: "1", floors: "17 andares tipo", perFloor: "8", parking: "148", parkingPerUnit: "1", types: "49,88 m² e 64,70 m²", launch: "2013" },
  portinari: { address: "Rua Celestina Novaes, 204, Morro dos Engenheiros, Cruzeiro, SP", district: "Morro dos Engenheiros", land: "1.782,00 m²", towers: "1", floors: "10 andares tipo", perFloor: "4", parking: "87", parkingPerUnit: "2", types: "122,67 m²", launch: "2010" },
  "pablo-picasso": { address: "Avenida Gustavo Mollica, 425, Portal das Colinas, Guaratinguetá, SP", district: "Portal das Colinas", land: "2.756,72 m²", towers: "1", floors: "20 andares tipo", perFloor: "2", parking: "160", parkingPerUnit: "4", types: "220,47 m²", launch: "2010" },
  "di-cavalcanti": { address: "Ladeira São José, 65, Centro, Caçapava, SP", district: "Centro", land: "3.161,82 m²", towers: "1", floors: "15 andares tipo", perFloor: "4", parking: "150", parkingPerUnit: "2 e 3", types: "152 m²", launch: "2009" },
  "jequitiba-ebano-marfim": { address: "Rua Senador Severo Gomes, 285, Costa Esmeralda, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "3.338,58 m²", towers: "3", floors: "5 andares tipo e cobertura", perFloor: "Jequitibá: 8 por andar e 4 coberturas. Ébano: 4 por andar e 2 coberturas. Marfim: 8 por andar e 4 coberturas", parking: "110", parkingPerUnit: "1 ou 3", types: "69,5 m² e 139 m²" },
  "barao-da-mantiqueira": { address: "Rua Pastor Cícero Canuto de Lima, 381, Bairro dos Engenheiros, Cruzeiro, SP", district: "Bairro dos Engenheiros", land: "2.522,00 m²", towers: "1", floors: "21 andares tipo", perFloor: "2", parking: "102", parkingPerUnit: "2 e 3", types: "210,73 m²", launch: "2009" },
  "des-arts": { address: "Avenida Itália, 1000, Bosque Flamboyant, Taubaté, SP", district: "Bosque Flamboyant", land: "8.891,53 m²", towers: "3", floors: "20 andares tipo", perFloor: "2 (40 por torre)", parking: "412", parkingPerUnit: "3 e 4", types: "166 m² e 235 m²", launch: "2008" },
  "cedro-cerejeira": { address: "Rua Senador Severo Gomes, 257, Costa Esmeralda, Praia Grande, Ubatuba, SP", district: "Praia Grande", land: "2.102,00 m²", towers: "2", floors: "4 andares tipo e cobertura", perFloor: "Cedro: 4 por andar e 2 coberturas. Cerejeira: 8 por andar e 4 coberturas", parking: "66", parkingPerUnit: "1 e 3", types: "66,50 m² e 71,00 m²" },
  "palmeiras-imperiais": { address: "Rua Osvaldo Aranha, 791, Vila Zélia, Lorena, SP", district: "Vila Zélia", land: "2.250,00 m²", towers: "1", floors: "12 andares tipo", perFloor: "2", parking: "96", parkingPerUnit: "4", types: "280 m²" },
  "jeriva-jacaranda": { address: "Rua Senador Severo Gomes, 201, Praia Grande, Ubatuba, SP", district: "Praia Grande", land: "2.804,07 m²", towers: "2", floors: "4 andares tipo e cobertura", perFloor: "8 por andar e 4 na cobertura", parking: "88", parkingPerUnit: "1 e 3", types: "69,50 m² e 72,97 m²" },
  "pau-brasil-jatoba": { address: "Rua Senador Severo Gomes, 173, Praia Grande, Ubatuba, SP", district: "Praia Grande", land: "2.350,28 m²", towers: "2", floors: "4 andares tipo e cobertura", perFloor: "6 por andar e 3 na cobertura", parking: "98", parkingPerUnit: "1, 2 e 3", types: "57,62 m², 88,25 m² e 101,92 m²" },
  manaca: { address: "Rua Senador Severo Gomes, 101, Praia Grande, Ubatuba, SP", district: "Praia Grande", land: "1.094,79 m²", towers: "1", floors: "4 andares tipo e cobertura", perFloor: "4", parking: "38", parkingPerUnit: "2 e 3", types: "88,25 m²" },
  "costa-esmeralda": { address: "Av. Marginal, 2.270, Praia Grande, Ubatuba, SP", district: "Praia Grande", land: "5.283,72 m²", towers: "3", floors: "4 andares tipo e cobertura", perFloor: "4 e 6 por andar, 2 e 3 na cobertura", parking: "227", parkingPerUnit: "3 e 6", types: "129,26 m², 138,50 m² e 147,75 m²" },
  indianopolis: { address: "Rua Dona Henriqueta Gomes, Praia Grande, Ubatuba, SP", district: "Praia Grande", towers: "1", floors: "4 andares tipo", perFloor: "8", parking: "32", parkingPerUnit: "1", types: "61,23 m²" },
  parati: { address: "Rua Juscelino Kubitschek, Itajubá, MG", towers: "1", floors: "8 andares tipo", perFloor: "4", parking: "32", parkingPerUnit: "1", types: "259 m²" },
  angra: { address: "Rua Juscelino Kubitschek, Itajubá, MG", towers: "1", floors: "3 pavimentos e cobertura", perFloor: "2", parking: "8", parkingPerUnit: "1 e 2", types: "112 m²" },
  imola: { address: "Rua João Ramalho, 269, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "1.677,50 m²", towers: "1", floors: "4 andares tipo", parking: "48", parkingPerUnit: "1", types: "55,40 m²" },
  "di-monaco": { address: "Av. Atlântica, 50, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "7.209,22 m²", towers: "1", floors: "3 andares tipo", perFloor: "6", parkingPerUnit: "2 e 3", types: "204,41 m² e 208,33 m²" },
  turmalina: { address: "Rua Robillard Maragny, Quadra E, Praia do Itaguá, Ubatuba, SP", district: "Praia do Itaguá", usefulArea: "942,62 m²", towers: "1", floors: "3 andares tipo e cobertura duplex", perFloor: "6", parkingPerUnit: "1 e 2", types: "57,90 m², 60,86 m², 61,80 m², 81,06 m², 85,20 m² e 86,52 m²" },
  "portal-das-bandeiras": { address: "Rua João Ramalho, 215, Praia Grande, Ubatuba, SP", district: "Praia Grande", towers: "2", floors: "4 andares tipo", perFloor: "8", parking: "32", parkingPerUnit: "1" },
  estoril: { address: "Rua Anhanguera, 132, Jardim Anchieta, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "900,00 m²", floors: "4 andares tipo", perFloor: "6", parking: "24", parkingPerUnit: "1", types: "67,93 m² e 128,08 m²" },
  aurora: { address: "Bairro do Itaguá, Ubatuba, SP", district: "Itaguá", towers: "1", types: "100,36 m² e 166,75 m²" },
  adelaide: { address: "Rua João Ramalho, 196, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "900,00 m²", towers: "1", perFloor: "8", parking: "24", parkingPerUnit: "1", types: "67,93 m² e 128,01 m²" },
  "san-marino": { address: "Rua Anhanguera, 176, Jardim Anchieta, Praia Grande, Ubatuba, SP", district: "Praia Grande", towers: "3", floors: "4 andares tipo e cobertura duplex", perFloor: "4", parking: "48", parkingPerUnit: "1", types: "70 m² e 108 m²" },
  interlagos: { address: "Rua Andorinhas do Mar, 462, Praia Grande, Ubatuba, SP", district: "Praia Grande", usefulArea: "1.496,00 m²", towers: "2", floors: "3 andares tipo e duplex", parking: "32", parkingPerUnit: "1", types: "66 m²" },
  "monte-carlo": { address: "Rua Anhanguera, 111, Praia Grande, Ubatuba, SP", district: "Praia Grande", towers: "2", floors: "4 andares tipo", perFloor: "8", parking: "24", parkingPerUnit: "1", types: "57,38 a 65,57 m² e 106,89 a 114,33 m²" },
  regina: { address: "Av. Borba Gato, 162, Jardim Anchieta, Praia Grande, Ubatuba, SP", district: "Praia Grande", towers: "1", parking: "16", parkingPerUnit: "1" },
};
