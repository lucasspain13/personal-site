import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test.describe('page shell', () => {
	test('has the expected title and meta description', async ({ page }) => {
		await expect(page).toHaveTitle('Lucas Spain | Staff Software Engineer');
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			'content',
			/staff software engineer at John Deere.*Unified Dealer Assistant.*FastMCP/i
		);
		const person = JSON.parse(
			(await page.locator('script[type="application/ld+json"]').textContent()) ?? ''
		);
		expect(person).toMatchObject({
			'@type': 'Person',
			jobTitle: 'Staff Software Engineer',
			worksFor: { name: 'John Deere' }
		});
	});

	test('publishes the canonical hostname in the page and discovery files', async ({ page }) => {
		const canonical = 'https://lucas-spain.com/';
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);

		const sitemap = await page.request.get('/sitemap.xml');
		expect(sitemap.ok()).toBe(true);
		expect(await sitemap.text()).toContain(`<loc>${canonical}</loc>`);

		const robots = await page.request.get('/robots.txt');
		expect(robots.ok()).toBe(true);
		expect(await robots.text()).toContain(`Sitemap: ${canonical}sitemap.xml`);
	});

	test('renders the main sections', async ({ page }) => {
		const main = page.getByRole('main');
		for (const id of ['hero', 'projects', 'experience', 'contact']) {
			await expect(main.locator(`#${id}`)).toHaveCount(1);
		}
	});

	test('header links target the section anchors', async ({ page }) => {
		const nav = page.locator('header nav');
		for (const [name, target] of [
			['Work', '#projects'],
			['Experience', '#experience'],
			['Contact', '#contact']
		]) {
			await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', target);
		}
	});

	test('the first keyboard link skips to the main content', async ({ page, browserName }) => {
		// WebKit uses Option+Tab to include links with macOS keyboard defaults.
		const platform = await page.evaluate(() => navigator.platform);
		const usesOptionTab = browserName === 'webkit' && platform.startsWith('Mac');
		await page.keyboard.press(usesOptionTab ? 'Alt+Tab' : 'Tab');
		const skip = page.getByRole('link', { name: /skip to (main )?content/i });
		await expect(skip).toBeFocused();
		await expect(skip).toBeInViewport();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('main')).toBeFocused();
	});
});

test.describe('legacy section links', () => {
	test.use({ javaScriptEnabled: false, contextOptions: { reducedMotion: 'reduce' } });

	for (const id of ['about', 'highlights', 'skills']) {
		test(`scrolls directly to #${id} without JavaScript`, async ({ page }) => {
			await page.goto(`/#${id}`);
			const target = page.locator(`#${id}`);
			await expect(target).toHaveCount(1);
			await expect
				.poll(() =>
					target.evaluate((element) => {
						const { top } = element.getBoundingClientRect();
						const headerBottom =
							document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
						return top >= headerBottom - 1 && top < window.innerHeight / 2;
					})
				)
				.toBe(true);
		});
	}
});

test.describe('hero', () => {
	test('introduces Lucas Spain', async ({ page }) => {
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lucas Spain');
		await expect(
			page.locator('#hero').getByText('Staff Software Engineer at John Deere', { exact: true })
		).toBeVisible();
	});

	test('omits a résumé download, job-search language, and the old title', async ({ page }) => {
		await expect(page.locator('a[href*="resume" i], a[download]')).toHaveCount(0);
		await expect(page.getByText(/open to new opportunities|\bAI Engineer\b/i)).toHaveCount(0);
	});

	test('publishes just the current portrait', async ({ page }) => {
		const portrait = page.locator('#hero').getByRole('img', { name: 'Lucas Spain' });
		await expect(portrait).toHaveCount(1);
		await expect(portrait).toBeVisible();
		await expect(page.locator('img[src*="portrait-2"]')).toHaveCount(0);

		const retired = await page.request.get('/_app/immutable/assets/portrait-2._As5Ivkd.jpeg');
		expect(retired.status()).toBe(404);
	});
});

test('distinguishes the current Staff role from the previous Senior role', async ({ page }) => {
	const experience = page.locator('#experience');
	for (const [title, period] of [
		['Staff Software Engineer', 'Dec 2026–present'],
		['Senior Software Engineer', 'Sep 2025–Dec 2026']
	]) {
		const role = experience.getByRole('listitem').filter({
			has: page.getByRole('heading', { name: title, exact: true })
		});
		await expect(role).toContainText(period);
		await expect(role).toContainText('John Deere · AI Solutions');
	}
});

test.describe('theme toggle', () => {
	test('switches the theme and persists it across reloads', async ({ page }) => {
		const html = page.locator('html');
		await expect(html).toHaveAttribute('data-theme', 'light');

		await page.getByRole('button', { name: 'Toggle theme' }).click();
		await expect(html).toHaveAttribute('data-theme', 'dark');

		await page.reload();
		await expect(html).toHaveAttribute('data-theme', 'dark');
	});

	test('follows the system theme before any manual choice', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'dark' });
		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	});
});

