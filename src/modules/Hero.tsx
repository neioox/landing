'use client';

import React, { useEffect, useRef, useState } from 'react';
import Marked from '@/components/Marked';
import { useReducedMotion } from '@/hooks/useMotion';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';

/** Tilt range in degrees: the avatar leans up to half of it with the cursor at its edge. */
const TILT = 14;
/** Spring for the tilt: stiffness and damping per second (mass 1), lightly underdamped. */
const SPRING = { stiffness: 170, damping: 18 };

export default function Hero() {
	const reduced = useReducedMotion();
	const { lang, t } = useLang();
	const [avatarFailed, setAvatarFailed] = useState(false);

	const orbRef = useRef<HTMLDivElement>(null);

	// Hover on the avatar (mouse only): it tilts toward the cursor on a spring, so the tilt
	// carries momentum and eases back when the cursor leaves. The transform is set directly on
	// the element (not through CSS variables) so only it restyles, not its children.
	useEffect(() => {
		const el = orbRef.current;
		if (!el || reduced) return;

		let center: { x: number; y: number } | null = null; // measured once per hover, not per move
		let target = { x: 0, y: 0 }; // degrees
		let angle = { x: 0, y: 0 };
		let vel = { x: 0, y: 0 };
		let raf = 0;
		let last = 0;

		const write = () => {
			el.style.transform = `perspective(700px) rotateX(${angle.x}deg) rotateY(${angle.y}deg)`;
		};
		const tick = (now: number) => {
			const dt = Math.min(0.032, (now - last) / 1000);
			last = now;
			for (const k of ['x', 'y'] as const) {
				vel[k] += (SPRING.stiffness * (target[k] - angle[k]) - SPRING.damping * vel[k]) * dt;
				angle[k] += vel[k] * dt;
			}
			const settled =
				Math.abs(target.x - angle.x) < 0.01 && Math.abs(target.y - angle.y) < 0.01 && Math.abs(vel.x) < 0.01 && Math.abs(vel.y) < 0.01;
			if (settled) {
				angle = { ...target };
				vel = { x: 0, y: 0 };
				write();
				raf = 0;
				return;
			}
			write();
			raf = requestAnimationFrame(tick);
		};
		const kick = () => {
			if (raf) return;
			last = performance.now();
			raf = requestAnimationFrame(tick);
		};

		const onMove = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse') return;
			if (!center) {
				// rotating about its middle keeps the center in place, so a tilted box measures fine
				const r = el.getBoundingClientRect();
				center = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
			}
			// untransformed size: the tilted box would shrink and wobble the math
			const x = (e.clientX - center.x) / el.offsetWidth; // -0.5..0.5
			const y = (e.clientY - center.y) / el.offsetHeight;
			target = { x: -y * TILT, y: x * TILT };
			kick();
		};
		const onLeave = () => {
			center = null;
			target = { x: 0, y: 0 };
			kick();
		};
		const onScroll = () => {
			center = null;
		};

		el.addEventListener('pointermove', onMove);
		el.addEventListener('pointerleave', onLeave);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(raf);
			el.removeEventListener('pointermove', onMove);
			el.removeEventListener('pointerleave', onLeave);
			window.removeEventListener('scroll', onScroll);
			el.style.transform = ''; // back to the resting transform in landing.scss
		};
	}, [reduced]);

	// The name is cut out of the title so it can carry the accent gradient.
	const title = t.hero.title(site.name);
	const at = title.indexOf(site.name);

	return (
		<section className="lp-hero" id="top">
			<div className="lp-hero__inner">
				<div className="lp-hero__portrait">
					<div className="lp-orb" ref={orbRef}>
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
					{/* Title, then tagline, roll in from below once on load (CSS: .roller / .roller__text). */}
					<h1 className="lp-hero__title roller">
						<span className="roller__text">
							{at < 0 ? (
								title
							) : (
								<>
									{/* the greeting takes its own line, so the name stands alone below it */}
									<span className="lp-hero__greeting">{title.slice(0, at)}</span>
									<span className="lp-hero__name">{site.name}</span>
									{title.slice(at + site.name.length)}
								</>
							)}
						</span>
					</h1>
					<p className="lp-hero__tagline roller roller--late">
						<span className="roller__text">
							<Marked text={site.tagline[lang]} />
						</span>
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
