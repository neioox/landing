'use client';

import React, { useEffect, useRef } from 'react';
import {
	PiAsteriskDuotone,
	PiAtomDuotone,
	PiCloudDuotone,
	PiCodeSimpleDuotone,
	PiCoffeeDuotone,
	PiFileCSharpDuotone,
	PiFileCppDuotone,
	PiFileJsDuotone,
	PiFilePyDuotone,
	PiFileRsDuotone,
	PiFileTsDuotone,
	PiGithubLogoDuotone,
	PiGraphDuotone,
	PiLinuxLogoDuotone,
	PiShippingContainerDuotone,
} from 'react-icons/pi';
import { useReducedMotion } from '@/hooks/useMotion';
import { useLang } from '@/i18n/LangProvider';

type Tech = { name: string; icon: JSX.Element; color: string };

// Phosphor duotone icons, each in its brand color. Phosphor has no logo for most of these,
// so they get a fitting stand-in (Java → coffee, Docker → container, React → atom, …).
const TECH: Tech[] = [
	{ name: 'JavaScript', icon: <PiFileJsDuotone />, color: '#f7df1e' },
	{ name: 'TypeScript', icon: <PiFileTsDuotone />, color: '#3178c6' },
	{ name: 'Python', icon: <PiFilePyDuotone />, color: '#4b8bbe' },
	{ name: 'Java', icon: <PiCoffeeDuotone />, color: '#f89820' },
	{ name: 'C#', icon: <PiFileCSharpDuotone />, color: '#a179dc' },
	{ name: 'C++', icon: <PiFileCppDuotone />, color: '#659ad2' },
	{ name: 'Go', icon: <PiCodeSimpleDuotone />, color: '#00add8' },
	{ name: 'Rust', icon: <PiFileRsDuotone />, color: '#f0f0f0' },
	{ name: 'GraphQL', icon: <PiGraphDuotone />, color: '#e10098' },
	{ name: 'Azure', icon: <PiCloudDuotone />, color: '#3a96dd' },
	{ name: 'Claude', icon: <PiAsteriskDuotone />, color: '#d97757' },
	{ name: 'React', icon: <PiAtomDuotone />, color: '#61dafb' },
	{ name: 'Docker', icon: <PiShippingContainerDuotone />, color: '#2496ed' },
	{ name: 'Linux', icon: <PiLinuxLogoDuotone />, color: '#fcc624' },
	{ name: 'GitHub', icon: <PiGithubLogoDuotone />, color: '#f0f0f0' },
];

/** px per millisecond the rows drift by themselves */
const SPEED = 0.035;

/**
 * One endlessly scrolling row of pills. The items are rendered three times and the
 * scroll position is kept inside the middle copy, so it can wrap without a visible jump.
 * It drifts on its own, and can be dragged or scrolled sideways by hand.
 */
function MarqueeRow({ items, reverse = false, paused }: { items: Tech[]; reverse?: boolean; paused: boolean }) {
	const ref = useRef<HTMLDivElement>(null);
	const pausedRef = useRef(paused);
	pausedRef.current = paused;

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const copyWidth = () => el.scrollWidth / 3;

		let pos = copyWidth(); // float position; scrollLeft alone would round away slow drift
		let raf = 0;
		let last = performance.now();
		let visible = true;
		let drag: { x: number; start: number } | null = null;

		/** Keeps `pos` inside the middle copy; returns how far it jumped. */
		const wrap = () => {
			const w = copyWidth();
			let jump = 0;
			if (pos < w * 0.5) jump = w;
			else if (pos > w * 1.5) jump = -w;
			pos += jump;
			el.scrollLeft = pos;
			return jump;
		};
		wrap();

		const tick = (now: number) => {
			const dt = Math.min(50, now - last);
			last = now;
			if (!pausedRef.current && !drag) {
				pos += (reverse ? -1 : 1) * dt * SPEED;
				wrap();
			}
			raf = requestAnimationFrame(tick);
		};

		const onDown = (e: PointerEvent) => {
			drag = { x: e.clientX, start: pos };
			el.setPointerCapture(e.pointerId);
			el.classList.add('is-dragging');
		};
		const onMove = (e: PointerEvent) => {
			if (!drag) return;
			pos = drag.start - (e.clientX - drag.x);
			drag.start += wrap();
		};
		const onUp = (e: PointerEvent) => {
			drag = null;
			if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
			el.classList.remove('is-dragging');
		};
		// trackpad / shift+wheel scrolling moves scrollLeft directly: follow it
		const onScroll = () => {
			if (Math.abs(el.scrollLeft - pos) > 1) {
				pos = el.scrollLeft;
				wrap();
			}
		};

		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			cancelAnimationFrame(raf);
			if (visible) {
				last = performance.now();
				raf = requestAnimationFrame(tick);
			}
		});
		io.observe(el);
		const ro = new ResizeObserver(() => wrap());
		ro.observe(el);

		el.addEventListener('pointerdown', onDown);
		el.addEventListener('pointermove', onMove);
		el.addEventListener('pointerup', onUp);
		el.addEventListener('pointercancel', onUp);
		el.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			ro.disconnect();
			el.removeEventListener('pointerdown', onDown);
			el.removeEventListener('pointermove', onMove);
			el.removeEventListener('pointerup', onUp);
			el.removeEventListener('pointercancel', onUp);
			el.removeEventListener('scroll', onScroll);
		};
	}, [reverse, items]);

	return (
		<div className="lp-marquee" ref={ref}>
			<div className="lp-marquee__track">
				{[0, 1, 2].map((copy) =>
					items.map((t) => (
						<span className="lp-chip" key={`${copy}-${t.name}`} aria-hidden={copy !== 1}>
							<span className="lp-chip__icon" style={{ '--c': t.color } as React.CSSProperties}>
								{t.icon}
							</span>
							{t.name}
						</span>
					)),
				)}
			</div>
		</div>
	);
}

const ROW_B = [...TECH].reverse();

/** Tech stack: two rows of pills drifting in opposite directions, draggable. Still when the OS asks for less motion. */
export default function ProgrammingLangs() {
	const paused = useReducedMotion();
	const { t } = useLang();

	return (
		<div className="lp-stack">
			<h2 className="lp-h2">{t.stack.title}</h2>
			<p className="lp-lead">{t.stack.lead}</p>
			<MarqueeRow items={TECH} paused={paused} />
			<MarqueeRow items={ROW_B} reverse paused={paused} />
		</div>
	);
}
