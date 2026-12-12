'use client';

import React from 'react';
import { useNow } from '@/hooks/useNow';
import { useLang } from '@/i18n/LangProvider';
import { ageInYears, parseDate } from '@/lib/time';

/** Age in years, worked out in the browser so it never goes stale. */
export default function Age({ birthday }: { birthday: string }) {
	const { t } = useLang();
	const now = useNow(60_000);
	const years = ageInYears(parseDate(birthday), now);

	return (
		<>
			<span className="lp-num" suppressHydrationWarning>
				{years}
			</span>{' '}
			{t.age.years}
		</>
	);
}
