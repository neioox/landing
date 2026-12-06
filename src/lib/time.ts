// Date helpers for the values on the page that grow on their own (age, time in a job).
// The site is a static export, so these run in the visitor's browser, never at build time.

import type { Lang, Localized } from '@/i18n/strings';

/** 'YYYY-MM-DD' or 'YYYY-MM' → local Date at midnight (no UTC shift). */
export function parseDate(iso: string): Date {
	const [y, m = 1, d = 1] = iso.split('-').map(Number);
	return new Date(y, m - 1, d);
}

function birthdayIn(birth: Date, year: number): Date {
	return new Date(year, birth.getMonth(), birth.getDate());
}

/** Whole years since `birth`. */
export function ageInYears(birth: Date, now: Date): number {
	const age = now.getFullYear() - birth.getFullYear();
	return now < birthdayIn(birth, now.getFullYear()) ? age - 1 : age;
}

/** Full months from `start` to `now` (at least 1). */
export function monthsSince(start: Date, now: Date): number {
	let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
	if (now.getDate() < start.getDate()) months--;
	return Math.max(1, months);
}

/** 17 → '1 yr 5 mos' (en) / '1 Jahr 5 Monate' (de) */
export function formatMonths(total: number, lang: Lang): string {
	const y = Math.floor(total / 12);
	const m = total % 12;
	const parts = [];
	if (lang === 'de') {
		if (y) parts.push(`${y} ${y === 1 ? 'Jahr' : 'Jahre'}`);
		if (m) parts.push(`${m} ${m === 1 ? 'Monat' : 'Monate'}`);
	} else {
		if (y) parts.push(`${y} yr${y === 1 ? '' : 's'}`);
		if (m) parts.push(`${m} mo${m === 1 ? '' : 's'}`);
	}
	return parts.join(' ');
}

/** Whole years since a bare year: '7+ yrs' / '7+ Jahre' */
export function formatYearsSince(year: number, now: Date, lang: Lang): string {
	const n = now.getFullYear() - year;
	return lang === 'de' ? `${n}+ Jahre` : `${n}+ yrs`;
}

// Hand-written instead of Intl, so the static HTML and the browser always agree.
const MONTHS: Localized<string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
};

/** Date → '29 Dec 2004' / '29. Dezember 2004' */
export function formatDate(d: Date, lang: Lang): string {
	const month = MONTHS[lang][d.getMonth()];
	return lang === 'de' ? `${d.getDate()}. ${month} ${d.getFullYear()}` : `${d.getDate()} ${month} ${d.getFullYear()}`;
}

/** Date → 'Jul 2025' / 'Juli 2025' */
export function formatMonthYear(d: Date, lang: Lang): string {
	return `${MONTHS[lang][d.getMonth()]} ${d.getFullYear()}`;
}

/** How long ago, short: '3d ago' / 'vor 3 T.' */
export function timeAgo(iso: string, lang: Lang): string {
	const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
	const de = lang === 'de';
	if (days < 1) return de ? 'heute' : 'today';
	if (days < 30) return de ? `vor ${days} T.` : `${days}d ago`;
	if (days < 365) return de ? `vor ${Math.floor(days / 30)} Mon.` : `${Math.floor(days / 30)}mo ago`;
	return de ? `vor ${Math.floor(days / 365)} J.` : `${Math.floor(days / 365)}y ago`;
}
