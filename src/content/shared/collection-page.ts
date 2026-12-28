export interface CollectionPageContent {
	title: string;
	description: string;
	section: { id: string; label: string };
	emptyState: {
		title: string;
		description: string;
		href: string;
		actionLabel: string;
	};
}
