export type ViewMode = "as_is" | "to_be";

export interface DomainMeta {
  key: string;
  ko: string;
  count: number;
  description: string;
}

export interface GlossaryTerm {
  id: string;
  domain: string;
  subdomain: string;
  term: string;
  ko: string;
  has_as_is_to_be: boolean;
  visual_archetype: string;
  leverage: "high" | "medium";
  source: string;
  tags: string[];
  related_ids: string[];
  summary: string;
  why: string;
  as_is: string;
  to_be: string;
  prompt: string;
}

export interface GlossaryData {
  meta: {
    schema_version: string;
    title: string;
    updated_at: string;
    total_terms: number;
    as_is_to_be_count: number;
    domains: DomainMeta[];
  };
  terms: GlossaryTerm[];
}
