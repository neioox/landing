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

// useLayoutEffect warns during the static render; it only matters in the browser
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Floating glass pill at the top: logo, section links with a highlight that slides to the
 * section on screen, an EN/DE language switch and a GitHub button. Gets more solid once the page is scrolled.
 */
export default function Nav() {
	const active = useActiveSection(IDS);
	const { lang, setLang, t } = useLang();
	const reduced = useReducedMotion();
	const [scrolled, setScrolled] = useState(false);
	const links = useRef<HTMLDivElement>(null);
	const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	// move the highlight under the active link (and keep it there when the layout changes)
	useIsoLayoutEffect(() => {
		const wrap = links.current;
		if (!wrap) return;
		const place = () => {
			const el = wrap.querySelector<HTMLElement>(`a[href="#${active}"]`);
			setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
			// on phones the links scroll sideways: center the active one
			if (el && wrap.scrollWidth > wrap.clientWidth) {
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

	return (
		<nav className={`lp-nav ${scrolled ? 'is-scrolled' : ''}`}>
			<div className="lp-nav__bar">
				<a href="#top" className="lp-nav__logo">
					{site.name.toLowerCase()}
				</a>
				<div className="lp-nav__links" ref={links}>
					<span
						className={`lp-nav__pill ${pill ? 'is-on' : ''}`}
						style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
						aria-hidden="true"
					/>
					{SECTIONS.map((s) => (
						<a
							key={s.id}
							href={`#${s.id}`}
							className={active === s.id ? 'is-active' : ''}
							aria-current={active === s.id ? 'true' : undefined}
						>
							{s.label[lang]}
						</a>
					))}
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