test.describe('projects', () => {
	test('filters projects by category', async ({ page }) => {
		const projects = page.locator('#projects');
		const ai = projects.getByTestId('filter-AI systems');
		await ai.focus();
		await page.keyboard.press('Space');

		await expect(ai).toHaveAttribute('aria-pressed', 'true');
		await expect(projects.getByText('Unified Dealer Assistant', { exact: true })).toBeVisible();
		await expect(projects.getByText('Wyoming speech recognition', { exact: true })).toBeVisible();
		await expect(projects.getByText('Pride in Motion', { exact: true })).toHaveCount(0);
	});

	test('shows archive results in a category with no selected work', async ({ page }) => {
		const projects = page.locator('#projects');
		await projects.getByTestId('filter-Developer tools').click();
		await expect(projects.getByText('Unified Dealer Assistant', { exact: true })).toHaveCount(0);
		await expect(projects.getByText('AI tools and deployment', { exact: true })).toBeVisible();
	});

	test('opens project details with a keyboard', async ({ page }) => {
		const projects = page.locator('#projects');
		const summaries = [
			projects.getByLabel('Engineering details for Unified Dealer Assistant', { exact: true }),
			projects.locator('summary').filter({
				has: page.getByText('AI tools and deployment', { exact: true })
			})
		];
		for (const summary of summaries) {
			const details = summary.locator('..');
			await summary.focus();
			await page.keyboard.press('Enter');
			await expect(details).toHaveJSProperty('open', true);
			await page.keyboard.press('Space');
			await expect(details).toHaveJSProperty('open', false);
		}
	});

	test('centers the current dealer project and AI enablement work', async ({ page }) => {
		const projects = page.locator('#projects');
		await expect(projects.getByText('Unified Dealer Assistant', { exact: true })).toBeVisible();
		await expect(projects).toContainText(/FastMCP/);
		await expect(page.getByRole('main')).toContainText(/deploy/);

		// Scan textContent so collapsed project disclosures are covered too.
		expect(await page.getByRole('main').textContent()).not.toMatch(/LangChain|LangGraph/i);
	});
});

test.describe('contact form', () => {
	test('enables submit only once every field is valid', async ({ page }) => {
		const form = page.locator('#contact form');
		const submit = form.getByRole('button', { name: /send message/i });
		await expect(submit).toBeDisabled();

		await form.getByLabel(/^Name/).fill('Ada Lovelace');
		await form.getByLabel(/^Email/).fill('ada@example.com');
		await form.getByLabel(/^Subject/).fill('Hello');
		await form.getByLabel(/^Message/).fill('This message is long enough.');
		await expect(submit).toBeEnabled();
	});

	test('flags an invalid email address', async ({ page }) => {
		const form = page.locator('#contact form');
		const email = form.getByLabel(/^Email/);
		await email.fill('not-an-email');
		await expect(email).toHaveAttribute('aria-invalid', 'true');
		await expect(form.getByText('Please enter a valid email address')).toBeVisible();
		await expect(form.getByRole('button', { name: /send message/i })).toBeDisabled();
	});

	test('shows confirmation when the contact provider returns to the site', async ({ page }) => {
		await page.goto('/?success=true#contact');
		const status = page.locator('#contact').getByRole('status');
		await expect(status).toContainText(/message was sent/i);
		await expect(status).toBeInViewport();
	});
});

test.describe('scroll to top', () => {
	test('appears after scrolling and returns to the top', async ({ page }) => {
		const button = page.getByRole('button', { name: 'Scroll to top' });
		await expect(button).toHaveCount(0);

		await page.evaluate(() => window.scrollTo(0, 2000));
		await button.click();

		await expect.poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBe(0);
	});

	test('respects the reduced-motion preference when scrolling', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
	});
});

test.describe('mobile navigation', () => {
	test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

	test('opens the menu and navigates to a section', async ({ page }) => {
		const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
		const menu = page.locator('header').getByRole('list');
		await expect(menu).toBeHidden();
		// Blur after the click: iOS Safari does not focus buttons on tap, so the
		// menu must not depend on :focus-within to become visible.
		await toggle.tap();
		await toggle.blur();
		await expect(toggle).toHaveAttribute('aria-expanded', 'true');

		await expect(menu).toBeVisible();
		await menu.getByRole('link', { name: 'Work', exact: true }).tap();
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect(menu).toBeHidden();
		await expect(page).toHaveURL(/#projects$/);
		await expect
			.poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 })
			.toBeGreaterThan(0);
	});

	test('supports keyboard dismissal and restores focus', async ({ page }) => {
		const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
		await toggle.focus();
		await page.keyboard.press('Enter');
		await expect(toggle).toHaveAttribute('aria-expanded', 'true');

		const workLink = page.locator('header').getByRole('link', { name: 'Work', exact: true });
		await workLink.focus();
		await page.keyboard.press('Escape');
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect(toggle).toBeFocused();
	});

	test('returns to the top from the footer on a small screen', async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 568 });
		const backToTop = page.getByRole('link', { name: 'Back to top', exact: true });
		await backToTop.scrollIntoViewIfNeeded();
		await expect(page.getByRole('button', { name: 'Scroll to top' })).toBeHidden();
		await backToTop.tap();

		await expect(page).toHaveURL(/#hero$/);
		await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
	});
});
