'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PiGithubLogoBold } from 'react-icons/pi';
import { site } from '@/data/site';
import { SECTIONS } from '@/data/sections';
import { useActiveSection, useReducedMotion } from '@/hooks/useMotion';
import { useLang } from '@/i18n/LangProvider';
import { LANGS, STRINGS } from '@/i18n/strings';

const IDS = ['top', ...SECTIONS.map((s) => s.id)];
const STRINGS_NAME = { en: STRINGS.en.langName, de: STRINGS.de.langName };

/** Fallback for browsers without `scrollend`: how long an anchor jump may keep the highlight on its target. */
const JUMP_MAX_MS = 1200;

// useLayoutEffect warns during the static render; it only matters in the browser
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Where the active link sits inside the links row, and the size of the active layer. */
type Box = { x: number; y: number; w: number; h: number; ow: number; oh: number };

/**
 * Floating glass pill at the top: logo, section links with a highlight that slides to the
 * section on screen, an EN/DE language switch and a GitHub button. Gets more solid once the page is scrolled.
 *
 * The highlight is a second copy of the links (white text on the pink → purple gradient) laid over
 * the real ones and clipped down to the active link. Moving the clip moves the highlight, so the
 * text color is right on every frame of the slide instead of fading on its own timing.
 */
export default function Nav() {
	const observed = useActiveSection(IDS);
	const { lang, setLang, t } = useLang();
	const reduced = useReducedMotion();
	const [scrolled, setScrolled] = useState(false);
	const links = useRef<HTMLDivElement>(null);
	const layer = useRef<HTMLDivElement>(null);
	const [box, setBox] = useState<Box | null>(null);
	const [on, setOn] = useState(false);
	// true for the frame the highlight reappears: it shows up in place instead of sliding in
	const [instant, setInstant] = useState(true);
	const onRef = useRef(false);
	// section an in-page link was clicked for; holds the highlight there while the page scrolls to it
	const [jump, setJump] = useState<string | null>(null);
	const active = jump ?? observed;

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	// A click on any in-page link (nav, hero buttons, logo) sends the highlight straight to its
	// section, instead of stopping at every section the smooth scroll passes on the way.
	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
			const id = a?.getAttribute('href')?.slice(1);
			if (id && IDS.includes(id)) setJump(id);
		};
		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, []);

	useEffect(() => {
		if (!jump) return;
		const release = () => setJump(null);
		const timer = window.setTimeout(release, JUMP_MAX_MS);
		window.addEventListener('scrollend', release, { once: true });
		return () => {
			window.clearTimeout(timer);
			window.removeEventListener('scrollend', release);
		};
	}, [jump]);

	// move the highlight to the active link (and keep it there when the layout changes)
	useIsoLayoutEffect(() => {
		const wrap = links.current;
		const over = layer.current;
		if (!wrap || !over) return;
		const place = () => {
			const el = wrap.querySelector<HTMLElement>(`a[href="#${active}"]`);
			if (!el) {
				// no section link is current (the hero): fade out where it is, don't shrink away
				onRef.current = false;
				setOn(false);
				return;
			}
			setInstant(!onRef.current);
			onRef.current = true;
			setOn(true);
			setBox({
				x: el.offsetLeft,
				y: el.offsetTop,
				w: el.offsetWidth,
				h: el.offsetHeight,
				ow: over.offsetWidth,
				oh: over.offsetHeight,
			});
			// on phones the links scroll sideways: center the active one
			if (wrap.scrollWidth > wrap.clientWidth) {
				wrap.scrollTo({
					left: el.offsetLeft - (wrap.clientWidth - el.offsetWidth) / 2,
					behavior: reduced ? 'auto' : 'smooth',
				});
			}
		};
		place();
		const ro = new ResizeObserver(place);
		ro.observe(wrap);
		return () => ro.disconnect();
	}, [active, lang, reduced]);

	const layerStyle: React.CSSProperties | undefined = box
		? {
				clipPath: `inset(${box.y}px ${box.ow - box.x - box.w}px ${box.oh - box.y - box.h}px ${box.x}px round 999px)`,
				backgroundSize: `${box.w}px 100%`,
				backgroundPosition: `${box.x}px 0`,
			}
		: undefined;

	return (
		<nav className={`lp-nav ${scrolled ? 'is-scrolled' : ''}`}>
			<div className="lp-nav__bar">
				<a href="#top" className="lp-nav__logo">
					{site.name.toLowerCase()}
				</a>
				<div className="lp-nav__links" ref={links}>
					{SECTIONS.map((s) => (
						<a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
							{s.label[lang]}
						</a>
					))}
					<div
						ref={layer}
						className={`lp-nav__active ${on ? 'is-on' : ''} ${instant ? 'is-instant' : ''}`}
						style={layerStyle}
						aria-hidden="true"
					>
						{SECTIONS.map((s) => (
							<span key={s.id}>{s.label[lang]}</span>
						))}
					</div>
				</div>
				<div className="lp-nav__lang" role="group" aria-label={t.nav.language}>
					{LANGS.map((l) => (
						<button
							key={l}
							type="button"
							lang={l}
							className={l === lang ? 'is-active' : ''}
							aria-pressed={l === lang}
							title={STRINGS_NAME[l]}
							onClick={() => setLang(l)}
						>
							{l.toUpperCase()}
						</button>
					))}
				</div>
				{site.links.github && (
					<a className="lp-nav__icon" href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
						<PiGithubLogoBold />
					</a>
				)}
			</div>
		</nav>
	);
}
