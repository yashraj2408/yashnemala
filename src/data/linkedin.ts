export interface LinkedInPostEntry {
  /** Post title or short caption shown above the embed */
  title: string;
  /** Accepts a full LinkedIn post URL, embed URL, or URN (urn:li:activity:... / urn:li:share:...) */
  urlOrUrn: string;
}

export const LINKEDIN_PROFILE = {
  vanity: "yash-nemala-8bbb2028a",
  name: "Nemala Yash Raj",
  headline: "Software Development Intern (Salesforce / Agentforce) @ Appstrail Technologies",
  profileUrl: "https://www.linkedin.com/in/yash-nemala-8bbb2028a/",
  activityUrl: "https://www.linkedin.com/in/yash-nemala-8bbb2028a/recent-activity/all/",
};

/**
 * Add your public LinkedIn post URLs or URNs here to embed them live on your portfolio.
 * Example:
 *   { title: "Building Agentforce Workflows", urlOrUrn: "https://www.linkedin.com/posts/yash-nemala-8bbb2028a_...-activity-7123456789012345678-xxxx" }
 * Or directly paste LinkedIn's "Embed this post" src URL:
 *   { title: "My Post", urlOrUrn: "https://www.linkedin.com/embed/feed/update/urn:li:share:7123456789012345678" }
 */
export const LINKEDIN_POSTS: LinkedInPostEntry[] = [];

export function resolveLinkedInEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("https://www.linkedin.com/embed/feed/update/")) {
    return trimmed;
  }

  const urnMatch = trimmed.match(/urn:li:(?:activity|share|ugcPost):\d+/);
  if (urnMatch) {
    return `https://www.linkedin.com/embed/feed/update/${urnMatch[0]}`;
  }

  const activityIdMatch = trimmed.match(/activity-(\d+)/);
  if (activityIdMatch) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:activity:${activityIdMatch[1]}`;
  }

  return null;
}
