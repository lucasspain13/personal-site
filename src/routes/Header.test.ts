import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Header from './Header.svelte';

const sections = [
	['Work', '#projects'],
	['Experience', '#experience'],
	['Contact', '#contact']
];

describe('Header', () => {
	it('links the brand to the hero section', () => {
		render(Header);
		expect(screen.getByRole('link', { name: /Lucas\sSpain/ })).toHaveAttribute('href', '#hero');
	});

	it('renders a nav link for every section', () => {
		render(Header);
		for (const [name, hash] of sections) {
			expect(screen.getByRole('link', { name })).toHaveAttribute('href', hash);
		}
	});

	it('opens and closes the mobile menu', async () => {
		const user = userEvent.setup();
		render(Header);

		const toggle = screen.getByRole('button', { name: 'Toggle navigation menu' });
		expect(toggle).toHaveAttribute('aria-expanded', 'false');

		await user.click(toggle);
		expect(toggle).toHaveAttribute('aria-expanded', 'true');
		const menu = screen.getByRole('list');
		expect(toggle).toHaveAttribute('aria-controls', menu.id);
		for (const [name] of sections) {
			expect(within(menu).getByRole('link', { name })).toBeInTheDocument();
		}

		await user.click(within(menu).getByRole('link', { name: 'Work' }));
		expect(toggle).toHaveAttribute('aria-expanded', 'false');
	});

	it('closes the mobile menu when clicking outside it', async () => {
		const user = userEvent.setup();
		render(Header);

		const toggle = screen.getByRole('button', { name: 'Toggle navigation menu' });
		await user.click(toggle);
		expect(toggle).toHaveAttribute('aria-expanded', 'true');

		await user.click(document.body);
		expect(toggle).toHaveAttribute('aria-expanded', 'false');
	});
});
