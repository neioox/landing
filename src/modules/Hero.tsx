'use client';

import React, { useState } from 'react';
import { useReducedMotion } from '@/hooks/useMotion';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';

export default function Hero() {
	const reduced = useReducedMotion();
	const { lang, t } = useLang();
	const [avatarFailed, setAvatarFailed] = useState(false);

	// Hover on the avatar: tilt toward the cursor (fine pointers only).
	const onOrbMove = (e: React.PointerEvent<HTMLDivElement>) => {
		if (e.pointerType !== 'mouse' || reduced) return;
		const el = e.currentTarget;
		const r = el.getBoundingClientRect();
		const x = (e.clientX - r.left) / r.width; // 0..1
		const y = (e.clientY - r.top) / r.height;
		el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
		el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
	};
	const onOrbLeave = (e: React.PointerEvent<HTMLDivElement>) => {
		const el = e.currentTarget;
		el.style.setProperty('--rx', '0deg');
		el.style.setProperty('--ry', '0deg');
	};

	// The name is cut out of the title so it can carry the accent gradient.
	const title = t.hero.title(site.name);
	const at = title.indexOf(site.name);

	return (
		<section className="lp-hero" id="top">
			<div className="lp-hero__inner">
				<div className="lp-hero__portrait">
					<div className="lp-orb" onPointerMove={onOrbMove} onPointerLeave={onOrbLeave}>
						<span className="lp-orb__ring" aria-hidden="true" />
						{avatarFailed ? (
							<span className="lp-orb__fallback" aria-hidden="true">
								{site.name[0]}
							</span>
						) : (
							// eslint-disable-next-line @next/next/no-img-element -- static export, image comes from GitHub
							<img
								className="lp-orb__avatar"
								src={`https://github.com/${site.githubUser}.png?size=640`}
								alt={t.hero.avatarAlt(site.name)}
								width={320}
								height={320}
								onError={() => setAvatarFailed(true)}
							/>
						)}
					</div>
				</div>
				<div className="lp-hero__copy">
					{/* Title, then role, roll in from below once on load (CSS: .roller / .roller__text). */}
					<h1 className="lp-hero__title roller">
						<span className="roller__text">
							{at < 0 ? (
								title
							) : (
								<>
									{title.slice(0, at)}
									<span className="lp-hero__name">{site.name}</span>
									{title.slice(at + site.name.length)}
								</>
							)}
						</span>
					</h1>
					<p className="lp-hero__role roller roller--late">
						<span className="roller__text">{site.role[lang]}</span>
					</p>
					<div className="lp-hero__cta">
						<a className="lp-btn lp-btn--solid" href="#projects">
							{t.hero.work}
						</a>
						<a className="lp-btn" href="#contact">
							{t.hero.hi}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
