'use client';

import React from 'react';
import { useNow } from '@/hooks/useNow';
import { useLang } from '@/i18n/LangProvider';
import { formatMonths, formatYearsSince, monthsSince, parseDate } from '@/lib/time';

/**
 * How long ago `date` was; updates itself.
 * 'YYYY-MM' → '1 yr 5 mos'. A bare year ('2019') only says which year, so it shows e.g. '7+ yrs'.
 */
export default function Since({ date }: { date: string }) {
	const { lang } = useLang();
	const now = useNow(60_000);
	const text = /^\d{4}$/.test(date)
		? formatYearsSince(Number(date), now, lang)
		: formatMonths(monthsSince(parseDate(date), now), lang);
	return <span suppressHydrationWarning>{text}</span>;
}
