'use client';

import React from 'react';
import Since from '@/components/Since';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';
import { formatMonthYear, parseDate } from '@/lib/time';

/** Journey section: a vertical timeline of the CV, oldest first; the ongoing step shows a live duration.
 * Each card leads with its Phosphor icon. */
export default function Journey() {
	const { lang, t } = useLang();

	return (
		<>
			<h2 className="lp-h2 lp-center">{t.journey.title}</h2>
			<ol className="lp-journey">
				{site.journey.map((step, i) => (
					<li key={i} className="lp-journey__item">
						<div className="lp-card lp-journey__card">
							<div className="lp-journey__head">
								<span className="lp-journey__icon" aria-hidden="true">
									<step.icon />
								</span>
								<div className="lp-journey__heading">
									<p className="lp-journey__when">
										{step.since ? (
											<>
												{formatMonthYear(parseDate(step.since), lang)} – {t.journey.today}{' '}
												<span className="lp-dim">·</span>{' '}
												<span className="lp-journey__live">
													<Since date={step.since} />
												</span>
											</>
										) : (
											step.when
										)}
									</p>
									<h3 className="lp-journey__title">{step.title[lang]}</h3>
									<p className="lp-journey__place lp-dim">{step.place[lang]}</p>
								</div>
							</div>
							<p className="lp-journey__text">{step.text[lang]}</p>
							<ul className="lp-journey__tags">
								{step.tags[lang].map((tag) => (
									<li key={tag}>{tag}</li>
								))}
							</ul>
						</div>
					</li>
				))}
			</ol>
		</>
	);
}
