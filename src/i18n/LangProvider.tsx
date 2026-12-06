'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LANGS, STRINGS, type Lang, type Strings } from './strings';

const STORAGE_KEY = 'lang';

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: Strings };

const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: STRINGS.en });

const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

/**
 * Which language the visitor gets, in order: `?lang=de` in the URL, their last choice
 * (localStorage), then the browser's languages. English otherwise.
 */
function detect(): Lang {
	const fromUrl = new URLSearchParams(window.location.search).get('lang');
	if (isLang(fromUrl)) return fromUrl;
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (isLang(saved)) return saved;
	} catch {
		// storage blocked: fall through
	}
	for (const l of navigator.languages ?? [navigator.language]) {
		const code = l.slice(0, 2).toLowerCase();
		if (isLang(code)) return code;
	}
	return 'en';
}

/**
 * Holds the page language. The static HTML is English; the visitor's language is picked in
 * the browser after load (the site is a static export, so there is no server to do it).
 */
export function LangProvider({ children }: { children: React.ReactNode }) {
	const [lang, setLangState] = useState<Lang>('en');

	useEffect(() => {
		setLangState(detect());
	}, []);

	useEffect(() => {
		document.documentElement.lang = lang;
	}, [lang]);

	const setLang = useCallback((next: Lang) => {
		setLangState(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// storage blocked: the choice just won't be remembered
		}
	}, []);

	return <LangContext.Provider value={{ lang, setLang, t: STRINGS[lang] }}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
	return useContext(LangContext);
}
