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
  | "blog-transicao";

export interface FotoMeta {
  key: FotoKey;
  fileStems: string[];
  alt: string;
}

export const fotoCatalog: Record<FotoKey, FotoMeta> = {
  "hero-mae-bebe": {
    key: "hero-mae-bebe",
    fileStems: ["hero-mae-bebe"],
    alt: "Mãe sorrindo olhando para o bebê no colo, em luz natural",
  },
  "retrato-dra": {
    key: "retrato-dra",
    fileStems: ["retrato-dra"],
    alt: "Retrato da Dra. Guaciara Fornaciari, fonoaudióloga",
  },
  "dra-atendimento": {
    key: "dra-atendimento",
    fileStems: ["dra-atendimento"],
    alt: "Dra. Guaciara Fornaciari em atendimento com mãe e bebê",
  },
  "detalhe-maos": {
    key: "detalhe-maos",
    fileStems: ["detalhe-maos"],
    alt: "Mãos de mãe acolhendo o bebê com cuidado",
  },
  "detalhe-olhar": {
    key: "detalhe-olhar",
    fileStems: ["detalhe-olhar"],
    alt: "Mãe olhando com carinho para o bebê",
  },
  gestante: {
    key: "gestante",
    fileStems: ["gestante"],
    alt: "Gestante em ambiente acolhedor, preparando-se para o nascimento",
  },
  "blog-gestacao": {
    key: "blog-gestacao",
    fileStems: ["blog-gestacao", "gestante"],
    alt: "Momento de espera e cuidado na gestação",
  },
  "blog-primeiros-dias": {
    key: "blog-primeiros-dias",
    fileStems: ["blog-primeiros-dias", "hero-mae-bebe"],
    alt: "Mãe e recém-nascido nos primeiros dias de vida",
  },
  "blog-lingua-presa": {
    key: "blog-lingua-presa",
    fileStems: ["blog-lingua-presa", "dra-atendimento"],
    alt: "Cuidado fonoaudiológico com bebê e família",
  },
  "blog-transicao": {
    key: "blog-transicao",
    fileStems: ["blog-transicao", "detalhe-maos"],
    alt: "Família acompanhando a transição alimentar do bebê",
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
  return "blog-primeiros-dias";
}

export function serviceFotoKey(waOrigem: string): FotoKey {
  const map: Record<string, FotoKey> = {
    "fono-amamentacao": "detalhe-olhar",
    "consultoria-amamentacao": "hero-mae-bebe",
    "teste-linguinha": "dra-atendimento",
    "pos-frenotomia": "dra-atendimento",
    "pre-natal-amamentacao": "gestante",
    "domiciliar-amamentacao": "hero-mae-bebe",
    "laserterapia-amamentacao": "detalhe-maos",
    "atendimento-online": "retrato-dra",
    "introducao-alimentar": "detalhe-maos",
    "linguagem-infantil": "retrato-dra",
  };
  return map[waOrigem] ?? "hero-mae-bebe";
}
