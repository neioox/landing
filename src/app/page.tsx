import React from 'react';
import { JetBrains_Mono, Lexend } from 'next/font/google';
import Nav from '@/components/Nav';
import SkipLink from '@/components/SkipLink';
import ScrollProgress from '@/components/ScrollProgress';
import Footer from '@/components/Footer';
import { LangProvider } from '@/i18n/LangProvider';
import Hero from '@/modules/Hero';
import AboutMe from '@/modules/AboutMe';
import Journey from '@/modules/Journey';
import ProgrammingLangs from '@/modules/ProgrammingLangs';
import Projects from '@/modules/Projects';
import Contact from '@/modules/Contact';

const lexend = Lexend({ subsets: ['latin'], variable: '--font-display' });
// data, tags and small labels
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export default function Home() {
	return (
		<LangProvider>
			<div className={`lp ${lexend.variable} ${jetBrainsMono.variable}`}>
				<SkipLink />
				<Nav />
				<ScrollProgress />

				<main id="main">
					<Hero />

					<section id="about" className="lp-section">
						<AboutMe />
					</section>

					<section id="journey" className="lp-section">
						<Journey />
					</section>

					<section id="stack" className="lp-section">
						<ProgrammingLangs />
					</section>

					<section id="projects" className="lp-section">
						<Projects />
					</section>

					<section id="contact" className="lp-section lp-section--last">
						<Contact />
					</section>
				</main>

				<Footer />
			</div>
		</LangProvider>
	);
}
