const editorialDateFormatter = new Intl.DateTimeFormat('fr-FR', {
	dateStyle: 'long',
	timeZone: 'Europe/Paris',
});

export function formatEditorialDate(date: Date): string {
	return editorialDateFormatter.format(date);
}
