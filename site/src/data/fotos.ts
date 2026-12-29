import type { ImageMetadata } from "astro";

export type FotoKey =
  | "hero-mae-bebe"
  | "retrato-dra"
  | "dra-atendimento"
  | "detalhe-maos"
  | "detalhe-olhar"
  | "gestante"
  | "blog-gestacao"
  | "blog-primeiros-dias"
  | "blog-lingua-presa"
  | "blog-transicao"
  | "freio-lingua"
  | "exame-luva"
  | "mama-pega"
  | "mama-recem-nascido"
  | "leite-copo"
  | "leite-estoque"
  | "bebe-laco-rosa"
  | "bebe-vermelho"
  | "atendimento-online"
  | "introducao-alimentar"
  | "ia-amarelo"
  | "ia-pao"
  | "ia-maos"
  | "ia-maca"
  | "ia-fruta"
  | "ia-carrinho"
  | "ia-babador"
  | "ia-sorriso"
  | "mentoria-supervisao"
  | "mentoria-consultoras"
  | "mentoria-fonoaudiologas"
  | "supervisao-consultoras"
  | "supervisao-fonoaudiologas";

export interface FotoMeta {
  key: FotoKey;
  fileStems: string[];
  alt: string;
}

export const fotoCatalog: Record<FotoKey, FotoMeta> = {
  "hero-mae-bebe": {
    key: "hero-mae-bebe",
    fileStems: ["hero-mae-bebe"],
    alt: "Bebê mamando no peito, com laço rosa na cabeça",
  },
  "retrato-dra": {
    key: "retrato-dra",
    fileStems: ["retrato-dra"],
    alt: "Retrato da Dra. Guaciara Fornaciari, fonoaudióloga, em consultório",
  },
  "dra-atendimento": {
    key: "dra-atendimento",
    fileStems: ["dra-atendimento"],
    alt: "Avaliação do frênulo lingual do bebê, com a língua elevada e o freio visível",
  },
  "detalhe-maos": {
    key: "detalhe-maos",
    fileStems: ["detalhe-maos"],
    alt: "Mãe amamentando o bebê no colo",
  },
  "detalhe-olhar": {
    key: "detalhe-olhar",
    fileStems: ["detalhe-olhar"],
    alt: "Mãe amamentando o bebê, com o rosto próximo ao peito",
  },
  gestante: {
    key: "gestante",
    fileStems: ["gestante"],
    alt: "Gestante em consulta pré-natal de amamentação no consultório",
  },
  "blog-gestacao": {
    key: "blog-gestacao",
    fileStems: ["blog-gestacao", "gestante"],
    alt: "Gestante em consulta pré-natal de amamentação no consultório",
  },
  "blog-primeiros-dias": {
    key: "blog-primeiros-dias",
    fileStems: ["blog-primeiros-dias", "hero-mae-bebe"],
    alt: "Bebê mamando, com laço rosa na cabeça",
  },
  "blog-lingua-presa": {
    key: "blog-lingua-presa",
    fileStems: ["blog-lingua-presa", "dra-atendimento"],
    alt: "Detalhe do frênulo lingual do bebê durante avaliação clínica",
  },
  "freio-lingua": {
    key: "freio-lingua",
    fileStems: ["freio-lingua"],
    alt: "Ilustração comparando o freio lingual restrito antes e a mobilidade da língua depois da frenotomia",
  },
  "exame-luva": {
    key: "exame-luva",
    fileStems: ["exame-luva"],
    alt: "Mão com luva mostrando a boca do recém-nascido durante a avaliação",
  },
  "mama-pega": {
    key: "mama-pega",
    fileStems: ["mama-pega", "hero-mae-bebe"],
    alt: "Detalhe da pega do bebê durante a mamada",
  },
  "mama-recem-nascido": {
    key: "mama-recem-nascido",
    fileStems: ["mama-recem-nascido", "blog-primeiros-dias"],
    alt: "Recém-nascido mamando no peito nos primeiros dias",
  },
  "leite-copo": {
    key: "leite-copo",
    fileStems: ["leite-copo"],
    alt: "Copo com leite materno ordenhado",
  },
  "leite-estoque": {
    key: "leite-estoque",
    fileStems: ["leite-estoque"],
    alt: "Estoque de leite materno em saquinhos no refrigerador",
  },
  "blog-transicao": {
    key: "blog-transicao",
    fileStems: ["blog-transicao", "introducao-alimentar", "bebe-laco-rosa"],
    alt: "Bebê de blusa rosa levando um pedaço de fruta à boca na introdução alimentar",
  },
  "bebe-laco-rosa": {
    key: "bebe-laco-rosa",
    fileStems: ["bebe-laco-rosa"],
    alt: "Bebê de bruços com laço rosa, olhando para a câmera",
  },
  "bebe-vermelho": {
    key: "bebe-vermelho",
    fileStems: ["bebe-vermelho"],
    alt: "Bebê deitado, com blusa vermelha e laço branco",
  },
  "atendimento-online": {
    key: "atendimento-online",
    fileStems: ["atendimento-online", "retrato-dra"],
    alt: "Dra. Guaciara Fornaciari em atendimento online de fonoaudiologia",
  },
  "introducao-alimentar": {
    key: "introducao-alimentar",
    fileStems: ["introducao-alimentar"],
    alt: "Bebê de blusa rosa levando um pedaço de fruta à boca na introdução alimentar",
  },
  "ia-amarelo": {
    key: "ia-amarelo",
    fileStems: ["ia-amarelo"],
    alt: "Bebê de blusa amarela levando um pedaço de alimento à boca",
  },
  "ia-pao": {
    key: "ia-pao",
    fileStems: ["ia-pao"],
    alt: "Bebê no cadeirão segurando um pedaço de pão",
  },
  "ia-maos": {
    key: "ia-maos",
    fileStems: ["ia-maos"],
    alt: "Bebê no cadeirão levando comida à boca com as mãos",
  },
  "ia-maca": {
    key: "ia-maca",
    fileStems: ["ia-maca"],
    alt: "Bebê segurando uma maçã durante a introdução alimentar",
  },
  "ia-fruta": {
    key: "ia-fruta",
    fileStems: ["ia-fruta"],
    alt: "Bebê comendo fruta e olhando para a câmera",
  },
  "ia-carrinho": {
    key: "ia-carrinho",
    fileStems: ["ia-carrinho"],
    alt: "Bebê no carrinho segurando brócolis e um pedaço de fruta",
  },
  "ia-babador": {
    key: "ia-babador",
    fileStems: ["ia-babador"],
    alt: "Bebê de babador comendo sozinho no cadeirão",
  },
  "ia-sorriso": {
    key: "ia-sorriso",
    fileStems: ["ia-sorriso"],
    alt: "Bebê sorrindo no cadeirão, com blusa amarela",
  },
  "mentoria-supervisao": {
    key: "mentoria-supervisao",
    fileStems: ["mentoria-supervisao"],
    alt: "Dra. Guaciara Fornaciari em evento de mentoria e supervisão profissional",
  },
  "mentoria-consultoras": {
    key: "mentoria-consultoras",
    fileStems: ["mentoria-consultoras"],
    alt: "Dra. Guaciara Fornaciari apresentando conteúdo de formação profissional com microfone de cabeça",
  },
  "mentoria-fonoaudiologas": {
    key: "mentoria-fonoaudiologas",
    fileStems: ["mentoria-fonoaudiologas"],
    alt: "Dra. Guaciara Fornaciari falando ao microfone durante formação para profissionais",
  },
  "supervisao-consultoras": {
    key: "supervisao-consultoras",
    fileStems: ["supervisao-consultoras"],
    alt: "Dra. Guaciara Fornaciari conduzindo encontro de supervisão ao lado de um flip chart",
  },
  "supervisao-fonoaudiologas": {
    key: "supervisao-fonoaudiologas",
    fileStems: ["supervisao-fonoaudiologas"],
    alt: "Dra. Guaciara Fornaciari sorrindo durante encontro de supervisão com profissionais",
  },
};

