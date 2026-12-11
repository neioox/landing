'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PiArrowRightBold, PiCheckBold, PiDiscordLogoBold, PiEnvelopeSimpleBold, PiLinkedinLogoBold } from 'react-icons/pi';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Contact form. Posts to `site.contactEndpoint` (a Formspree-style JSON endpoint);
 * without one it opens the visitor's mail app with the message filled in.
 */
function ContactForm() {
	const [status, setStatus] = useState<Status>('idle');
	const { t } = useLang();
	const endpoint = site.contactEndpoint;
	const email = site.links.email;
	const canSend = Boolean(endpoint || email);
	const sentRef = useRef<HTMLParagraphElement>(null);
	const nameRef = useRef<HTMLInputElement>(null);
	const restarted = useRef(false);

	// The form is swapped for the confirmation (and back), so move focus along with it:
	// otherwise it falls back to the page and screen readers hear nothing.
	useEffect(() => {
		if (status === 'sent') sentRef.current?.focus();
		else if (status === 'idle' && restarted.current) {
			restarted.current = false;
			nameRef.current?.focus();
		}
	}, [status]);

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
		if (data._gotcha) return; // honeypot filled in: a bot

		if (!endpoint) {
			const subject = encodeURIComponent(t.contact.mailSubject(data.name));
			const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
			window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
			return;
		}

		setStatus('sending');
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
			});
			if (!res.ok) throw new Error(String(res.status));
			form.reset();
			setStatus('sent');
		} catch {
			setStatus('error');
		}
	};

	if (status === 'sent') {
		return (
			<div className="lp-form lp-form--done" role="status">
				<p className="lp-form__sent" ref={sentRef} tabIndex={-1}>
					<PiCheckBold className="lp-accent" aria-hidden /> {t.contact.sent}
				</p>
				<p className="lp-dim">{t.contact.thanks}</p>
				<button type="button" className="lp-btn" onClick={() => {
						restarted.current = true;
						setStatus('idle');
					}}>
					{t.contact.another}
				</button>
			</div>
		);
	}

	return (
		<form className="lp-form" onSubmit={onSubmit}>
			<div className="lp-form__row">
				<label className="lp-field">
					<span className="lp-field__label">{t.contact.name}</span>
					<input ref={nameRef} name="name" type="text" required autoComplete="name" placeholder={t.contact.namePlaceholder} maxLength={100} />
				</label>
				<label className="lp-field">
					<span className="lp-field__label">{t.contact.email}</span>
					<input name="email" type="email" required autoComplete="email" placeholder={t.contact.emailPlaceholder} maxLength={200} />
				</label>
			</div>
			<label className="lp-field">
				<span className="lp-field__label">{t.contact.message}</span>
				<textarea name="message" required rows={6} placeholder={t.contact.messagePlaceholder} maxLength={5000} />
			</label>
			{/* honeypot: hidden from people, bots tend to fill it in */}
			<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="lp-form__trap" aria-hidden="true" />

			<div className="lp-form__foot">
				<p className="lp-form__note" aria-live="polite">
					{status === 'error' && (
						<span className="lp-accent">
							{email ? (
								<>
									{t.contact.error} <a href={`mailto:${email}`}>{t.contact.emailMe}</a>.
								</>
							) : (
								t.contact.errorRetry
							)}
						</span>
					)}
					{status === 'sending' && <span className="lp-dim">{t.contact.sending}</span>}
					{status === 'idle' && !canSend && <span className="lp-dim">{t.contact.notSetUp}</span>}
				</p>
				<button type="submit" className="lp-btn lp-btn--solid" disabled={!canSend || status === 'sending'}>
					{/* both labels stay rendered so the button keeps its width; they crossfade */}
					<span className="lp-form__swap">
						<span className={status === 'sending' ? 'is-hidden' : ''} aria-hidden={status === 'sending'}>
							{t.contact.send} <PiArrowRightBold aria-hidden />
						</span>
						<span className={status === 'sending' ? '' : 'is-hidden'} aria-hidden={status !== 'sending'}>
							{t.contact.sending}
						</span>
					</span>
				</button>
			</div>
		</form>
	);
}

export default function Contact() {
	const { t } = useLang();
	// other ways to reach me, under the form; empty ones in site.links are hidden
	const { email, linkedin, discord } = site.links;
	const links = [
		{ label: 'Mail', href: email && `mailto:${email}`, icon: <PiEnvelopeSimpleBold /> },
		{ label: 'LinkedIn', href: linkedin, icon: <PiLinkedinLogoBold /> },
		{ label: 'Discord', href: discord, icon: <PiDiscordLogoBold /> },
	].filter((l) => l.href);

	return (
		<div className="lp-contact">
			<h2 className="lp-h2 lp-center">
				{t.contact.title}
			</h2>
			<p className="lp-lead lp-center">
				{t.contact.lead}
			</p>
			<div className="lp-contact__form">
				<ContactForm />
			</div>
			{links.length > 0 && (
				<div className="lp-contact__links">
					{links.map((l) => (
						<a key={l.label} className="lp-btn lp-btn--icon" href={l.href} target="_blank" rel="noreferrer">
							{l.icon}
							<span>{l.label}</span>
						</a>
					))}
				</div>
			)}
		</div>
	);
}
