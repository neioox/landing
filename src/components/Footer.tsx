'use client';

import React from 'react';
import { site } from '@/data/site';

export default function Footer() {
	return (
		<footer className="lp-footer">
			<p>
				© {new Date().getFullYear()} {site.name}
			</p>
		</footer>
	);
}
