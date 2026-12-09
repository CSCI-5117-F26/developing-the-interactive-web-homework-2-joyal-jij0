<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.ts';
	import Badge from '#lib/components/ui/badge/badge.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	async function signOut() {
		await authClient.signOut();
		await goto(resolve('/'));
	}
</script>

<main class="mx-auto max-w-xl space-y-6 p-6">
	<header class="flex items-center justify-between">
		<h1 class="text-2xl font-semibold">Done: {data.category}</h1>
		<div class="flex items-center gap-3">
			<a href={resolve('/todos/[category]', { category: data.category })} class="text-sm underline">
				To-Dos
			</a>
			<a href={resolve('/done')} class="text-sm underline">All Done</a>
			<Button variant="outline" size="sm" onclick={signOut}>Log out</Button>
		</div>
	</header>

	{#if data.todos.length === 0}
		<p class="text-sm text-muted-foreground">No completed to-dos in this category yet.</p>
	{:else}
		<ul class="space-y-2">
			{#each data.todos as todo (todo.id)}
				<li class="flex items-center justify-between gap-3 rounded-md border bg-muted/40 p-3">
					<a
						href={resolve('/todo/[id]', { id: todo.id })}
						class="min-w-0 flex-1 truncate text-muted-foreground line-through hover:underline"
					>
						{todo.text}
					</a>
					<Badge variant="secondary">Done</Badge>
				</li>
			{/each}
		</ul>
	{/if}
</main>