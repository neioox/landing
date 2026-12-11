'use client';

import React from 'react';
import { useLang } from '@/i18n/LangProvider';

/** First stop for keyboard users: jumps past the nav to the page content. Hidden until focused. */
export default function SkipLink() {
	const { t } = useLang();
	return (
		<a className="lp-skip" href="#main">
			{t.nav.skip}
		</a>
	);
}
