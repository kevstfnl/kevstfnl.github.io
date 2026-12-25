export interface Publication {
	draft: boolean;
	publishedAt: Date;
}

export function isPublished(entry: Publication, now = new Date()): boolean {
	return !entry.draft && entry.publishedAt.getTime() <= now.getTime();
}
