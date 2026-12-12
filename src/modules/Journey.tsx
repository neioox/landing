'use client';

import React from 'react';
import Since from '@/components/Since';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';
import { formatMonthYear, parseDate } from '@/lib/time';

/** Journey section: a vertical timeline of the CV, oldest first; the ongoing step shows a live duration.
 * Each card leads with its year as a big number. */
export default function Journey() {
	const { lang, t } = useLang();

	return (
		<>
			<h2 className="lp-h2 lp-center">{t.journey.title}</h2>
			<ol className="lp-journey">
				{site.journey.map((step, i) => (
					<li key={i} className="lp-journey__item">
						<div className="lp-card lp-journey__card">
							<p className="lp-journey__year">{step.when ?? step.since?.slice(0, 4)}</p>
							<div className="lp-journey__body">
								<div className="lp-journey__head">
									<div className="lp-journey__heading">
										{step.since && (
											<p className="lp-journey__when">
												{formatMonthYear(parseDate(step.since), lang)} – {t.journey.today} · <Since date={step.since} />
											</p>
										)}
										<h3 className="lp-journey__title">{step.title[lang]}</h3>
										<p className="lp-journey__place lp-dim">{step.place[lang]}</p>
									</div>
									<span className="lp-journey__icon" aria-hidden="true">
										<step.icon />
									</span>
								</div>
								<p className="lp-journey__text">{step.text[lang]}</p>
								<ul className="lp-tags">
									{step.tags[lang].map((tag) => (
										<li key={tag}>{tag}</li>
									))}
								</ul>
							</div>
						</div>
					</li>
				))}
			</ol>
		</>
	);
}
