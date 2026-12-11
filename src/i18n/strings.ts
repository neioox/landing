// UI text in every language the page speaks. Personal content (bio, journey, …) lives in
// src/data/site.ts as { en, de } pairs; this file holds the page's own labels and messages.

export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];

/** A value given once per language. */
export type Localized<T = string> = Record<Lang, T>;

const en = {
	langName: 'English',
	nav: { language: 'Language', skip: 'Skip to content' },
	// the scroll progress ring in the top right corner: one name, aria-pressed says whether it shows
	progress: { label: 'Scroll progress', hide: 'Hide scroll progress', show: 'Show scroll progress' },
	hero: {
		title: (name: string) => `Hey, I'm ${name}.`,
		avatarAlt: (name: string) => `${name}'s GitHub profile picture`,
		work: 'See my work',
		hi: 'Say hi',
	},
	about: {
		title: 'About me',
		role: 'Role',
		age: 'Age',
		born: 'Born',
		codingSince: 'Coding since',
		speaks: 'Speaks',
	},
	age: {
		years: (n: number) => `${n} years`,
	},
	journey: { title: 'Journey', today: 'today' },
	stack: {
		title: 'Technologies I work with',
		lead: 'The tools I reach for when I build things. Grab a row and drag it.',
		pause: 'Pause the moving rows',
		play: 'Play the moving rows',
	},
	projects: {
		title: "Things I've built",
		lead: 'A few of the things I have built for fun, for the community and to learn something new.',
		more: 'More projects',
		source: 'Source',
		private: 'Private repo',
		updated: 'updated',
		all: 'All repositories on GitHub',
	},
	contact: {
		title: "Let's build something together.",
		lead: 'Got an idea, a project or just want to talk tech? Drop me a message.',
		name: 'Name',
		email: 'Email',
		message: 'Message',
		namePlaceholder: 'Your name',
		emailPlaceholder: 'you@example.com',
		messagePlaceholder: "What's on your mind?",
		sent: 'Message sent',
		thanks: "Thanks! I'll get back to you soon.",
		another: 'Send another',
		error: "Couldn't send your message. Try again in a moment, or",
		emailMe: 'email me directly',
		errorRetry: "Couldn't send your message. Try again in a moment.",
		sending: 'Sending…',
		notSetUp: "The contact form isn't set up yet.",
		send: 'Send message',
		mailSubject: (name: string) => `Hello from ${name}`,
	},
};

export type Strings = typeof en;

const de: Strings = {
	langName: 'Deutsch',
	nav: { language: 'Sprache', skip: 'Zum Inhalt springen' },
	progress: { label: 'Scroll-Fortschritt', hide: 'Scroll-Fortschritt ausblenden', show: 'Scroll-Fortschritt einblenden' },
	hero: {
		title: (name) => `Hey, ich bin ${name}.`,
		avatarAlt: (name) => `GitHub-Profilbild von ${name}`,
		work: 'Meine Projekte',
		hi: 'Sag Hallo',
	},
	about: {
		title: 'Über mich',
		role: 'Rolle',
		age: 'Alter',
		born: 'Geboren',
		codingSince: 'Code seit',
		speaks: 'Spricht',
	},
	age: {
		years: (n) => `${n} Jahre`,
	},
	journey: { title: 'Werdegang', today: 'heute' },
	stack: {
		title: 'Technologien, mit denen ich arbeite',
		lead: 'Die Tools, zu denen ich greife, wenn ich etwas baue. Schnapp dir eine Reihe und zieh sie.',
		pause: 'Laufende Reihen anhalten',
		play: 'Laufende Reihen abspielen',
	},
	projects: {
		title: 'Was ich gebaut habe',
		lead: 'Ein paar der Dinge, die ich gebaut habe: aus Spaß, für die Community und um Neues zu lernen.',
		more: 'Weitere Projekte',
		source: 'Quellcode',
		private: 'Privates Repo',
		updated: 'aktualisiert',
		all: 'Alle Repositories auf GitHub',
	},
	contact: {
		title: 'Lass uns zusammen etwas bauen.',
		lead: 'Eine Idee, ein Projekt oder einfach Lust, über Tech zu reden? Schreib mir.',
		name: 'Name',
		email: 'E-Mail',
		message: 'Nachricht',
		namePlaceholder: 'Dein Name',
		emailPlaceholder: 'du@beispiel.de',
		messagePlaceholder: 'Was hast du auf dem Herzen?',
		sent: 'Nachricht gesendet',
		thanks: 'Danke! Ich melde mich bald bei dir.',
		another: 'Noch eine senden',
		error: 'Deine Nachricht konnte nicht gesendet werden. Versuch es gleich noch einmal, oder',
		emailMe: 'schreib mir direkt eine E-Mail',
		errorRetry: 'Deine Nachricht konnte nicht gesendet werden. Versuch es gleich noch einmal.',
		sending: 'Wird gesendet…',
		notSetUp: 'Das Kontaktformular ist noch nicht eingerichtet.',
		send: 'Nachricht senden',
		mailSubject: (name) => `Hallo von ${name}`,
	},
};

export const STRINGS: Record<Lang, Strings> = { en, de };
