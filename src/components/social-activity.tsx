import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import profile from "@/assets/profile-new.png";
import { MagneticButton, Reveal, SectionHeading } from "@/components/portfolio-ui";
import { LINKEDIN_POSTS, LINKEDIN_PROFILE, resolveLinkedInEmbedUrl } from "@/data/linkedin";

interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
}

declare global {
  interface Window {
    LIRenderAll?: () => void;
  }
}

function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function LinkedInOfficialBadge({ theme }: { theme: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const scriptId = "linkedin-profile-badge-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://platform.linkedin.com/badges/js/profile.js";
      script.async = true;
      script.defer = true;
      script.onload = () => window.LIRenderAll?.();
      document.body.appendChild(script);
    } else {
      window.LIRenderAll?.();
    }
  }, [theme]);

  return (
    <div ref={containerRef} className="mt-6 flex justify-center overflow-hidden rounded-2xl">
      <div
        key={theme}
        className="badge-base LI-profile-badge"
        data-locale="en_US"
        data-size="medium"
        data-theme={theme === "dark" ? "dark" : "light"}
        data-type="HORIZONTAL"
        data-vanity={LINKEDIN_PROFILE.vanity}
        data-version="v1"
      >
        <a
          className="badge-base__link LI-simple-link text-xs font-medium text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary"
          href={`${LINKEDIN_PROFILE.profileUrl}?trk=profile-badge`}
          target="_blank"
          rel="noreferrer"
        >
          View Official LinkedIn Profile Badge ↗
        </a>
      </div>
    </div>
  );
}

export function SocialActivity({ theme }: { theme: string }) {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/yashraj2408/repos?sort=pushed&per_page=4")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: unknown) => {
        if (active && Array.isArray(data)) {
          setRepos(data as GitHubRepoSummary[]);
        }
      })
      .catch(() => {
        /* Fallback handled gracefully below */
      })
      .finally(() => {
        if (active) setLoadingRepos(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const embeddedPosts = LINKEDIN_POSTS.map((post) => ({
    ...post,
    embedUrl: resolveLinkedInEmbedUrl(post.urlOrUrn),
  })).filter((p): p is { title: string; urlOrUrn: string; embedUrl: string } =>
    Boolean(p.embedUrl),
  );

  return (
    <section id="activity" className="mx-auto max-w-7xl px-6 py-28">
      <SectionHeading eyebrow="LinkedIn &amp; Activity" title="Connect &amp; recent updates." />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Connected LinkedIn Card */}
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0A66C2] dark:text-[#60a5fa]">
                  LinkedIn Connected
                </span>
                <a
                  href={LINKEDIN_PROFILE.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-muted-foreground hover:text-primary"
                >
                  /in/{LINKEDIN_PROFILE.vanity} ↗
                </a>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={profile}
                  alt={LINKEDIN_PROFILE.name}
                  className="h-16 w-16 rounded-2xl object-cover object-top border border-border"
                />
                <div>
                  <h3 className="font-display text-2xl font-bold">{LINKEDIN_PROFILE.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{LINKEDIN_PROFILE.headline}</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Follow my latest posts on Salesforce Agentforce, Apex engineering, Agentic RAG
                systems, certifications, and software development learnings directly on LinkedIn.
              </p>

              <LinkedInOfficialBadge theme={theme} />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={LINKEDIN_PROFILE.activityUrl} target="_blank">
                View Recent Posts ↗
              </MagneticButton>
              <MagneticButton href={LINKEDIN_PROFILE.profileUrl} variant="ghost" target="_blank">
                Connect on LinkedIn
              </MagneticButton>
            </div>
          </div>
        </Reveal>

        {/* Live GitHub Recent Activity Card */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  ● Live GitHub Activity
                </span>
                <a
                  href="https://github.com/yashraj2408"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-muted-foreground hover:text-primary"
                >
                  @yashraj2408 ↗
                </a>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold">Recent Repositories</h3>

              <div className="mt-5 space-y-3">
                {loadingRepos ? (
                  <p className="text-sm text-muted-foreground">Loading live activity…</p>
                ) : repos.length > 0 ? (
                  repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start justify-between gap-4 rounded-2xl border border-border/70 bg-muted/40 p-4 transition-colors hover:border-primary/50"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold">{repo.name}</p>
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {repo.description || "Active repository on GitHub"}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        {repo.language && (
                          <span className="inline-block rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium">
                            {repo.language}
                          </span>
                        )}
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {formatRelativeDate(repo.pushed_at)}
                        </p>
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Visit GitHub to see the latest commits and open-source projects.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href="https://github.com/yashraj2408?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
              >
                Explore all repositories ↗
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Embedded LinkedIn Posts Showcase */}
      {embeddedPosts.length > 0 && (
        <div className="mt-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Recent LinkedIn Posts
          </p>
          <div
            className={`grid gap-6 ${
              embeddedPosts.length <= 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {embeddedPosts.map((post, i) => (
              <Reveal key={post.embedUrl} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="overflow-hidden rounded-3xl border border-border bg-card p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-3 px-1">
                    <p className="font-display text-sm font-semibold">{post.title}</p>
                    <a
                      href={post.urlOrUrn}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 text-xs font-medium text-primary hover:underline"
                    >
                      Open ↗
                    </a>
                  </div>
                  <iframe
                    src={post.embedUrl}
                    height="520"
                    width="100%"
                    frameBorder="0"
                    allowFullScreen
                    title={post.title}
                    className="rounded-2xl bg-background"
                  />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
