'use client';

import { useEffect, useState } from 'react';

/**
 * The current time, refreshed every `intervalMs`. Starts as the time of the first render,
 * so elements that print it need `suppressHydrationWarning` (the static HTML was built earlier).
 */
export function useNow(intervalMs = 1000): Date {
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		setNow(new Date());
		const id = window.setInterval(() => setNow(new Date()), intervalMs);
		return () => window.clearInterval(id);
	}, [intervalMs]);
	return now;
}
