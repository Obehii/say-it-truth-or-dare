import { LanguageCode } from './LanguageContext';
import en from './translations/en';
import es from './translations/es';

export type { UIStrings } from './types';

export const UI: Record<LanguageCode, import('./types').UIStrings> = { en, es };
