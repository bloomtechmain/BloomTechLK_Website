// Shape of the legal documents (Privacy Policy, Terms and Conditions)
export type LegalInline = string | { t: string; b?: 1; href?: string };

export type LegalBlock =
  | { k: 'h2'; text: string; id: string }
  | { k: 'h3'; text: string }
  | { k: 'p'; c: LegalInline[] }
  | { k: 'ul' | 'ol'; items: LegalInline[][]; start?: number }
  | { k: 'table'; head: string[]; rows: string[][] };

export interface LegalDoc {
  title: string;
  intro: LegalInline[][];
  meta: LegalInline[];
  blocks: LegalBlock[];
}
