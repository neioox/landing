import type { IconType } from 'react-icons';
import { PiCodeDuotone, PiCubeDuotone, PiGraduationCapDuotone } from 'react-icons/pi';
import type { Localized } from '@/i18n/strings';

// Everything personal on the landing page lives here.
// Leave a link empty ('') to hide its button.
// Text the visitor reads is given as { en, de }: the page shows the one for the chosen language.

export const site = {
	name: 'Niclas',
	// Shown in the About facts.
	role: { en: 'Software Engineer', de: 'Software Engineer' } as Localized,
	// In the tagline and the About text, **words** are highlighted in bold white (Marked.tsx).
	// The sentence under the hero title: what you build, in concrete words.
	tagline: {
		en: 'I build **cloud SaaS on Azure** that runs in regulated industries.',
		de: 'Ich baue **Cloud-SaaS auf Azure**, die in regulierten Branchen läuft.',
	} as Localized,
	// Age on the page is worked out from this in the visitor's browser, so it stays current.
	birthday: '2004-12-29',
	codingSince: '2019',
	githubUser: 'neioox',
	about: {
		en: [
			"Hi, I'm Niclas, a software engineer who builds software that runs in the cloud and is **used around the world**.",
			'It started in 2019, when I **taught myself Java** just for fun so I could build my own things for Minecraft. That hobby never really stopped.',
			'In 2022 I turned it into a profession with an apprenticeship as an IT specialist for application development (Fachinformatiker für Anwendungsentwicklung), and since July 2025 I work as a software engineer on a **cloud-native SaaS platform** in the compliance recording sector, running on Azure for businesses all over the world.',
			"When I'm not coding, you'll find me exploring the latest tech trends, contributing to open source, or enjoying a good book.",
		],
		de: [
			'Hi, ich bin Niclas, ein Software Engineer, der Software baut, die in der Cloud läuft und **auf der ganzen Welt genutzt** wird.',
			'Angefangen hat alles 2019: Ich habe mir aus reinem Spaß **Java beigebracht**, um meine eigenen Sachen für Minecraft zu bauen. Dieses Hobby hat nie wirklich aufgehört.',
			'2022 habe ich es mit einer Ausbildung zum Fachinformatiker für Anwendungsentwicklung zum Beruf gemacht, und seit Juli 2025 arbeite ich als Software Engineer an einer **cloud-nativen SaaS-Plattform** im Bereich Compliance Recording, die auf Azure für Unternehmen auf der ganzen Welt läuft.',
			'Wenn ich nicht gerade code, beschäftige ich mich mit den neuesten Tech-Trends, trage zu Open Source bei oder lese ein gutes Buch.',
		],
	} as Localized<string[]>,
	// Quick facts in the About section.
	speaks: { en: 'German (native), English (fluent)', de: 'Deutsch (Muttersprache), Englisch (fließend)' } as Localized,
	// The Journey section, oldest first. `when` is shown as is; give `since` ('YYYY-MM') instead
	// for something still ongoing, and the page shows how long it has been running.
	// `icon` is a Phosphor duotone icon (react-icons/pi), shown at the right of the card heading.
	journey: [
		{
			when: '2019',
			icon: PiCubeDuotone,
			title: { en: 'Hello, World (in Minecraft)', de: 'Hello, World (in Minecraft)' },
			place: { en: 'Self-taught, just for fun', de: 'Selbst beigebracht, einfach aus Spaß' },
			text: {
				en: 'Taught myself Java, purely for fun, to build my own things for Minecraft. That is where it all started.',
				de: 'Habe mir aus reinem Spaß Java beigebracht, um meine eigenen Sachen für Minecraft zu bauen. Damit hat alles angefangen.',
			},
			tags: { en: ['Java', 'Minecraft'], de: ['Java', 'Minecraft'] },
		},
		{
			when: '2022',
			icon: PiGraduationCapDuotone,
			title: {
				en: 'Apprenticeship: IT specialist for application development',
				de: 'Ausbildung zum Fachinformatiker',
			},
			place: { en: 'Fachinformatiker für Anwendungsentwicklung', de: 'Fachrichtung Anwendungsentwicklung' },
			text: {
				en: 'Turned the hobby into a profession: software development the proper way, from requirements and design to code, testing and shipping.',
				de: 'Aus dem Hobby wurde ein Beruf: Softwareentwicklung richtig gelernt, von Anforderungen und Design über Code und Tests bis zum Release.',
			},
			tags: { en: ['Ausbildung', 'Software development'], de: ['Ausbildung', 'Softwareentwicklung'] },
		},
		{
			since: '2025-07',
			icon: PiCodeDuotone,
			title: { en: 'Software Engineer', de: 'Software Engineer' },
			place: { en: 'Cloud SaaS, used worldwide', de: 'Cloud-SaaS, weltweit im Einsatz' },
			text: {
				en: 'Working on a cloud-native SaaS platform in the compliance recording sector, running on Microsoft Azure for businesses around the world, many of them in regulated industries. Building features that have to run reliably and securely at scale, with compliance in mind from the start.',
				de: 'Ich arbeite an einer cloud-nativen SaaS-Plattform im Bereich Compliance Recording, die auf Microsoft Azure für Unternehmen auf der ganzen Welt läuft, viele davon in regulierten Branchen. Ich baue Features, die zuverlässig und sicher im großen Maßstab laufen müssen, mit Compliance von Anfang an im Blick.',
			},
			tags: {
				en: ['Azure', 'SaaS', 'Cloud-native', 'Compliance recording', 'Security'],
				de: ['Azure', 'SaaS', 'Cloud-native', 'Compliance Recording', 'Sicherheit'],
			},
		},
	] as {
		when?: string;
		since?: string;
		icon: IconType;
		title: Localized;
		place: Localized;
		text: Localized;
		tags: Localized<string[]>;
	}[],
	links: {
		github: 'https://github.com/neioox',
		email: 'neioox@protonmail.com',
		linkedin: '', // e.g. 'https://linkedin.com/in/your-handle'
		discord: 'https://discord.gg/7CQbXjBy9b',
	},
	// Where the contact form sends messages. The site is a static export, so it needs a form
	// service: create a free form on formspree.io and paste its endpoint here.
	// Left empty, the form opens the visitor's mail app instead (needs links.email).
	contactEndpoint: 'https://formspree.io/f/mzernkwk',
};

export type Site = typeof site;
