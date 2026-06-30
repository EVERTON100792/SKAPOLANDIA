import { Service, Symptom, Review } from "./types";

export const WHATSAPP_NUMBER = "554332561074";
export const DISPLAY_PHONE = "(43) 3256-1074";
export const EMAIL = "contato@skapollandia.com.br";
export const ADDRESS = "Av. Presidente Vargas, 1420 - Centro, Rolândia - PR, 86600-000";
export const SERVICES: Service[] = [
  {
    id: "escapamento",
    name: "Escapamentos",
    description: "Substituição e reparo completo de escapamentos, abafadores e catalisadores.",
    longDescription: "Trabalhamos com escapamentos originais e esportivos. O sistema de exaustão é fundamental para o desempenho do motor, economia de combustível e redução de ruídos e emissões. Realizamos diagnósticos gratuitos e trocas rápidas de silenciosos traseiros, intermediários, catalisadores e ponteiras esportivas com solda profissional.",
    iconName: "Flame", // will map to a Lucide icon
    priceMin: 120,
    priceMax: 850,
  },
  {
    id: "freio",
    name: "Freio",
    description: "Manutenção preventiva e corretiva de discos, pastilhas, pinças e fluidos.",
    longDescription: "Sua segurança em primeiro lugar. Fazemos a revisão completa do sistema de frenagem do seu veículo, incluindo pastilhas, discos de freio, tambores, sapatas, cilindros e a sangria completa do fluido de freio utilizando equipamentos de precisão. Garantia de frenagem macia, silenciosa e eficiente.",
    iconName: "ShieldAlert",
    priceMin: 80,
    priceMax: 600,
  },
  {
    id: "suspensao",
    name: "Suspensão",
    description: "Troca de amortecedores, molas, bandejas, buchas e pivôs.",
    longDescription: "Evite instabilidade e desgaste prematuro de peças. Revisamos e substituímos amortecedores, molas helicoidais, bandejas, pivôs, barras estabilizadoras, coxins e buchas. Devolvemos ao seu carro o conforto e a estabilidade originais de fábrica.",
    iconName: "GitCommit",
    priceMin: 150,
    priceMax: 1200,
  },
  {
    id: "alinhamento",
    name: "Alinhamento",
    description: "Regulagem computadorizada de alta precisão da geometria do veículo.",
    longDescription: "Utilizamos tecnologia de alinhamento computadorizado para ajustar perfeitamente os ângulos das rodas (divergência, convergência, camber e caster). Isso evita que o veículo 'puxe' para os lados, garante uma direção leve e segura, e maximiza consideravelmente a vida útil dos seus pneus.",
    iconName: "Compass",
    priceMin: 70,
    priceMax: 150,
  },
  {
    id: "balanceamento",
    name: "Balanceamento",
    description: "Equilíbrio eletrônico do conjunto pneu/roda para eliminar vibrações.",
    longDescription: "O balanceamento distribui o peso da roda e do pneu de forma uniforme. Realizado em máquinas de alta sensibilidade, elimina aquelas vibrações irritantes no volante e na carroceria que ocorrem principalmente em velocidades mais altas, poupando os componentes de direção e suspensão do seu carro.",
    iconName: "Activity",
    priceMin: 40,
    priceMax: 120,
  }
];

export const SYMPTOMS: Symptom[] = [
  {
    id: "s1",
    name: "Carro puxando para o lado",
    description: "Ao soltar o volante momentaneamente em linha reta, o veículo desvia de trajetória.",
    matchingServiceId: "alinhamento",
    iconName: "ChevronRightSquare"
  },
  {
    id: "s2",
    name: "Volante vibrando em alta velocidade",
    description: "Uma vibração constante é sentida no volante ou no assoalho do carro em velocidades mais altas.",
    matchingServiceId: "balanceamento",
    iconName: "Activity"
  },
  {
    id: "s3",
    name: "Barulho alto ou ronco metálico embaixo do carro",
    description: "Som de sopro, batida metálica ou ronco excessivamente alto ao acelerar ou ligar o veículo.",
    matchingServiceId: "escapamento",
    iconName: "Flame"
  },
  {
    id: "s4",
    name: "Barulho agudo de metal com metal ao frear",
    description: "Assobio estridente ou sensação de metal raspando ao acionar o pedal de freio.",
    matchingServiceId: "freio",
    iconName: "ShieldAlert"
  },
  {
    id: "s5",
    name: "Batidas secas ao passar por buracos ou lombadas",
    description: "Instabilidade em curvas, balanço excessivo e barulhos do tipo 'toc-toc' na parte de baixo.",
    matchingServiceId: "suspensao",
    iconName: "GitCommit"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Roberto de Oliveira",
    carModel: "Honda Civic G10",
    rating: 5,
    text: "Atendimento de primeira! Fui fazer o alinhamento e balanceamento do meu Civic e o carro ficou perfeito, muito estável na estrada. O preço foi justo e o serviço super rápido. Recomendo muito o pessoal da Skapollandia!",
    date: "12/06/2026"
  },
  {
    id: "r2",
    author: "Juliana Santos",
    carModel: "Toyota Corolla XEi",
    rating: 5,
    text: "Fiz a troca das pastilhas e discos de freio ontem. Adorei o cuidado que tiveram em me mostrar as peças velhas desgastadas e explicar o serviço. Atendimento super transparente e confiável!",
    date: "25/05/2026"
  },
  {
    id: "r3",
    author: "Marcos Vinícius",
    carModel: "Chevrolet Onix Turbo",
    rating: 5,
    text: "Estava com um barulho insuportável no escapamento. Resolveram em menos de 1 hora com uma solda perfeita e trocaram a ponteira. Preço excelente e profissionais muito educados. Rolândia precisava de uma oficina moderna assim.",
    date: "03/05/2026"
  },
  {
    id: "r4",
    author: "Patrícia Lima",
    carModel: "Jeep Compass Longitude",
    rating: 5,
    text: "Fiz a revisão de suspensão completa e alinhamento do carro. O carro está rodando macio como se fosse novo. Eles têm ótimos equipamentos e o atendimento é excelente. Nota 10!",
    date: "14/04/2026"
  }
];
