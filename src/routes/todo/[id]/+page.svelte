<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.ts';
	import Badge from '#lib/components/ui/badge/badge.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import Textarea from '#lib/components/ui/textarea/textarea.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	async function signOut() {
		await authClient.signOut();
		await goto(resolve('/'));
	}
</script>

<main class="mx-auto max-w-xl space-y-6 p-6">
	<header class="flex items-center justify-between">
		<div class="flex items-center gap-2">
			<h1 class="text-2xl font-semibold">To-Do</h1>
			{#if data.todo.done}
				<Badge variant="secondary">Done</Badge>
			{/if}
		</div>
		<div class="flex items-center gap-3">
			<a href={resolve('/todos')} class="text-sm underline">Back to To-Dos</a>
			<Button variant="outline" size="sm" onclick={signOut}>Log out</Button>
		</div>
	</header>

	<form method="POST" action="?/save" use:enhance class="space-y-4">
		<Textarea name="text" value={data.todo.text} rows={6} required />

		{#if form?.error}
			<p class="text-sm text-red-600">{form.error}</p>
		{:else if form?.saved}
			<p class="text-sm text-green-600">Saved.</p>
		{/if}

		<div class="flex items-center gap-2">
			<Button type="submit">Save</Button>
			{#if !data.todo.done}
				<Button type="submit" formaction="?/markDone" variant="outline">Mark as done</Button>
			{/if}
		</div>
	</form>
</main>