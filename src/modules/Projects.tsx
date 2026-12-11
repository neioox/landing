'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PiArrowUpRightBold, PiGithubLogoBold, PiLockSimpleFill, PiStarFill } from 'react-icons/pi';
import { projects, type Project } from '@/data/projects';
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

function ProjectCard({ project, stats, featured }: { project: Project; stats?: RepoStats; featured: boolean }) {
	const { lang, t } = useLang();
	// private repos would 404 for visitors, so they get no link
	const repoUrl = project.private ? null : `https://github.com/${site.githubUser}/${project.repo}`;
	const hasLinks = (featured && repoUrl) || project.private || project.links;

	return (
		<article className={`lp-card lp-proj ${featured ? 'lp-proj--featured' : ''}`}>
			<div className="lp-proj__head">
				<Logo logo={project.logo} />
				<div className="lp-proj__titles">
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
				</div>
			</div>

			<p className="lp-proj__desc">{project.description[lang]}</p>

			<ul className="lp-proj__tags">
				{project.tags.map((tag) => (
					<li key={tag}>{tag}</li>
				))}
			</ul>

			{hasLinks && (
				<div className="lp-proj__links">
					{project.private && (
						<span className="lp-proj__private">
							<PiLockSimpleFill aria-hidden /> {t.projects.private}
						</span>
					)}
					{featured && repoUrl && (
						<a href={repoUrl} target="_blank" rel="noreferrer">
							<PiGithubLogoBold aria-hidden /> {t.projects.source}
						</a>
					)}
					{project.links?.map((l) => (
						<a key={l.href} href={l.href} target="_blank" rel="noreferrer">
							{l.label[lang]} <PiArrowUpRightBold aria-hidden />
						</a>
					))}
				</div>
			)}
		</article>
	);
}

/** Hand-picked projects from src/data/projects.ts, with live GitHub stats added when they load. */
export default function Projects() {
	const stats = useRepoStats();
	const { t } = useLang();
	const featured = projects.filter((p) => p.featured);
	const more = projects.filter((p) => !p.featured);
	const statsFor = (p: Project) => stats[p.repo.toLowerCase()];

	return (
		<div className="lp-projects">
			<h2 className="lp-h2 lp-center">{t.projects.title}</h2>
			<p className="lp-lead lp-center">{t.projects.lead}</p>

			<div className="lp-proj-grid lp-proj-grid--featured">
				{featured.map((p) => (
					<ProjectCard key={p.repo} project={p} stats={statsFor(p)} featured />
				))}
			</div>

			{more.length > 0 && (
				<>
					<h3 className="lp-proj-more">{t.projects.more}</h3>
					<div className="lp-proj-grid">
						{more.map((p) => (
							<ProjectCard key={p.repo} project={p} stats={statsFor(p)} featured={false} />
						))}
					</div>
				</>
			)}

			<div className="lp-center">
				<a className="lp-btn" href={site.links.github} target="_blank" rel="noreferrer">
					{t.projects.all}
				</a>
			</div>
		</div>
	);
}
