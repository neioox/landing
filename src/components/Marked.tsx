import React from 'react';

/** Text from site.ts where `**words**` are highlighted in bold white. */
export default function Marked({ text }: { text: string }) {
	// split() with a capture group alternates: plain, marked, plain, marked, …
	return (
		<>
			{text.split(/\*\*(.+?)\*\*/).map((part, i) =>
				i % 2 ? (
					<strong key={i} className="lp-mark">
						{part}
					</strong>
				) : (
					part
				),
			)}
		</>
	);
}
