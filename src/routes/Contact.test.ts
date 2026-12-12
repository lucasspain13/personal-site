import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Contact from './Contact.svelte';

const validEntries = {
	Name: 'Ada Lovelace',
	Email: 'ada@example.com',
	Subject: 'Hello',
	Message: 'This message is long enough.'
};

async function fillForm(overrides: Partial<typeof validEntries> = {}) {
	const user = userEvent.setup();
	const entries = { ...validEntries, ...overrides };
	for (const [label, value] of Object.entries(entries)) {
		if (value) await user.type(screen.getByLabelText(new RegExp(`^${label}`)), value);
	}
	return user;
}

describe('Contact', () => {
	it('disables the submit button until the form is valid', async () => {
		render(Contact);

		const submit = screen.getByRole('button', { name: /send message/i });
		expect(submit).toBeDisabled();

		await fillForm();
		expect(submit).toBeEnabled();
	});

	it('flags an invalid email address', async () => {
		render(Contact);

		await fillForm({ Email: 'not-an-email' });

		expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
			/Please enter a valid email address/i
		);
		expect(screen.getByRole('button', { name: /send message/i })).toBeDisabled();
	});

	it('requires at least 10 characters after trimming the message', async () => {
		render(Contact);

		const user = await fillForm({ Message: '  123456789  ' });
		const message = screen.getByLabelText('Message');
		const submit = screen.getByRole('button', { name: /send message/i });
		expect(message).toHaveAccessibleDescription(/at least 10 characters/i);
		expect(message).toHaveAttribute('minlength', '10');
		expect(submit).toBeDisabled();

		await user.clear(message);
		await user.type(message, '  1234567890  ');
		expect(message).toHaveAttribute('aria-invalid', 'false');
		expect(submit).toBeEnabled();
	});

	it('posts to FormSubmit with the anti-spam fields in place', () => {
		const { container } = render(Contact);

		const form = container.querySelector('form');
		expect(form).toHaveAttribute('action', 'https://formsubmit.co/lnsjds@gmail.com');
		expect(form).toHaveAttribute('method', 'POST');
		expect(container.querySelector('input[name="_captcha"]')).toHaveValue('true');
		expect(container.querySelector('input[name="_honey"]')).toBeInTheDocument();
		expect(container.querySelector('input[name="_next"]')).toHaveValue(
			`${window.location.origin}/?success=true#contact`
		);
	});

	it('lists the direct contact channels', () => {
		render(Contact);

		expect(screen.getByRole('link', { name: 'lnsjds@gmail.com' })).toHaveAttribute(
			'href',
			'mailto:lnsjds@gmail.com'
		);
		expect(screen.getByRole('link', { name: '(563) 639-4482' })).toHaveAttribute(
			'href',
			'tel:+15636394482'
		);
		expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
			'href',
			'https://www.linkedin.com/in/lucas-spain-24189715a'
		);
	});
});
