export const siteConfig = {
  brandName: "Guaciara Fonoaudióloga",
  tagline: "Fonoaudiologia e Amamentação em Campinas",
  professionalName: "Dra. Guaciara Fornaciari Marcos Alexandre",
  legalName: "Guaciara Fornaciari Marcos Alexandre",
  shortName: "Dra. Guaciara Fornaciari",
  roleTitle: "Fonoaudióloga com atuação em Amamentação e Desenvolvimento Infantil",
  crfa: "CRFa 2-6112-6",
  education: "Graduada em Fonoaudiologia pela PUC-Campinas (2004)",
  experienceYears: "20+",
  personalLine: "Mãe de 3 filhos lindos • Cristã",

  domain: "https://amamentacao.doutoraescola.com.br",

  whatsappNumber: "5519994327519",
  whatsappDisplay: "(19) 99432-7519",
  phoneDisplay: "(19) 3296-3977",
  phoneSchema: "+55-19-3296-3977",
  whatsappSchema: "+55-19-99432-7519",
  email: "guaciara@doutoraescola.com.br",

  // Endereço atual no CNES (cód. 4205006). No dia da mudança de 2027, trocar só estes campos.
  address: {
    street: "Rua Expedicionário Heitor Pires Barbosa, 55",
    neighborhood: "Parque São Quirino",
    city: "Campinas",
    state: "SP",
    postalCode: "13088-330",
    country: "BR",
    cnpj: "26.945.118/0001-86",
  },

  hours: "Segunda a sexta-feira, das 8h às 18h, mediante agendamento. Encaixes prioritários para recém-nascidos.",

  googleReviews: {
    rating: "5,0",
    count: 59,
    url: "https://www.google.com/maps/search/?api=1&query=Guaciara+Instituto+de+Fonoaudiologia+Rua+Expedicionario+Heitor+Pires+Barbosa+55+Campinas",
  },

  // Coordenadas publicadas pela página oficial do Instituto no Facebook, no mesmo endereço do CNES.
  geo: {
    latitude: -22.8637,
    longitude: -47.03863,
  },

  cnes: "4205006",

  conditionalServices: {
    domiciliar: true,
    introducaoAlimentar: true,
    online: true,
  },

  analytics: {
    ga4Id: "",
    clarityId: "",
  },

  instagram: {
    fono: { url: "https://www.instagram.com/fono.campinas/", handle: "@fono.campinas", label: "Fonoaudiologia" },
    profissionais: {
      url: "https://www.instagram.com/doutoraescola/",
      handle: "@doutoraescola",
      label: "Treinamentos, mentorias e supervisão",
    },
  },

  sameAs: [
    "https://www.google.com/maps/search/?api=1&query=Guaciara+Instituto+de+Fonoaudiologia+Rua+Expedicionario+Heitor+Pires+Barbosa+55+Campinas",
    "https://www.facebook.com/105603731478821",
    "https://www.instagram.com/fono.campinas/",
  ],

  // Perfis pessoais já públicos. Doctoralia fica de fora até o endereço coincidir com o consultório atual.
  personSameAs: [
    "https://www.linkedin.com/in/guaciara-fornaciari-b38761213",
    "https://www.instagram.com/fono.campinas/",
    "https://www.instagram.com/doutoraescola/",
  ],

  campinasNeighborhoods: [
    "Cambuí",
    "Taquaral",
    "Nova Campinas",
    "Parque São Quirino",
    "Jardim Guanabara",
    "Barão Geraldo",
    "Mansões Santo Antônio",
    "Gramado",
    "Swiss Park",
    "Alphaville Campinas",
    "Parque Prado",
  ],

  rmcCities: ["Valinhos", "Vinhedo", "Paulínia", "Indaiatuba", "Sumaré", "Hortolândia"],

  maternitiesNearby: [
    "Maternidade de Campinas",
    "Hospital Vera Cruz",
    "Hospital Madre Theodora",
    "Hospital São Luiz Campinas",
  ],

  milkBanks: [
    {
      name: "Banco de Leite Humano do CAISM/UNICAMP",
      address: "Rua Alexander Fleming, 101, Cidade Universitária, Campinas - SP, 13083-881",
      phone: "(19) 99609-5879",
      url: "https://www2.caism.unicamp.br/banco-de-leite-humano/",
    },
    {
      name: "Banco de Leite Humano da Maternidade de Campinas",
      address: "Avenida Orosimbo Maia, 165, Vila Itapura, Campinas - SP, 13023-910",
      phone: "(19) 3306-6039",
      url: "https://maternidadedecampinas.com.br/banco-de-leite-humano/",
    },
  ],
} as const;

export function addressLine(): string {
  const { street, neighborhood, city, state, postalCode } = siteConfig.address;
  return `${street} — ${neighborhood}, ${city} - ${state}, ${postalCode}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mapsEmbedUrl(): string {
  const query = `${siteConfig.address.street}, ${siteConfig.address.neighborhood}, ${siteConfig.address.city}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

/** Mantém o title da aba em até 60 caracteres, com a marca quando couber. */
export function seoTitle(headline: string): string {
  const full = `${headline} | Guaciara Fonoaudióloga`;
  if ([...full].length <= 60) return full;
  const short = `${headline} | Guaciara`;
  if ([...short].length <= 60) return short;
  const suffix = " | Guaciara";
  const maxHeadline = 60 - [...suffix].length;
  const words = headline.split(" ");
  let cut = "";
  for (const word of words) {
    const next = cut ? `${cut} ${word}` : word;
    if ([...next].length > maxHeadline) break;
    cut = next;
  }
  return `${cut.replace(/[:;,]$/, "")}${suffix}`;
}
