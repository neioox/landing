import type { Localized } from '@/i18n/strings';

// The page's sections, in order. Used by the nav and the progress pill.
export const SECTIONS: { id: string; label: Localized }[] = [
	{ id: 'about', label: { en: 'About', de: 'Über mich' } },
	{ id: 'journey', label: { en: 'Journey', de: 'Werdegang' } },
	{ id: 'stack', label: { en: 'Stack', de: 'Stack' } },
	{ id: 'projects', label: { en: 'Projects', de: 'Projekte' } },
	{ id: 'contact', label: { en: 'Contact', de: 'Kontakt' } },
];
