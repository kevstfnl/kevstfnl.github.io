function escapeHtml(text) {
	return text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
}

export function renderSocialImage(page, { tokens, font, boldFont, avatar, tabShape }) {
	return `<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<title>${escapeHtml(page.title)}</title>
<style>
${tokens}
@font-face { font-family: 'Nunito Sans'; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 400; font-display: block; }
@font-face { font-family: 'Nunito Sans'; src: url(data:font/woff2;base64,${boldFont}) format('woff2'); font-weight: 700; font-display: block; }
* { box-sizing: border-box; }
:root { color-scheme: dark; }
body { margin: 0; width: 1200px; height: 630px; padding: 96px 48px 48px; color: var(--color-inverse-text); background: var(--color-background); font-family: var(--font-body); }
main { position: relative; display: grid; grid-template-columns: minmax(0, 568px) 360px; align-items: center; gap: 48px; height: 434px; margin-top: 52px; padding: 48px 64px; background: var(--color-section-background); border-radius: var(--radius-section); }
.section-tab { position: absolute; bottom: calc(100% - 1px); left: 24px; width: 280px; height: 53px; display: grid; place-items: center; color: var(--color-inverse-text); font-size: 24px; font-weight: var(--font-weight-bold); isolation: isolate; }
.section-tab svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--color-section-background); z-index: -1; }
h1 { margin: 0; font-size: ${page.title.length > 38 ? 'var(--text-hero-banner)' : 'var(--text-hero)'}; line-height: var(--line-height-heading); font-weight: var(--font-weight-bold); letter-spacing: var(--letter-spacing-hero); text-wrap: balance; }
img { display: block; width: 360px; height: 338px; object-fit: contain; justify-self: center; }
</style>
<body>
<main>
<div class="section-tab">${tabShape}<span>${escapeHtml(page.label)}</span></div>
<h1>${escapeHtml(page.title)}</h1>
<img src="data:image/svg+xml;base64,${avatar}" width="360" height="338" alt="">
</main>
</body>
</html>`;
}
