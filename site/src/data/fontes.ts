export interface Fonte {
  title: string;
  url: string;
}

export const fonteCab23: Fonte = {
  title: "Ministério da Saúde. Aleitamento materno e alimentação complementar. Cadernos de Atenção Básica nº 23 (2015)",
  url: "https://bvsms.saude.gov.br/bvs/publicacoes/saude_crianca_aleitamento_materno_cab23.pdf",
};

export const fonteSbpMamas: Fonte = {
  title: "Sociedade Brasileira de Pediatria. Problemas mais frequentes com as mamas",
  url: "https://www.sbp.com.br/pediatria-para-familias/aleitamento-materno/problemas-mais-frequentes-com-as-mamas/",
};

export const fonteSbpGuia: Fonte = {
  title: "Sociedade Brasileira de Pediatria. Guia Prático de Aleitamento Materno",
  url: "https://www.sbp.com.br/fileadmin/user_upload/24585c-GPRATICO-GuiaPratico_de_AM-Atualizacao.pdf",
};

export const fonteWhoAlimentacao: Fonte = {
  title: "Organização Mundial da Saúde. Alimentação de lactentes e crianças pequenas",
  url: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding",
};

export const fonteWhoAmamentacao: Fonte = {
  title: "Organização Mundial da Saúde. Aleitamento materno",
  url: "https://www.who.int/health-topics/breastfeeding",
};

export const fonteMsNota178: Fonte = {
  title: "Ministério da Saúde. Nota Técnica Conjunta nº 178/2026: identificação, acompanhamento e notificação da anquiloglossia",
  url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2026/nota-tecnica-conjunta-no-178-2026-svsa-dgci-desf-saps-ms.pdf",
};

export const fonteMsNota52: Fonte = {
  title: "Ministério da Saúde. Nota Técnica Conjunta nº 52/2023: avaliação do frênulo lingual",
  url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2023/nota-tecnica-conjunta-no-52-2023-cacriad-cgaci-dgci-saps-ms-e-cgsb-desco-saps-ms",
};

export const fonteLei13002: Fonte = {
  title: "Lei nº 13.002/2014: avaliação do frênulo da língua em bebês",
  url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13002.htm",
};

export const fonteRblh: Fonte = {
  title: "Rede Brasileira de Bancos de Leite Humano (Fiocruz)",
  url: "https://rblh.fiocruz.br/",
};

export const fonteCaism: Fonte = {
  title: "CAISM/UNICAMP. Banco de Leite Humano",
  url: "https://www2.caism.unicamp.br/banco-de-leite-humano/",
};

export const fonteMaternidadeCampinas: Fonte = {
  title: "Maternidade de Campinas. Banco de Leite Humano",
  url: "https://maternidadedecampinas.com.br/banco-de-leite-humano/",
};

export const fonteCffa: Fonte = {
  title: "Conselho Federal de Fonoaudiologia",
  url: "https://fonoaudiologia.org.br/",
};

export const fonteMsLeiteCongelado: Fonte = {
  title: "Ministério da Saúde. Leite materno pode ser congelado: como retirar, armazenar e oferecer",
  url: "https://www.gov.br/pt-br/noticias/saude-e-vigilancia-sanitaria/2022/12/leite-materno-pode-ser-congelado-saiba-como-retirar-armazenar-e-oferecer/",
};

export const fontesClinicasPadrao = [fonteCab23, fonteSbpGuia, fonteWhoAmamentacao];
export const fontesLinguaPresa = [fonteMsNota178, fonteMsNota52, fonteLei13002];
export const fontesMamas = [fonteCab23, fonteSbpMamas];
