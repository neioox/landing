'use client';

import React from 'react';
import { site } from '@/data/site';
import Age from '@/components/Age';
import Marked from '@/components/Marked';
import Since from '@/components/Since';
import { useLang } from '@/i18n/LangProvider';
import { formatDate, parseDate } from '@/lib/time';

/** About section: a short bio next to a few quick facts. */
export default function AboutMe() {
	const { lang, t } = useLang();

	const facts: { label: string; value: React.ReactNode }[] = [
		{ label: t.about.role, value: site.role[lang] },
		{ label: t.about.age, value: <Age birthday={site.birthday} /> },
		{ label: t.about.born, value: formatDate(parseDate(site.birthday), lang) },
		{
			label: t.about.codingSince,
			value: (
				<>
					<span className="lp-num">{site.codingSince}</span> <span className="lp-dim">· <Since date={site.codingSince} /></span>
				</>
			),
		},
		{ label: t.about.speaks, value: site.speaks[lang] },
		{ label: 'GitHub', value: `@${site.githubUser}` },
	];

	return (
		<>
			<h2 className="lp-h2 lp-center">{t.about.title}</h2>
			<div className="lp-about">
				<div className="lp-about__bio">
					{site.about[lang].map((text) => (
						<p key={text}>
							<Marked text={text} />
						</p>
					))}
				</div>
				<dl className="lp-about__facts">
					{facts.map((f) => (
						<div key={f.label}>
							<dt>{f.label}</dt>
							<dd>{f.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</>
	);
}
