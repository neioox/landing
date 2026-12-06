'use client';

import { useEffect, useState } from 'react';

/** True when the user asked the OS for less motion. */
export function useReducedMotion(): boolean {
	const [reduced, setReduced] = useState(false);
	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => setReduced(mq.matches);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	}, []);
	return reduced;
}

/**
 * Id of the section currently in the middle of the screen, or '' while none is.
 * Watches the elements with the given ids.
 */
export function useActiveSection(ids: string[]): string {
	const [active, setActive] = useState('');
	const key = ids.join(',');

	useEffect(() => {
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
			},
			{ rootMargin: '-45% 0px -50% 0px' },
		);
		for (const id of key.split(',')) {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		}
		return () => io.disconnect();
	}, [key]);

	return active;
}
