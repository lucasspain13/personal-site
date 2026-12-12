<script lang="ts">
	import { profile } from '$lib/content';
	import { onMount } from 'svelte';

	let nextUrl = 'https://lucas-spain.com/?success=true#contact';
	let name = '';
	let email = '';
	let subject = '';
	let message = '';
	let enhanced = false;
	let submitSuccess = false;

	$: nameInvalid = name.length > 0 && !name.trim();
	$: emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
	$: subjectInvalid = subject.length > 0 && !subject.trim();
	$: messageValid = message.trim().length >= 10;
	$: isFormValid = !!name.trim() && emailValid && !!subject.trim() && messageValid;

	onMount(() => {
		nextUrl = `${window.location.origin}/?success=true#contact`;
		submitSuccess = new URLSearchParams(window.location.search).get('success') === 'true';
		enhanced = true;
	});
</script>

<section id="contact" class="section" aria-labelledby="contact-heading">
	<div class="wrap contact">
		<div class="channels">
			<h2 id="contact-heading">Contact</h2>
			<address>
				<a href={`mailto:${profile.email}`} class="text-link">{profile.email}</a>
				<a href="tel:+15636394482" class="text-link">(563) 639-4482</a>
				<a href={profile.linkedin} class="text-link">
					LinkedIn
					<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
						<path d="M4.5 13.5 13 5m0 6V5H7" fill="none" stroke="currentColor" stroke-width="1.5" />
					</svg>
				</a>
				<p>{profile.location}</p>
			</address>
		</div>

		<form
			action={`https://formsubmit.co/${profile.email}`}
			method="POST"
			aria-label="Send a message"
		>
			<input type="hidden" name="_subject" value="New message from your website" />
			<input type="hidden" name="_template" value="table" />
			<input type="hidden" name="_next" value={nextUrl} />
			<input type="hidden" name="_captcha" value="true" />
			<input type="text" name="_honey" hidden tabindex="-1" autocomplete="off" />

			{#if submitSuccess}
				<p role="status" class="success">Your message was sent.</p>
			{/if}

			<div class="paired">
				<div class="field">
					<label for="name">Name</label>
					<input
						type="text"
						id="name"
						name="name"
						autocomplete="name"
						bind:value={name}
						required
						aria-invalid={nameInvalid}
						aria-describedby={nameInvalid ? 'name-error' : undefined}
					/>
					{#if nameInvalid}<p id="name-error" class="error">Enter your name.</p>{/if}
				</div>

				<div class="field">
					<label for="email">Email</label>
					<input
						type="email"
						id="email"
						name="email"
						autocomplete="email"
						bind:value={email}
						required
						aria-invalid={!emailValid && email !== ''}
						aria-describedby={!emailValid && email !== '' ? 'email-error' : undefined}
					/>
					{#if !emailValid && email !== ''}
						<p id="email-error" class="error">Please enter a valid email address.</p>
					{/if}
				</div>
			</div>

			<div class="field">
				<label for="subject">Subject</label>
				<input
					type="text"
					id="subject"
					name="subject"
					bind:value={subject}
					required
					aria-invalid={subjectInvalid}
					aria-describedby={subjectInvalid ? 'subject-error' : undefined}
				/>
				{#if subjectInvalid}<p id="subject-error" class="error">Enter a subject.</p>{/if}
			</div>

			<div class="field">
				<label for="message">Message</label>
				<textarea
					id="message"
					name="message"
					bind:value={message}
					rows="5"
					minlength="10"
					required
					aria-invalid={!messageValid && message !== ''}
					aria-describedby={!messageValid && message !== '' ? 'message-error' : undefined}
				></textarea>
				{#if !messageValid && message !== ''}
					<p id="message-error" class="error">Use at least 10 characters.</p>
				{/if}
			</div>

			<button type="submit" disabled={enhanced && !isFormValid}>
				Send message
				<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
					<path d="M3 10h13.5m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" />
				</svg>
			</button>
		</form>
	</div>
</section>

<style>
	.contact {
		display: grid;
		grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.42fr);
		gap: 2.2rem clamp(3rem, 9vw, 9rem);
	}

	address {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.2rem;
		margin-block-start: 1.3rem;
		font-style: normal;
	}

	address a {
		min-height: 2.4rem;
		font-size: 1.06rem;
	}

	address p {
		margin-block-start: 0.45rem;
		color: var(--muted);
	}

	form,
	.paired {
		display: grid;
		gap: 1.15rem;
	}

	.paired {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.field {
		display: grid;
		gap: 0.3rem;
		align-content: start;
	}

	label {
		font-size: 0.94rem;
		font-weight: 680;
	}

	.field input,
	textarea {
		display: block;
		width: 100%;
		min-height: 2.8rem;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--field-border);
		border-radius: 0.24rem;
		background: var(--paper);
		color: var(--text);
		caret-color: var(--accent);
	}

	textarea {
		resize: vertical;
	}

	[aria-invalid='true'] {
		border-color: var(--error);
	}

	.success,
	.error {
		font-weight: 640;
	}

	.error {
		color: var(--error);
		font-size: 0.9rem;
	}

	.success {
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--success);
		color: var(--success);
	}

	button {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: 0.6rem;
		min-height: 2.9rem;
		padding: 0.5rem 1rem;
		border: 1px solid transparent;
		border-radius: 0.22rem;
		background: var(--accent);
		color: var(--on-accent);
		font-weight: 700;
	}

	button:hover:not(:disabled) {
		background: var(--accent-strong);
	}

	button:disabled {
		border-color: var(--line);
		background: var(--tint);
		color: var(--muted);
	}

	@media (max-width: 52rem) {
		.contact {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 31rem) {
		.paired {
			grid-template-columns: 1fr;
		}
	}
</style>
