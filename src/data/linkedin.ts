export interface LinkedInPostEntry {
  /** Post title or short caption shown above the embed */
  title: string;
  /** Accepts a full LinkedIn post URL, embed URL, or URN (urn:li:activity:... / urn:li:share:... / urn:li:ugcPost:...) */
  urlOrUrn: string;
}

export const LINKEDIN_PROFILE = {
  vanity: "yash-nemala-8bbb2028a",
  name: "Nemala Yash Raj",
  headline: "Software Development Intern (Salesforce / Agentforce) @ Appstrail Technologies",
  profileUrl: "https://www.linkedin.com/in/yash-nemala-8bbb2028a/",
  activityUrl: "https://www.linkedin.com/in/yash-nemala-8bbb2028a/recent-activity/all/",
};

export const LINKEDIN_POSTS: LinkedInPostEntry[] = [
  {
    title: "B.Tech Graduation — Computer Science & Engineering",
    urlOrUrn:
      "https://www.linkedin.com/posts/yash-nemala-8bbb2028a_graduation-btech-computerscience-ugcPost-7536099478639005696-pFc2/",
  },
  {
    title: "AWS Knowledge: Amazon Braket Training Badge",
    urlOrUrn:
      "https://www.linkedin.com/posts/yash-nemala-8bbb2028a_aws-knowledge-amazon-braket-training-badge-share-7520809326953840641-BY85/",
  },
];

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

  const slugIdMatch = trimmed.match(/(activity|share|ugcPost)-(\d+)/);
  if (slugIdMatch) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:${slugIdMatch[1]}:${slugIdMatch[2]}`;
  }

  return null;
}
