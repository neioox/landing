import type { ComponentType } from 'react';
import type { StaticImageData } from 'next/image';
import type { IconType } from 'react-icons';
import { PiBroadcastDuotone, PiFileMagnifyingGlassDuotone } from 'react-icons/pi';
import type { Localized } from '@/i18n/strings';
import { LesgoMock } from '@/components/ProjectMocks';
import paiperShot from '@/assets/projects/paiper.webp';
import stockInsightsLogo from '@/assets/projects/stockinsightsx-logo.webp';
import stockInsightsShot from '@/assets/projects/stockinsightsx.webp';

// The main projects: the cards of the bento grid, in the order they are shown.
// - `repo` is the repository name under site.githubUser; stars, language and "updated …" are
//   fetched live from the GitHub API for it in the browser.
// - `size` is the card's place in the grid: 'wide' (the full row) or 'normal' (half of it).
//   Keep the normal ones in pairs, or a gap stays open.
// - `logo` is either an image imported from src/assets/projects/ (imported, not put in public/,
//   so Next adds the GitHub Pages basePath to its URL), or a Phosphor duotone icon (react-icons/pi).
// - `visual` is the picture on top: a drawn mockup from ProjectMocks.tsx, or a real screenshot,
//   imported from src/assets/projects/ like a logo.
// - `private` repos can't be opened by visitors and the public API has no stats for them, so
//   their card shows a "Private repo" pill instead of a source link and isn't clickable.

export type Project = {
	repo: string;
	name: string;
	size: 'wide' | 'normal';
	logo: StaticImageData | IconType;
	visual: StaticImageData | ComponentType;
	description: Localized;
	tags: string[];
	private?: boolean;
};

export const projects: Project[] = [
	{
		repo: 'Paiper',
		name: 'Paiper',
		size: 'wide',
		logo: PiFileMagnifyingGlassDuotone,
		visual: paiperShot,
		private: true,
		description: {
			en: 'A document manager with built-in AI: upload your paperwork, find it again by meaning with vector search, get streamed summaries from a local or cloud LLM and turn important dates into calendar events.',
			de: 'Eine Dokumentenverwaltung mit eingebauter KI: Unterlagen hochladen, per Vektorsuche nach Bedeutung wiederfinden, gestreamte Zusammenfassungen von einem lokalen oder Cloud-LLM bekommen und wichtige Termine in den Kalender übernehmen.',
		},
		tags: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama', 'SignalR'],
	},
	{
		repo: 'go-portscanner',
		name: 'lesgo',
		size: 'normal',
		logo: PiBroadcastDuotone,
		visual: LesgoMock,
		private: true,
		description: {
			en: 'A concurrent TCP port scanner in Go: names the service behind each open port, grabs its banner and looks up known CVEs for that product and version in the NVD.',
			de: 'Ein nebenläufiger TCP-Portscanner in Go: erkennt den Dienst hinter jedem offenen Port, liest sein Banner aus und sucht in der NVD nach bekannten CVEs für Produkt und Version.',
		},
		tags: ['Go', 'Networking', 'Security', 'CLI'],
	},
	{
		repo: 'stocky-finance',
		name: 'StockInsightsX',
		size: 'normal',
		logo: stockInsightsLogo,
		visual: stockInsightsShot,
		private: true,
		description: {
			en: 'A stock dashboard that started as a team project: price charts, key figures, news and insider trades from Yahoo Finance, plus a report written by AI agents on a local model or Azure OpenAI.',
			de: 'Ein Aktien-Dashboard, entstanden als Teamprojekt: Kursverläufe, Kennzahlen, News und Insider-Trades von Yahoo Finance, dazu ein Bericht von KI-Agenten über ein lokales Modell oder Azure OpenAI.',
		},
		tags: ['Vue', 'Python', 'FastAPI', 'Ollama', 'Azure OpenAI'],
	},
];

// "More projects": a plain list under the grid. Name, one short line, arrow.
// Leave `href` out for a private repo: the row then shows a lock and isn't a link.

export type SmallProject = { name: string; description: Localized; href?: string };

export const moreProjects: SmallProject[] = [
	{
		name: 'ClipCraze',
		description: {
			en: 'Turns Twitch clips into subtitled, vertical TikTok shorts and uploads them on a schedule.',
			de: 'Macht aus Twitch-Clips untertitelte TikTok-Shorts im Hochformat und lädt sie nach Zeitplan hoch.',
		},
		href: 'https://github.com/neioox/ClipCraze',
	},
	{
		name: 'Cooldown Enhanced',
		description: {
			en: 'Minecraft mod that shows your attack cooldown, published on Modrinth.',
			de: 'Minecraft-Mod, die deinen Angriffs-Cooldown anzeigt, veröffentlicht auf Modrinth.',
		},
		href: 'https://modrinth.com/mod/cooldown-enhanced',
	},
	{
		name: 'Random Locator',
		description: {
			en: "Picks a random restaurant near you when you can't decide.",
			de: 'Wählt ein zufälliges Restaurant in deiner Nähe, wenn du dich nicht entscheiden kannst.',
		},
		href: 'https://github.com/neioox/random-locatior',
	},
	{
		name: 'Text Analyser',
		description: {
			en: 'REST API in Clojure that finds the nouns, verbs and adjectives in a text.',
			de: 'REST-API in Clojure, die Nomen, Verben und Adjektive in einem Text findet.',
		},
	},
	{
		name: 'Nike Monitor API',
		description: {
			en: 'Flask API that returns upcoming SNKRS drops as JSON.',
			de: 'Flask-API, die kommende SNKRS-Drops als JSON liefert.',
		},
		href: 'https://github.com/neioox/NikeMonitorAPI',
	},
	{
		name: 'Image Classifier',
		description: {
			en: 'Starting point for training your own image classifier with TensorFlow Keras.',
			de: 'Basis, um einen eigenen Bildklassifikator mit TensorFlow Keras zu trainieren.',
		},
		href: 'https://github.com/neioox/PythonImageClassifierBase',
	},
];
