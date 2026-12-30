import { biography } from '../biography/page.ts';
import { blog } from '../blog/page.ts';
import { home } from '../home/page.ts';
import { projectsPage } from '../projects/page.ts';

export const socialImageSize = { width: 1200, height: 630 };

export const socialPages = [
	{
		path: '/',
		image: '/social/home.png',
		label: 'Portfolio',
		title: 'De l’interface aux API',
	},
	{
		path: '/biographie/',
		image: '/social/biography.png',
		label: biography.label,
		title: biography.title,
	},
	{
		path: '/blog/',
		image: '/social/blog.png',
		label: blog.title,
		title: 'Développement web et ingénierie logicielle',
	},
	{
		path: '/projets/',
		image: '/social/projects.png',
		label: projectsPage.title,
		title: home.projects.title,
	},
];