const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/fotos/*.{jpg,jpeg,png,webp,avif}",
  { eager: true }
);

function stemOf(path: string): string {
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.[^.]+$/, "").toLowerCase();
}

const byStem = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  byStem.set(stemOf(path), mod.default);
}

export function resolveFoto(key: FotoKey): { meta: FotoMeta; image: ImageMetadata | null } {
  const meta = fotoCatalog[key];
  for (const stem of meta.fileStems) {
    const image = byStem.get(stem.toLowerCase());
    if (image) return { meta, image };
  }
  return { meta, image: null };
}

export function fotoOgPath(): string {
  const hero = resolveFoto("hero-mae-bebe");
  if (hero.image) return hero.image.src;
  return "/og-default.png";
}

export function categoryFotoKey(category: string): FotoKey {
  if (category === "Gestação") return "blog-gestacao";
  if (category === "Língua Presa") return "blog-lingua-presa";
  if (category === "Transição Alimentar") return "blog-transicao";
  if (category === "Mentoria e Supervisão") return "mentoria-supervisao";
  return "blog-primeiros-dias";
}

const articleFotos: Record<string, FotoKey> = {
  "pega-correta-amamentacao-guia-pratico": "mama-pega",
  "dor-ao-amamentar-nao-e-normal": "mama-recem-nascido",
  "fissura-no-mamilo-causas-e-cuidados": "detalhe-maos",
  "baixa-producao-de-leite-mito-ou-transferencia": "detalhe-olhar",
  "bebe-dorme-no-peito-nao-ganha-peso": "blog-primeiros-dias",
  "teste-da-linguinha-campinas-como-funciona": "exame-luva",
  "volta-ao-trabalho-ordenha-e-amamentacao": "leite-estoque",
};

/** Enquadramento das capas de artigo, onde a foto é cortada em formato largo. */
const articlePositions: Partial<Record<FotoKey, string>> = {
  "mama-pega": "object-[center_30%]",
  "mama-recem-nascido": "object-[center_70%]",
  "detalhe-maos": "object-[center_80%]",
  "detalhe-olhar": "object-[center_75%]",
};

