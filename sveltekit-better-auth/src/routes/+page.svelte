<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>SvelteKit + Better Auth</title>
	<meta
		name="description"
		content="A minimal SvelteKit example using Better Auth with Yoto OAuth."
	/>
</svelte:head>

<main>
	<h1>SvelteKit + Better Auth</h1>

	{#if data.user}
		<p>Signed in as <strong>{data.user.name || data.user.email}</strong>.</p>

		<dl>
			<dt>User ID</dt>
			<dd>{data.user.id}</dd>
			<dt>Email</dt>
			<dd>{data.user.email}</dd>
		</dl>

		<form method="POST" action="?/signOut">
			<button type="submit">Sign out</button>
		</form>
	{:else}
		<p>No active session.</p>

		<form method="POST" action="?/signInWithYoto">
			<button type="submit">Sign in with Yoto</button>
		</form>
	{/if}
</main>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		background: #f4f4f5;
		color: #18181b;
	}

	main {
		width: min(36rem, calc(100% - 2rem));
		margin: 5rem auto;
		padding: 2rem;
		border: 1px solid #d4d4d8;
		border-radius: 0.75rem;
		background: white;
		box-shadow: 0 1rem 3rem rgb(0 0 0 / 8%);
	}

	h1 {
		margin-top: 0;
	}

	dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.5rem 1rem;
		margin: 1.5rem 0;
	}

	dt {
		font-weight: 700;
	}

	dd {
		margin: 0;
		overflow-wrap: anywhere;
	}

	button {
		border: 0;
		border-radius: 0.5rem;
		padding: 0.75rem 1rem;
		background: #18181b;
		color: white;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	button:hover {
		background: #3f3f46;
	}
</style>
