'use client';

import React, { useEffect, useRef, useState } from 'react';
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
	PiPauseBold,
	PiPlayBold,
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
/** ms for the speed to settle halfway toward its target after a flick or a hover */
const SETTLE = 250;
/** fastest flick carried over from a drag, in px per millisecond */
const MAX_FLING = 3;

/**
 * One endlessly scrolling row of pills. The items are rendered three times and the
 * scroll position is kept inside the middle copy, so it can wrap without a visible jump.
 * It drifts on its own, and can be dragged or scrolled sideways by hand; a flick keeps its
 * speed and slows back into the drift. It eases to a stop while the pointer is over it or it
 * has keyboard focus.
 */
function MarqueeRow({ items, reverse = false, paused }: { items: Tech[]; reverse?: boolean; paused: boolean }) {
	const ref = useRef<HTMLDivElement>(null);
	const pausedRef = useRef(paused);
	pausedRef.current = paused;
	// restarts the drift loop; set by the effect below, called when `paused` turns off
	const resumeRef = useRef<() => void>(() => {});

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const copyWidth = () => el.scrollWidth / 3;

		let pos = copyWidth(); // float position; scrollLeft alone would round away slow drift
		let raf = 0;
		let last = performance.now();
		let visible = true;
		// one pointer drives a drag; a second finger is ignored so the row doesn't jump to it
		let drag: { id: number; x: number; start: number; lastX: number; lastT: number; v: number } | null = null;
		let hovered = false;
		let focused = false;
		const drift = (reverse ? -1 : 1) * SPEED;
		let vel = drift; // current speed in px/ms; eases toward drift (or 0 while held)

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

		// While hovered or focused the row eases to a stop instead of drifting; a flick
		// keeps its speed and slows down into the drift.
		const target = () => (hovered || focused ? 0 : drift);
		const moving = () =>
			visible && !pausedRef.current && !drag && (target() !== 0 || Math.abs(vel) > 0.002);

		// The loop only runs while the row moves: it stops itself when it is held still, paused
		// or off screen, and resume() starts it again.
		const tick = (now: number) => {
			if (!moving()) {
				raf = 0;
				if (target() === 0 || pausedRef.current) vel = 0;
				return;
			}
			const dt = Math.min(50, now - last);
			last = now;
			vel += (target() - vel) * (1 - Math.pow(0.5, dt / SETTLE));
			pos += vel * dt;
			wrap();
			raf = requestAnimationFrame(tick);
		};
		const resume = () => {
			if (raf || !moving()) return;
			last = performance.now();
			raf = requestAnimationFrame(tick);
		};
		resumeRef.current = resume;

		const onDown = (e: PointerEvent) => {
			if (drag) return;
			const now = performance.now();
			drag = { id: e.pointerId, x: e.clientX, start: pos, lastX: e.clientX, lastT: now, v: 0 };
			el.setPointerCapture(e.pointerId);
			el.classList.add('is-dragging');
		};
		const onMove = (e: PointerEvent) => {
			if (!drag || e.pointerId !== drag.id) return;
			pos = drag.start - (e.clientX - drag.x);
			drag.start += wrap();
			// speed of the last moves, smoothed, for the flick on release
			const now = performance.now();
			const dt = now - drag.lastT;
			if (dt > 0) drag.v = 0.7 * (-(e.clientX - drag.lastX) / dt) + 0.3 * drag.v;
			drag.lastX = e.clientX;
			drag.lastT = now;
		};
		const onUp = (e: PointerEvent) => {
			if (!drag || e.pointerId !== drag.id) return;
			// a drag that stopped before release carries no flick
			const fling = performance.now() - drag.lastT < 80 ? drag.v : 0;
			vel = pausedRef.current ? 0 : Math.max(-MAX_FLING, Math.min(MAX_FLING, fling));
			drag = null;
			if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
			el.classList.remove('is-dragging');
			resume();
		};
		// trackpad / shift+wheel scrolling moves scrollLeft directly: follow it
		const onScroll = () => {
			if (Math.abs(el.scrollLeft - pos) > 1) {
				pos = el.scrollLeft;
				wrap();
			}
		};

		const onEnter = (e: PointerEvent) => {
			if (e.pointerType === 'mouse') hovered = true;
		};
		const onLeave = () => {
			hovered = false;
			resume();
		};
		const onFocusIn = () => {
			focused = true;
		};
		const onFocusOut = () => {
			focused = false;
			resume();
		};

		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			resume();
		});
		io.observe(el);
		const ro = new ResizeObserver(() => wrap());
		ro.observe(el);

		el.addEventListener('pointerdown', onDown);
		el.addEventListener('pointermove', onMove);
		el.addEventListener('pointerup', onUp);
		el.addEventListener('pointercancel', onUp);
		el.addEventListener('scroll', onScroll, { passive: true });
		el.addEventListener('pointerenter', onEnter);
		el.addEventListener('pointerleave', onLeave);
		el.addEventListener('focusin', onFocusIn);
		el.addEventListener('focusout', onFocusOut);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			ro.disconnect();
			el.removeEventListener('pointerdown', onDown);
			el.removeEventListener('pointermove', onMove);
			el.removeEventListener('pointerup', onUp);
			el.removeEventListener('pointercancel', onUp);
			el.removeEventListener('scroll', onScroll);
			el.removeEventListener('pointerenter', onEnter);
			el.removeEventListener('pointerleave', onLeave);
			el.removeEventListener('focusin', onFocusIn);
			el.removeEventListener('focusout', onFocusOut);
		};
	}, [reverse, items]);

	useEffect(() => {
		if (!paused) resumeRef.current();
	}, [paused]);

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

/**
 * Tech stack: two rows of pills drifting in opposite directions, draggable. Still when the OS
 * asks for less motion; otherwise a pause button stops them (WCAG 2.2.2).
 */
export default function ProgrammingLangs() {
	const reduced = useReducedMotion();
	const [stopped, setStopped] = useState(false);
	const paused = reduced || stopped;
	const { t } = useLang();

	return (
		<div className="lp-stack">
			<h2 className="lp-h2 lp-center">{t.stack.title}</h2>
			<p className="lp-lead lp-center">{t.stack.lead}</p>
			<MarqueeRow items={TECH} paused={paused} />
			<MarqueeRow items={ROW_B} reverse paused={paused} />
			{!reduced && (
				<div className="lp-stack__controls">
					<button
						type="button"
						className="lp-stack__toggle"
						onClick={() => setStopped((v) => !v)}
					>
						{stopped ? <PiPlayBold aria-hidden /> : <PiPauseBold aria-hidden />}
						<span>{stopped ? t.stack.play : t.stack.pause}</span>
					</button>
				</div>
			)}
		</div>
	);
}
