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

export interface BootstrapDomainMeta {
  key: string;
  ko: string;
  count: number;
  description: string;
}

export interface BootstrapTerm {
  id: string;
  collection: "bootstrap";
  domain: string;
  domain_ko: string;
  subdomain: string;
  term: string;
  ko: string;
  bespoke: boolean;
  visual_template: string;
  original: boolean;
  labels: string[];
  tags: string[];
  source: string;
  related_ids: string[];
  summary: string;
  definition: string;
  why: string;
  example: string;
  prompt: string;
}

export interface BootstrapData {
  meta: {
    schema_version: string;
    title: string;
    collection: string;
    updated_at: string;
    total_terms: number;
    bespoke_count: number;
    template_count: number;
    original_count: number;
    source: string;
    domains: BootstrapDomainMeta[];
  };
  terms: BootstrapTerm[];
}

export type CollectionKey = "all" | "uxui" | "bootstrap";

export type HubItem =
  | { collection: "uxui"; id: string; domain: string; ux: GlossaryTerm }
  | { collection: "bootstrap"; id: string; domain: string; boot: BootstrapTerm };
