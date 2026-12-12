'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FaJava } from 'react-icons/fa';
import { PiPauseBold, PiPlayBold } from 'react-icons/pi';
import {
	SiAnthropic,
	SiCplusplus,
	SiCsharp,
	SiDiscord,
	SiDocker,
	SiDotnet,
	SiExpress,
	SiFastapi,
	SiFlask,
	SiGithub,
	SiGithubactions,
	SiGo,
	SiGraphql,
	SiJavascript,
	SiLinux,
	SiMicrosoftazure,
	SiMinecraft,
	SiMongodb,
	SiNextdotjs,
	SiNodedotjs,
	SiOpenai,
	SiPostgresql,
	SiPython,
	SiPytorch,
	SiReact,
	SiRedis,
	SiRust,
	SiSpringboot,
	SiTailwindcss,
	SiTypescript,
	SiVite,
	SiVuedotjs,
} from 'react-icons/si';
import { CosmosDbIcon, OllamaIcon } from '@/components/BrandIcons';
import { useReducedMotion } from '@/hooks/useMotion';
import { useLang } from '@/i18n/LangProvider';

type Tech = { name: string; icon: JSX.Element; color: string };

// The real brand logos, each in its brand color (lightened where the brand color is too dark
// for the page): Simple Icons, Java's cup from Font Awesome, Cosmos DB and Ollama inline from
// BrandIcons.tsx. Claude uses Anthropic's mark. Two rows: languages and databases, then
// frameworks, platforms and tools.
const LANGS_AND_DATA: Tech[] = [
	{ name: 'JavaScript', icon: <SiJavascript />, color: '#f7df1e' },
	{ name: 'TypeScript', icon: <SiTypescript />, color: '#3178c6' },
	{ name: 'Python', icon: <SiPython />, color: '#4b8bbe' },
	{ name: 'Java', icon: <FaJava />, color: '#f89820' },
	{ name: 'C#', icon: <SiCsharp />, color: '#a179dc' },
	{ name: 'C++', icon: <SiCplusplus />, color: '#659ad2' },
	{ name: 'Go', icon: <SiGo />, color: '#00add8' },
	{ name: 'Rust', icon: <SiRust />, color: '#f0f0f0' },
	{ name: 'GraphQL', icon: <SiGraphql />, color: '#e10098' },
	{ name: 'PostgreSQL', icon: <SiPostgresql />, color: '#6b8fe8' },
	{ name: 'Cosmos DB', icon: <CosmosDbIcon />, color: '#4fa3e8' },
	{ name: 'MongoDB', icon: <SiMongodb />, color: '#47a248' },
	{ name: 'Redis', icon: <SiRedis />, color: '#ff4438' },
];

const TOOLS: Tech[] = [
	{ name: 'React', icon: <SiReact />, color: '#61dafb' },
	{ name: 'Next.js', icon: <SiNextdotjs />, color: '#f0f0f0' },
	{ name: 'Vue', icon: <SiVuedotjs />, color: '#4fc08d' },
	{ name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06b6d4' },
	{ name: 'Vite', icon: <SiVite />, color: '#8f95ff' },
	{ name: 'Node.js', icon: <SiNodedotjs />, color: '#5fa04e' },
	{ name: 'Express', icon: <SiExpress />, color: '#f0f0f0' },
	{ name: 'FastAPI', icon: <SiFastapi />, color: '#05a99a' },
	{ name: 'Flask', icon: <SiFlask />, color: '#f0f0f0' },
	{ name: 'Spring Boot', icon: <SiSpringboot />, color: '#6db33f' },
	{ name: '.NET', icon: <SiDotnet />, color: '#8b6cf6' },
	{ name: 'PyTorch', icon: <SiPytorch />, color: '#ee4c2c' },
	{ name: 'OpenAI', icon: <SiOpenai />, color: '#f0f0f0' },
	{ name: 'Ollama', icon: <OllamaIcon />, color: '#f0f0f0' },
	{ name: 'Claude', icon: <SiAnthropic />, color: '#d97757' },
	{ name: 'Discord bots', icon: <SiDiscord />, color: '#5865f2' },
	{ name: 'Minecraft mods', icon: <SiMinecraft />, color: '#62b47a' },
	{ name: 'Docker', icon: <SiDocker />, color: '#2496ed' },
	{ name: 'GitHub Actions', icon: <SiGithubactions />, color: '#2088ff' },
	{ name: 'Azure', icon: <SiMicrosoftazure />, color: '#3a96dd' },
	{ name: 'Linux', icon: <SiLinux />, color: '#fcc624' },
	{ name: 'GitHub', icon: <SiGithub />, color: '#f0f0f0' },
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

	function dragIcon() {
		const el = ref.current;
		if (!el) return;
		const TILT = 0.05;
	}


	return (
		<div className="lp-marquee" ref={ref}>
			<div className="lp-marquee__track">
				{[0, 1, 2].map((copy) =>
					items.map((t) => (
						<span className="lp-chip" key={`${copy}-${t.name}`} onClick={() => {dragIcon()	
						}} aria-hidden={copy !== 1}>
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
			<MarqueeRow items={LANGS_AND_DATA} paused={paused} />
			<MarqueeRow items={TOOLS} reverse paused={paused} />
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
