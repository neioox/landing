'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '@/i18n/LangProvider';

const STORAGE_KEY = 'scroll-progress';

/**
 * Scroll progress in the top right corner (desktop only, see landing.scss): a pink arc and the
 * percentage, 0 at the top of the page and 100 when it can't scroll further. Clicking it
 * collapses it into a small dot and back; the choice is saved like the language.
 *
 * It isn't in the static HTML: it shows once the saved choice is read, so a visitor who turned
 * it off never sees it flash on.
 */
export default function ScrollProgress() {
	const { t } = useLang();
	const [on, setOn] = useState<boolean | null>(null);
	const arc = useRef<SVGCircleElement>(null);
	const num = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem(STORAGE_KEY);
		} catch {
			// storage blocked: default to on
		}
		setOn(saved !== 'off');
	}, []);

	// The arc follows the scroll exactly (it shows a position, so no easing). Written straight
	// to the DOM once a frame, not through React state.
	useEffect(() => {
		if (on === null) return;
		let raf = 0;
		const update = () => {
			raf = 0;
			const root = document.documentElement;
			const max = root.scrollHeight - window.innerHeight;
			const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
			const pct = Math.round(p * 100);
			arc.current?.style.setProperty('stroke-dashoffset', String(100 - p * 100));
			if (num.current) num.current.textContent = String(pct);
		};
		const schedule = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		// the page gets taller when GitHub stats and images arrive
		const ro = new ResizeObserver(schedule);
		ro.observe(document.body);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			ro.disconnect();
		};
	}, [on]);

	if (on === null) return null;

	const toggle = () => {
		const next = !on;
		setOn(next);
		try {
			localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
		} catch {
			// storage blocked: the choice just won't be remembered
		}
	};

	return (
		<button
			type="button"
			className={`lp-progress ${on ? 'is-on' : 'is-off'}`}
			aria-label={t.progress.label}
			aria-pressed={on}
			title={on ? t.progress.hide : t.progress.show}
			onClick={toggle}
		>
			<span className="lp-progress__ring" aria-hidden="true">
				<svg viewBox="0 0 44 44">
					<circle className="lp-progress__track" cx="22" cy="22" r="16" />
					<circle
						ref={arc}
						className="lp-progress__arc"
						cx="22"
						cy="22"
						r="16"
						pathLength={100}
						transform="rotate(-90 22 22)"
					/>
				</svg>
				<span className="lp-progress__num" ref={num}>
					0
				</span>
			</span>
			<span className="lp-progress__dot" aria-hidden="true" />
		</button>
	);
}
