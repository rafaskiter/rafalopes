/**
 * Tipos compartilhados do portfólio.
 * A camada de conteúdo (content/) é totalmente tipada por estes contratos,
 * o que facilita migrar para um CMS no futuro.
 */

/** Idiomas do site. O português fica na raiz; o inglês, sob /en. */
export type Locale = "pt" | "en";

/** Categorias usadas nos thumbnails flutuantes do hero e nos cards. */
export type Category =
  | "Branding"
  | "Identidade Visual"
  | "UX Design"
  | "UI Design"
  | "Websites"
  | "Games";

/** Tipo de estudo de caso — define como a página interna é narrada. */
export type CaseType =
  | "ux"
  | "branding"
  | "website"
  | "game"
  | "design-system"
  | "produto";

export type Ratio = "1/1" | "4/3" | "16/9" | "3/4" | "21/9";

/** Especificação de mídia: imagem real (src) ou placeholder gerado por seed. */
export interface Placeholder {
  /** Semente determinística — mesma seed gera sempre o mesmo visual. */
  seed: string;
  label?: string;
  ratio?: Ratio;
  category?: Category;
  /** Caminho de uma imagem real (em /public). Se ausente, usa placeholder. */
  src?: string;
  alt?: string;
  /** Ajuste da imagem real dentro da moldura. Padrão "cover". */
  fit?: "cover" | "contain";
}

export interface CaseMetric {
  value: string;
  label: string;
}

export interface CaseListItem {
  title: string;
  description?: string;
}

export type CaseBlockLayout =
  | "text"
  | "wide-media"
  | "media-grid"
  | "split"
  | "quote"
  | "metrics"
  | "list"
  | "icons"
  | "panel"
  | "palette"
  | "specimens";

/** Bloco genérico de conteúdo de um case — renderizado pelos componentes de case. */
export interface CaseBlock {
  id: string;
  eyebrow?: string;
  heading?: string;
  body?: string[];
  layout: CaseBlockLayout;
  media?: Placeholder[];
  metrics?: CaseMetric[];
  list?: CaseListItem[];
  quote?: { text: string; author?: string };
  /** Caminhos de SVGs (em /public) para o layout "icons". */
  icons?: string[];
  /** Layout "panel": cartão colorido com texto de um lado e mídia do outro. */
  panel?: {
    tone: string;
    mediaPosition?: "right" | "below";
    chips?: string[];
    /** Mostra as imagens com moldura de celular. */
    device?: boolean;
  };
  /** Layout "palette": cores da marca. */
  palette?: { name: string; hex: string; role?: string }[];
  /** Layout "specimens": amostras tipográficas. */
  specimens?: { name: string; role: string; sample: string; family: string; weight: number }[];
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: Category;
  type: CaseType;
  year: number;
  /** Resumo curto exibido no card. */
  summary: string;
  /** Subtítulo do hero da página de case. */
  intro: string;
  role: string[];
  services: string[];
  cover: Placeholder;
  /** Capa específica do card da home (deck). Se ausente, usa `cover`. */
  card?: Placeholder;
  blocks: CaseBlock[];
  /** Cor da marca usada no card grande da home (fundo). */
  color: string;
  /** Card grande na home (destaque visual). */
  featured?: boolean;
}

/** Item leve usado na galeria flutuante do hero (pode haver mais que 6). */
export interface GalleryItem {
  seed: string;
  title: string;
  category: Category;
  year: number;
  description: string;
  /** Imagem real opcional (em /public). Sem isso, usa placeholder por seed. */
  src?: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  description: string;
}

export interface EducationEntry {
  period: string;
  course: string;
  org: string;
}

export interface Certification {
  name: string;
  org: string;
  year: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
