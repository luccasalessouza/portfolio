export type Language = 'pt-BR' | 'en';

export interface LocalizedText {
  'pt-BR': string;
  en: string;
}

export interface LocalizedList {
  'pt-BR': readonly string[];
  en: readonly string[];
}
