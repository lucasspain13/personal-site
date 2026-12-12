import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Projects from './Projects.svelte';

describe('Projects', () => {
	it('shows selected and archive projects under the default All filter', () => {
		render(Projects);

		expect(screen.getByTestId('filter-All')).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByRole('heading', { name: 'Unified Dealer Assistant' })).toBeInTheDocument();
		expect(screen.getByText('Dealer Assistant', { exact: true })).toBeInTheDocument();
		expect(screen.getByText('Build & Price', { exact: true })).toBeInTheDocument();
		expect(screen.getByText('Pride in Motion', { exact: true })).toBeInTheDocument();
		expect(screen.getByText('AI tools and deployment', { exact: true })).toBeInTheDocument();
	});

	it('renders a filter button per category plus All', () => {
		render(Projects);

		for (const category of ['All', 'AI systems', 'Web applications', 'Developer tools']) {
			expect(screen.getByTestId(`filter-${category}`)).toHaveAccessibleName(category);
		}
	});

	it('filters featured and archive projects by category', async () => {
		const user = userEvent.setup();
		render(Projects);

		await user.click(screen.getByTestId('filter-AI systems'));

		expect(screen.getByTestId('filter-AI systems')).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByTestId('filter-All')).toHaveAttribute('aria-pressed', 'false');
		expect(screen.getByRole('heading', { name: 'Unified Dealer Assistant' })).toBeVisible();
		expect(
			screen.getByText('Joe, the Virtual Sales Representative', { exact: true })
		).toBeVisible();
		expect(screen.queryByText('Pride in Motion', { exact: true })).not.toBeInTheDocument();
		expect(
			screen.queryByText('Automated release pipeline', { exact: true })
		).not.toBeInTheDocument();
	});

	it('shows archive results when no featured project matches and restores All', async () => {
		const user = userEvent.setup();
		render(Projects);

		await user.click(screen.getByTestId('filter-Developer tools'));

		expect(
			screen.queryByRole('heading', { name: 'Unified Dealer Assistant' })
		).not.toBeInTheDocument();
		expect(screen.getByText('AI tools and deployment', { exact: true })).toBeVisible();

		await user.click(screen.getByTestId('filter-All'));
		expect(screen.getByRole('heading', { name: 'Unified Dealer Assistant' })).toBeVisible();
	});

	it('only links repositories that are public', () => {
		render(Projects);

		const codeLinks = screen.getAllByRole('link', { name: /view code/i, hidden: true });
		expect(codeLinks.map((link) => link.getAttribute('href'))).toEqual([
			'https://github.com/lucasspain13/wyoming-faster-whisper-recognition'
		]);
	});
});
