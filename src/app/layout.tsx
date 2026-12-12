import "@/once-ui/styles/index.scss";
import "@/once-ui/tokens/index.scss";
import "@/styles/landing.scss";

import classNames from 'classnames';
import { Metadata } from "next";

import { baseURL, style, meta, og, schema, social } from "@/once-ui/resources/config";

import { Flex } from '@/once-ui/components';

import { Inter } from 'next/font/google';

// Inter is only the fallback behind Lexend (loaded in page.tsx), so it isn't preloaded.
// The monospace font (JetBrains Mono) is loaded in page.tsx too.
const primary = Inter({
	variable: '--font-primary',
	subsets: ['latin'],
	display: 'swap',
	preload: false,
});

type FontConfig = {
	variable: string;
};

const secondary: FontConfig | undefined = undefined;
const tertiary: FontConfig | undefined = undefined;

export async function generateMetadata(): Promise<Metadata> {
	const metadataBase = new URL('https://' + baseURL);

	return {
		title: meta.title,
		description: meta.description,
		openGraph: {
			title: og.title,
			description: og.description,
			url: 'https://' + baseURL,
			type: og.type as
				| "website"
				| "article"
				| "book"
				| "profile"
				| "music.song"
				| "music.album"
				| "music.playlist"
				| "music.radio_station"
				| "video.movie"
				| "video.episode"
				| "video.tv_show"
				| "video.other",
		},
		metadataBase,
	};
}

const schemaData = {
	"@context": "https://schema.org",
	"@type": schema.type,
	"url": "https://" + baseURL,
	"logo": schema.logo,
	"name": schema.name,
	"description": schema.description,
	"email": schema.email,
	"sameAs": Object.values(social).filter(Boolean),
};

export default function RootLayout({
									   children,
								   }: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<Flex
			as="html" lang="en"
			fillHeight background="page"
			data-neutral={style.neutral} data-brand={style.brand} data-accent={style.accent}
			data-border={style.border} data-theme={style.theme}
			data-solid={style.solid} data-solid-style={style.solidStyle}
			data-surface={style.surface} data-transition={style.transition}
			data-scaling={style.scaling}
			className={classNames(
				primary.variable,
				secondary ? secondary.variable : '',
				tertiary ? tertiary.variable : ''
			)}>
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
				/>
			</head>
			<Flex
				as="body"
				fillWidth fillHeight margin="0" padding="0">
				<Flex flex={1} direction="column" style={{ minWidth: 0 }}>
					{children}
				</Flex>
			</Flex>
		</Flex>
	);
}
