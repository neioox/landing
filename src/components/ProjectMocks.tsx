'use client';

import React from 'react';
import { PiCalendarPlusBold, PiFileTextBold, PiMagnifyingGlassBold } from 'react-icons/pi';
import type { Localized } from '@/i18n/strings';
import { useLang } from '@/i18n/LangProvider';

// Drawn stand-ins for screenshots of the main projects, one per project (src/data/projects.ts).
// They show what each app really does, with made-up content. Decoration only: ProjectCard hides
// them from screen readers, and the card's text says the same in words.

const PAIPER: Localized<{ query: string; docs: string[]; heading: string; summary: string; event: string }> = {
	en: {
		query: 'when can I cancel my lease?',
		docs: ['Lease agreement.pdf', 'Utility bill 2025.pdf', 'Handover notes.pdf'],
		heading: 'Summary',
		summary: 'Open-ended lease with a notice period of three months. Notice has to be given in writing.',
		event: 'Give notice by 31 Mar',
	},
	de: {
		query: 'wann kann ich meine Wohnung kündigen?',
		docs: ['Mietvertrag.pdf', 'Nebenkosten 2025.pdf', 'Übergabeprotokoll.pdf'],
		heading: 'Zusammenfassung',
		summary: 'Unbefristeter Mietvertrag mit drei Monaten Kündigungsfrist. Die Kündigung muss schriftlich erfolgen.',
		event: 'Kündigen bis 31. März',
	},
};
const SCORES = ['0.91', '0.64', '0.58'];

/** Search by meaning on the left, the streamed summary and a found date on the right. */
export function PaiperMock() {
	const { lang } = useLang();
	const c = PAIPER[lang];
	return (
		<div className="mock mock-paiper">
			<div className="mock-paiper__search">
				<PiMagnifyingGlassBold /> {c.query}
			</div>
			<div className="mock-paiper__cols">
				<ul className="mock-paiper__docs">
					{c.docs.map((doc, i) => (
						<li key={doc} className={i === 0 ? 'is-hit' : ''}>
							<PiFileTextBold />
							<span>{doc}</span>
							<b>{SCORES[i]}</b>
						</li>
					))}
				</ul>
				<div className="mock-paiper__sum">
					<b>{c.heading}</b>
					<p>
						{c.summary}
						<i />
					</p>
					<span className="mock-paiper__event">
						<PiCalendarPlusBold /> {c.event}
					</span>
				</div>
			</div>
		</div>
	);
}

/** A streamer at their desk, 160×90. The phone shows the same scene through a narrower viewBox. */
function Scene({ viewBox, children }: { viewBox: string; children?: React.ReactNode }) {
	return (
		<svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice">
			<rect width="160" height="90" fill="#221a3a" />
			<rect x="10" y="12" width="34" height="3" rx="1" fill="#3b2d63" />
			<rect x="13" y="4" width="5" height="8" fill="#5b3fa0" />
			<rect x="20" y="6" width="4" height="6" fill="#ff4d8d" opacity=".7" />
			<rect x="27" y="3" width="6" height="9" fill="#44337a" />
			<rect x="124" y="10" width="26" height="18" rx="2" fill="#3b2d63" />
			<circle cx="137" cy="19" r="5" fill="#9b5cff" opacity=".7" />
			{/* chair, body, neck */}
			<rect x="72" y="36" width="42" height="60" rx="12" fill="#15102a" />
			<path d="M64 90c1-19 12-27 29-27s28 8 29 27z" fill="#9b5cff" />
			<rect x="88" y="52" width="10" height="14" rx="5" fill="#d99a7c" />
			{/* head, hair, headset */}
			<ellipse cx="93" cy="42" rx="12" ry="14" fill="#f0b394" />
			<path d="M80 41c-1-13 5-18 13-18s14 5 13 18c-2-7-5-9-13-9s-11 2-13 9z" fill="#3a2230" />
			<path d="M79 42c0-28 28-28 28 0" fill="none" stroke="#0e0b18" strokeWidth="3" />
			<rect x="76" y="38" width="6" height="12" rx="3" fill="#ff4d8d" />
			<rect x="104" y="38" width="6" height="12" rx="3" fill="#ff4d8d" />
			<circle cx="88.5" cy="42" r="1.3" fill="#2a1822" />
			<circle cx="97.5" cy="42" r="1.3" fill="#2a1822" />
			<ellipse cx="93" cy="49.5" rx="3" ry="2.4" fill="#7a2e3c" />
			{/* desk and monitor glow */}
			<rect x="0" y="82" width="160" height="8" fill="#0f0b1c" />
			<rect x="18" y="50" width="38" height="26" rx="2" fill="#0f0b1c" />
			<rect x="20" y="52" width="34" height="22" rx="1" fill="#5b3fa0" />
			{children}
		</svg>
	);
}

const CLIP: Localized<{ source: string; line: [string, string]; upload: string }> = {
	en: { source: 'Twitch clip', line: ['wait, did that', 'actually work?'], upload: 'Upload 6:00 pm' },
	de: { source: 'Twitch-Clip', line: ['warte, hat das', 'echt geklappt?'], upload: 'Upload 18:00' },
};

/** The wide clip with the crop found by face detection, and the vertical short it turns into. */
export function ClipCrazeMock() {
	const { lang } = useLang();
	const c = CLIP[lang];
	return (
		<div className="mock-clip">
			<div className="mock-clip__wide">
				<Scene viewBox="0 0 160 90">
					<path d="M0 0h160v90H0zM67.7 0v90h50.6V0z" fillRule="evenodd" fill="#0a0a0a" opacity=".6" />
					<rect x="68.2" y=".5" width="49.6" height="89" fill="none" stroke="#ff4d8d" strokeDasharray="4 3" />
					<rect x="75" y="22" width="36" height="36" rx="2" fill="none" stroke="#fff" strokeWidth=".8" />
				</Scene>
				<span>{c.source} 16:9</span>
			</div>
			<div className="mock-clip__phone">
				<Scene viewBox="67.7 0 50.6 90" />
				<p>
					{c.line[0]}
					<br />
					<b>{c.line[1]}</b>
				</p>
				<span>{c.upload}</span>
			</div>
		</div>
	);
}

/**
 * A real `-cve` scan of a local OpenSSH, line for line as the program prints it. Long CVE
 * descriptions run out at the card's edge.
 */
export function LesgoMock() {
	return (
		<pre className="mock mock-term">
			<span className="is-cmd">$ ./lesgo -host localhost -cve</span>
			{'\n'}welcome to my test port scanner
			{'\n'}Maximum port to scan: 65535
			{'\n'}Resolved IP address for localhost: ::1
			{'\n'}Port <b>22</b> is open (ssh)
			{'\n'}  service: OpenSSH 9.6p1
			{'\n'}  CVEs: 29 known, showing 5 worst
			{'\n'}    <em>CVE-2024-6387     8.1 HIGH</em>     A security regression (CVE-2006-5051) was discovered
			{'\n'}    <em>CVE-2026-123158   8.1 HIGH</em>     sshd in OpenSSH before 10.6p2 on Linux, when musl
			{'\n'}    <em>CVE-2026-60002    7.7 HIGH</em>     ssh in OpenSSH before 10.4 can have a use-after-free
			{'\n'}    <em>CVE-2026-35385    7.5 HIGH</em>     In OpenSSH before 10.3, a file downloaded by scp may
			{'\n'}    <em>CVE-2025-26465    6.8 MEDIUM</em>   A vulnerability was found in OpenSSH when the
			{'\n'}  | SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
			{'\n'}Port scanning completed.
		</pre>
	);
}
