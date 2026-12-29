export const seoUpdated = "2026-12-17";

export const indexNowKey = "c83aca930c7414b8c755811a36deef8b";

export const serviceCatalog = [
  {
    name: "Fonoaudióloga em Amamentação em Campinas",
    href: "/fonoaudiologa-amamentacao-campinas/",
  },
  {
    name: "Consultoria de Amamentação com Fonoaudióloga em Campinas",
    href: "/consultoria-amamentacao-campinas/",
  },
  {
    name: "Teste da Linguinha em Campinas",
    href: "/teste-da-linguinha-campinas/",
  },
  {
    name: "Acompanhamento Pré e Pós-Frenotomia em Campinas",
    href: "/pos-frenotomia-campinas/",
  },
  {
    name: "Consulta Pré-Natal de Amamentação em Campinas",
    href: "/consulta-pre-natal-amamentacao-campinas/",
  },
  {
    name: "Atendimento Domiciliar em Amamentação em Campinas",
    href: "/atendimento-domiciliar-campinas/",
  },
  {
    name: "Atendimento Online em Amamentação",
    href: "/atendimento-online/",
  },
  {
    name: "Introdução Alimentar em Campinas",
    href: "/introducao-alimentar-campinas/",
  },
  {
    name: "Mentoria e Supervisão em Amamentação",
    href: "/mentoria-e-supervisao/",
  },
] as const;

export interface RelatedLink {
  href: string;
  label: string;
}

export const relatedByPath: Record<string, RelatedLink[]> = {
  "/fonoaudiologa-amamentacao-campinas/": [
    { href: "/consultoria-amamentacao-campinas/", label: "Consultoria em amamentação" },
    { href: "/teste-da-linguinha-campinas/", label: "Teste da Linguinha" },
    { href: "/blog/fonoaudiologa-amamentacao-quando-procurar/", label: "Quando procurar ajuda nos primeiros dias" },
    { href: "/blog/bebe-dorme-no-peito-nao-ganha-peso/", label: "Bebê que dorme no peito e não ganha peso" },
  ],
  "/consultoria-amamentacao-campinas/": [
    { href: "/fonoaudiologa-amamentacao-campinas/", label: "Fonoaudióloga em amamentação" },
    { href: "/blog/dor-ao-amamentar-nao-e-normal/", label: "Dor ao amamentar não é normal" },
    { href: "/blog/pega-correta-amamentacao-guia-pratico/", label: "Como saber se a pega está correta" },
    { href: "/blog/fissura-no-mamilo-causas-e-cuidados/", label: "Fissura no mamilo" },
  ],
  "/teste-da-linguinha-campinas/": [
    { href: "/pos-frenotomia-campinas/", label: "Acompanhamento pós-frenotomia" },
    { href: "/blog/teste-da-linguinha-campinas-como-funciona/", label: "Como funciona o Teste da Linguinha" },
    { href: "/blog/lingua-presa-anquiloglossia-e-amamentacao/", label: "Língua presa e amamentação" },
    { href: "/blog/bebe-estalando-a-lingua-ao-mamar/", label: "Bebê estalando a língua ao mamar" },
  ],
  "/pos-frenotomia-campinas/": [
    { href: "/teste-da-linguinha-campinas/", label: "Teste da Linguinha" },
    { href: "/para-profissionais/", label: "Canal para pediatras e odontopediatras" },
    { href: "/blog/acompanhamento-fonoaudiologico-pos-frenotomia/", label: "Reabilitação depois da frenotomia" },
  ],
  "/consulta-pre-natal-amamentacao-campinas/": [
    { href: "/guia-gestantes-amamentacao/", label: "Guia para gestantes" },
    { href: "/checklist-primeiras-72h/", label: "Checklist das primeiras 72 horas" },
    { href: "/blog/consulta-pre-natal-amamentacao-o-que-aprender/", label: "O que aprender antes do parto" },
    { href: "/blog/guia-completo-amamentacao-em-campinas/", label: "Guia de amamentação em Campinas" },
  ],
  "/atendimento-domiciliar-campinas/": [
    { href: "/consultoria-amamentacao-campinas/", label: "Consultoria presencial" },
    { href: "/regioes-atendidas-campinas/", label: "Regiões atendidas" },
    { href: "/blog/atendimento-domiciliar-amamentacao-pos-parto/", label: "Visita domiciliar no pós-parto" },
  ],
  "/atendimento-online/": [
    { href: "/consulta-pre-natal-amamentacao-campinas/", label: "Consulta pré-natal" },
    { href: "/teste-da-linguinha-campinas/", label: "Quando o exame precisa ser presencial" },
    { href: "/blog/volta-ao-trabalho-ordenha-e-amamentacao/", label: "Volta ao trabalho e ordenha" },
  ],
  "/introducao-alimentar-campinas/": [
    { href: "/linguagem-e-desenvolvimento-infantil/", label: "Linguagem e desenvolvimento infantil" },
    { href: "/blog/transicao-amamentacao-introducao-alimentar/", label: "Da amamentação à introdução alimentar" },
  ],
  "/mentoria-e-supervisao/": [
    { href: "/para-profissionais/", label: "Canal para profissionais de saúde" },
    { href: "/blog/mentoria-e-supervisao-amamentacao/", label: "Artigo sobre mentoria e supervisão" },
    { href: "/sobre-dra-guaciara/", label: "Sobre a Dra. Guaciara" },
  ],
  "/linguagem-e-desenvolvimento-infantil/": [
    { href: "/introducao-alimentar-campinas/", label: "Introdução alimentar" },
    { href: "/sobre-dra-guaciara/", label: "Sobre a Dra. Guaciara" },
  ],
};
