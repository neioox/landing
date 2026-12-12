'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PiArrowRightBold, PiArrowUpRightBold, PiLockSimpleFill, PiStarFill } from 'react-icons/pi';
import { moreProjects, projects, type Project, type SmallProject } from '@/data/projects';
import { site } from '@/data/site';
import { useLang } from '@/i18n/LangProvider';
import { timeAgo } from '@/lib/time';

type RepoStats = { language: string | null; stars: number; pushedAt: string };

/** Live stars, language and last push per repo name, from the GitHub API (empty until loaded or if it fails). */
function useRepoStats() {
	const [stats, setStats] = useState<Record<string, RepoStats>>({});

	useEffect(() => {
		let cancelled = false;
		fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100`)
			.then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
			.then((all: { name: string; language: string | null; stargazers_count: number; pushed_at: string }[]) => {
				if (cancelled) return;
				const byName: Record<string, RepoStats> = {};
				for (const r of all) {
					byName[r.name.toLowerCase()] = { language: r.language, stars: r.stargazers_count, pushedAt: r.pushed_at };
				}
				setStats(byName);
			})
			.catch(() => {
				// The cards are complete without stats, so a failed request just leaves them out.
			});
		return () => {
			cancelled = true;
		};
	}, []);

	return stats;
}

function Logo({ logo }: { logo: Project['logo'] }) {
	if (typeof logo === 'function') {
		const Icon = logo;
		return (
			<span className="lp-proj__logo lp-proj__logo--icon" aria-hidden>
				<Icon />
			</span>
		);
	}
	return <Image className="lp-proj__logo" src={logo} alt="" aria-hidden />;
}

function Visual({ visual }: { visual: Project['visual'] }) {
	if (typeof visual === 'function') {
		const Mock = visual;
		return <Mock />;
	}
	return <Image className="lp-proj__shot" src={visual} alt="" />;
}

/** Tells the card where the mouse is; the light on its border follows (CSS: .lp-proj::before). */
function moveSpotlight(e: React.PointerEvent<HTMLElement>) {
	const r = e.currentTarget.getBoundingClientRect();
	e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
	e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function ProjectCard({ project, stats }: { project: Project; stats?: RepoStats }) {
	const { lang, t } = useLang();
	// private repos would 404 for visitors, so they get no link
	const repoUrl = project.private ? null : `https://github.com/${site.githubUser}/${project.repo}`;

	return (
		<article className={`lp-card lp-proj lp-proj--${project.size}`} onPointerMove={moveSpotlight}>
			<div className="lp-proj__visual" aria-hidden="true">
				<Visual visual={project.visual} />
			</div>

			<div className="lp-proj__body">
				<div className="lp-proj__head">
					<Logo logo={project.logo} />
					<h3 className="lp-proj__name">
						{repoUrl ? (
							// stretched over the whole card, so the card itself opens the repo
							<a className="lp-proj__link" href={repoUrl} target="_blank" rel="noreferrer">
								{project.name}
							</a>
						) : (
							project.name
						)}
					</h3>
					{repoUrl ? (
						<PiArrowUpRightBold className="lp-proj__arrow" aria-hidden />
					) : (
						<span className="lp-proj__private">
							<PiLockSimpleFill aria-hidden /> {t.projects.private}
						</span>
					)}
				</div>

				{stats && (
					<p className="lp-proj__meta">
						{stats.language && <span>{stats.language}</span>}
						{stats.stars > 0 && (
							<span>
								<PiStarFill aria-hidden /> {stats.stars}
							</span>
						)}
						<span>
							{t.projects.updated} {timeAgo(stats.pushedAt, lang)}
						</span>
					</p>
				)}

				<p className="lp-proj__desc">{project.description[lang]}</p>

				<ul className="lp-tags">
					{project.tags.map((tag) => (
						<li key={tag}>{tag}</li>
					))}
				</ul>
			</div>
		</article>
	);
}

/** One line of the "More projects" list; private ones show a lock and aren't links. */
function MoreRow({ project }: { project: SmallProject }) {
	const { lang, t } = useLang();
	const text = (
		<>
			<span className="lp-more__name">{project.name}</span>
			<span className="lp-more__desc">{project.description[lang]}</span>
		</>
	);
	return (
		<li>
			{project.href ? (
				<a className="lp-more__row" href={project.href} target="_blank" rel="noreferrer">
					{text}
					<PiArrowRightBold className="lp-more__icon" aria-hidden />
				</a>
			) : (
				<div className="lp-more__row">
					{text}
					<PiLockSimpleFill className="lp-more__icon" role="img" aria-label={t.projects.private} title={t.projects.private} />
				</div>
			)}
		</li>
	);
}

/** Hand-picked projects from src/data/projects.ts: a bento grid of the main ones, then a plain list. */
export default function Projects() {
	const stats = useRepoStats();
	const { t } = useLang();

	return (
		<div className="lp-projects">
			<h2 className="lp-h2 lp-center">{t.projects.title}</h2>
			<p className="lp-lead lp-center">{t.projects.lead}</p>

			<div className="lp-bento">
				{projects.map((p) => (
					<ProjectCard key={p.repo} project={p} stats={stats[p.repo.toLowerCase()]} />
				))}
			</div>

			<h3 className="lp-more__title">{t.projects.more}</h3>
			<ul className="lp-more">
				{moreProjects.map((p) => (
					<MoreRow key={p.name} project={p} />
				))}
			</ul>

			<div className="lp-center">
				<a className="lp-btn" href={site.links.github} target="_blank" rel="noreferrer">
					{t.projects.all}
				</a>
			</div>
		</div>
	);
}