export function articleFotoPosition(key: FotoKey): string | undefined {
  return articlePositions[key];
}

export function blogFotoKey(slug: string, category: string): FotoKey {
  if (articleFotos[slug]) return articleFotos[slug];
  if (slug.includes("mentoria-para-consultoras")) return "mentoria-consultoras";
  if (slug.includes("mentoria-para-fonoaudiologas")) return "mentoria-fonoaudiologas";
  if (slug.includes("supervisao-para-consultoras")) return "supervisao-consultoras";
  if (slug.includes("supervisao-para-fonoaudiologas")) return "supervisao-fonoaudiologas";
  if (slug.includes("mentoria-e-supervisao")) return "mentoria-supervisao";
  if (slug.includes("ordenha") || slug.includes("guia-completo-amamentacao")) {
    return "leite-estoque";
  }
  if (
    slug.includes("hiperlactacao") ||
    slug.includes("ingurgitamento") ||
    slug.includes("mastite") ||
    slug.includes("relactacao")
  ) {
    return "leite-copo";
  }
  if (slug.includes("transicao-amamentacao")) return "introducao-alimentar";
  if (slug.includes("prematuro")) return "bebe-laco-rosa";
  return categoryFotoKey(category);
}

export function serviceFotoKey(waOrigem: string): FotoKey {
  const map: Record<string, FotoKey> = {
    "fono-amamentacao": "detalhe-olhar",
    "consultoria-amamentacao": "mama-pega",
    "teste-linguinha": "exame-luva",
    "pos-frenotomia": "freio-lingua",
    "pre-natal-amamentacao": "gestante",
    "domiciliar-amamentacao": "mama-recem-nascido",
    "atendimento-online": "atendimento-online",
    "introducao-alimentar": "introducao-alimentar",
    "linguagem-infantil": "bebe-vermelho",
  };
  return map[waOrigem] ?? "hero-mae-bebe";
}
