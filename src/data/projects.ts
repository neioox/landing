import type { StaticImageData } from 'next/image';
import type { IconType } from 'react-icons';
import {
	PiBrainDuotone,
	PiBroadcastDuotone,
	PiDiceFiveDuotone,
	PiFileMagnifyingGlassDuotone,
	PiFootprintsDuotone,
	PiHighlighterDuotone,
	PiSwordDuotone,
} from 'react-icons/pi';
import type { Localized } from '@/i18n/strings';
import clipcraze from '@/assets/projects/clipcraze.webp';
import stocky from '@/assets/projects/stocky.webp';

// The projects on the page, in the order they are shown.
// - `repo` is the repository name under site.githubUser; stars, language and "updated …" are
//   fetched live from the GitHub API for it in the browser.
// - `logo` is either an image imported from src/assets/projects/ (imported, not put in public/,
//   so Next adds the GitHub Pages basePath to its URL), or a Phosphor duotone icon (react-icons/pi)
//   filled with the red → purple gradient.
// - `featured` projects get the big cards at the top; the rest go in the compact grid below.
// - `links` are extra buttons next to "Source"; leave the list out if there are none.
// - `private` repos can't be opened by visitors and the public API has no stats for them, so
//   their card shows a "Private repo" pill instead of a source link and isn't clickable.

export type ProjectLink = { label: Localized; href: string };

export type Project = {
	repo: string;
	name: string;
	logo: StaticImageData | IconType;
	description: Localized;
	tags: string[];
	featured?: boolean;
	private?: boolean;
	links?: ProjectLink[];
};

export const projects: Project[] = [
	{
		repo: 'Paiper',
		name: 'Paiper',
		logo: PiFileMagnifyingGlassDuotone,
		featured: true,
		private: true,
		description: {
			en: 'A document manager with built-in AI: upload your paperwork, find it again by meaning with vector search, get streamed summaries from a local or cloud LLM and turn important dates into calendar events.',
			de: 'Eine Dokumentenverwaltung mit eingebauter KI: Unterlagen hochladen, per Vektorsuche nach Bedeutung wiederfinden, gestreamte Zusammenfassungen von einem lokalen oder Cloud-LLM bekommen und wichtige Termine in den Kalender übernehmen.',
		},
		tags: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama', 'SignalR'],
	},
	{
		repo: 'ClipCraze',
		name: 'ClipCraze',
		logo: clipcraze,
		featured: true,
		description: {
			en: 'Turns Twitch clips into ready-to-post TikTok shorts: cropped to vertical with face detection, subtitled by Whisper AI, and uploaded on a schedule.',
			de: 'Macht aus Twitch-Clips fertige TikTok-Shorts: per Gesichtserkennung ins Hochformat gebracht, mit Whisper-KI untertitelt und nach Zeitplan hochgeladen.',
		},
		tags: ['Java', 'Vue', 'Python', 'Whisper', 'FFmpeg', 'MongoDB', 'Docker'],
	},	{
		repo: 'go-portscanner',
		name: 'lesgo',
		logo: PiBroadcastDuotone,
		featured: true,
		private: true,
		description: {
			en: 'A concurrent TCP port scanner in Go: names the service behind each open port, grabs its banner and looks up known CVEs for that product and version in the NVD.',
			de: 'Ein nebenläufiger TCP-Portscanner in Go: erkennt den Dienst hinter jedem offenen Port, liest sein Banner aus und sucht in der NVD nach bekannten CVEs für Produkt und Version.',
		},
		tags: ['Go', 'Networking', 'Security', 'CLI'],
	},
	{
		repo: 'cooldown-enhanced-mod',
		name: 'Cooldown Enhanced',
		logo: PiSwordDuotone,
		description: {
			en: 'A Fabric mod that shows your attack cooldown as a progress bar or a number, with an optional sound when you can hit again. Published on Modrinth.',
			de: 'Eine Fabric-Mod, die deinen Angriffs-Cooldown als Balken oder Zahl anzeigt, optional mit Sound, sobald du wieder zuschlagen kannst. Veröffentlicht auf Modrinth.',
		},
		tags: ['Java', 'Fabric', 'Minecraft'],
		links: [{ label: { en: 'Modrinth', de: 'Modrinth' }, href: 'https://modrinth.com/mod/cooldown-enhanced' }],
	},	{
		repo: 'stocky-finance',
		name: 'Stocky Finance',
		logo: stocky,
		featured: true,
		private: true,
		description: {
			en: 'A stock dashboard built as a team: company profile, performance charts, news and insider transactions from yFinance, Alpha Vantage and the SEC, plus an AI analysis via Azure OpenAI.',
			de: 'Ein Aktien-Dashboard, im Team gebaut: Firmenprofil, Kursverläufe, News und Insider-Transaktionen aus yFinance, Alpha Vantage und der SEC, dazu eine KI-Analyse über Azure OpenAI.',
		},
		tags: ['Vue', 'Python', 'FastAPI', 'Azure OpenAI'],
	},
	{
		repo: 'random-locatior',
		name: 'Random Locator',
		logo: PiDiceFiveDuotone,
		description: {
			en: "Can't decide where to eat? Finds restaurants around you or any address, filtered by category and radius, and picks one at random.",
			de: 'Keine Ahnung, wo du essen sollst? Findet Restaurants in deiner Nähe oder an jeder Adresse, gefiltert nach Kategorie und Umkreis, und wählt eins zufällig aus.',
		},
		tags: ['React', 'Node.js', 'Express', 'Docker', 'Kubernetes'],
	},	{
		repo: 'text-analyser-api',
		name: 'Text Analyser',
		logo: PiHighlighterDuotone,
		private: true,
		description: {
			en: 'A small REST API in Clojure that pulls the nouns, verbs and adjectives out of a text with Apache OpenNLP.',
			de: 'Eine kleine REST-API in Clojure, die mit Apache OpenNLP Nomen, Verben und Adjektive aus einem Text zieht.',
		},
		tags: ['Clojure', 'OpenNLP', 'Ring'],
	},
	{
		repo: 'NikeMonitorAPI',
		name: 'Nike Monitor API',
		logo: PiFootprintsDuotone,
		description: {
			en: "A small Flask API that scrapes Nike's SNKRS launch calendar and returns upcoming drops as JSON.",
			de: 'Eine kleine Flask-API, die den SNKRS-Launch-Kalender von Nike ausliest und kommende Drops als JSON liefert.',
		},
		tags: ['Python', 'Flask', 'BeautifulSoup', 'Docker'],
	},	{
		repo: 'PythonImageClassifierBase',
		name: 'Image Classifier',
		logo: PiBrainDuotone,
		description: {
			en: 'A starting point for training a CNN image classifier with TensorFlow Keras and classifying new images with the saved model.',
			de: 'Eine Basis, um einen CNN-Bildklassifikator mit TensorFlow Keras zu trainieren und neue Bilder mit dem gespeicherten Modell zu klassifizieren.',
		},
		tags: ['Python', 'TensorFlow', 'Keras'],
	},];
